"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useImperativeHandle, useRef, useState, type RefObject } from "react";
import { AppointmentCard } from "@/components/appointment-card";
import { SampleConversation } from "@/components/sample-conversation";
import { APPOINTMENT_TOOL, type ChatMessage } from "@/lib/chat/types";
import { isAppointmentResult } from "@/lib/appointments/types";

const starters = [
  "What cities do you serve?",
  "How much is a diagnostic visit?",
  "What is included in Comfort Club?",
  "I smell gas. What should I do?",
  "I'd like to book a repair in Irvine.",
];

type SetupState =
  | { kind: "loading" }
  | { kind: "ready"; provider: string; chatModel: string }
  | { kind: "missing"; message: string };

export type ChatPanelHandle = {
  applyDraft: (text: string) => void;
  focusInput: () => void;
  reveal: () => void;
};

export function ChatPanel({
  onClose,
  handleRef,
}: {
  onClose: () => void;
  handleRef: RefObject<ChatPanelHandle | null>;
}) {
  const [setup, setSetup] = useState<SetupState>({ kind: "loading" });
  const [input, setInput] = useState("");
  const [showSample, setShowSample] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status, stop, error } = useChat<ChatMessage>({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  useEffect(() => {
    let cancelled = false;
    fetch("/api/status")
      .then((response) => response.json())
      .then((data: { configured?: boolean; provider?: string; chatModel?: string; message?: string }) => {
        if (cancelled) return;
        if (data.configured && data.provider && data.chatModel) {
          setSetup({ kind: "ready", provider: data.provider, chatModel: data.chatModel });
          setShowSample(false);
        } else {
          setSetup({
            kind: "missing",
            message: data.message ?? "Add a model key to start the assistant.",
          });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setSetup({
            kind: "missing",
            message: "The status check failed. Refresh the page and try again.",
          });
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useImperativeHandle(handleRef, () => ({
    applyDraft(text: string) {
      setInput(text);
    },
    focusInput() {
      document.getElementById("assistant-input")?.focus();
    },
    reveal() {
      const log = logRef.current;
      if (!log) return;
      log.scrollTop = messages.length > 0 ? log.scrollHeight : 0;
    },
  }));

  useEffect(() => {
    if (messages.length === 0) return;
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [messages, status]);

  const busy = status === "submitted" || status === "streaming";
  const ready = setup.kind === "ready";

  function submit(text: string) {
    const trimmed = text.trim();
    if (!trimmed || !ready || busy) return;
    sendMessage({ text: trimmed });
    setInput("");
    setShowSample(false);
  }

  return (
    <section aria-label="Customer assistant" className="flex h-full min-h-0 flex-col">
      <header className="flex items-start justify-between gap-3 bg-charcoal px-4 py-3 text-white">
        <div>
          <h2 id="assistant-heading" className="font-display text-2xl uppercase leading-none">
            Shop assistant
          </h2>
          <p className="mt-1 text-sm leading-5 text-white">
            Answers stay inside the shop notes and cite the file.
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 items-center border-2 border-signal px-3 font-display text-sm uppercase text-signal"
          >
            Close
          </button>
          <StatusText setup={setup} busy={busy} />
        </div>
      </header>

      <div ref={logRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4" role="log" aria-live="polite">
        {setup.kind === "missing" && (
          <div className="border-2 border-charcoal bg-[#fff4cc] p-3 text-sm leading-6">
            <p className="font-semibold">Setup needed before live answers</p>
            <p className="mt-1">{setup.message}</p>
          </div>
        )}
        {error && (
          <p className="border-2 border-brand bg-[#fff1f2] p-3 text-sm text-[#6f1220]">
            {error.message || "The assistant could not answer. Check the model key and try again."}
          </p>
        )}
        {messages.length === 0 && showSample && <SampleConversation />}
        {messages.map((message) => (
          <MessageView key={message.id} message={message} />
        ))}
        {busy && (
          <p className="text-sm text-muted">Looking that up…</p>
        )}
        <div ref={bottomRef} />
      </div>

      {messages.length === 0 && (
        <div className="flex gap-2 overflow-x-auto px-3 pb-2">
          {starters.map((question) => (
            <button
              key={question}
              type="button"
              disabled={!ready || busy}
              onClick={() => submit(question)}
              className="shrink-0 border-2 border-charcoal bg-white px-3 py-2 text-left text-sm leading-5 disabled:border-line disabled:bg-line disabled:text-ink"
            >
              {question}
            </button>
          ))}
        </div>
      )}

      <form
        className="border-t-2 border-charcoal p-3"
        onSubmit={(event) => {
          event.preventDefault();
          submit(input);
        }}
      >
        <label htmlFor="assistant-input" className="sr-only">
          Message the assistant
        </label>
        <div className="flex items-end gap-2">
          <textarea
            id="assistant-input"
            rows={2}
            value={input}
            disabled={!ready || busy}
            placeholder={ready ? "Ask about a repair, a price range, or a visit" : "Add a model key to type here"}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                submit(input);
              }
            }}
            className="min-h-16 flex-1 resize-none border-2 border-charcoal bg-paper px-3 py-2 text-base disabled:opacity-70"
          />
          {busy ? (
            <button type="button" onClick={() => stop()} className="btn">
              Stop
            </button>
          ) : (
            <button
              type="submit"
              disabled={!ready || input.trim().length === 0}
              className="btn btn-brand"
            >
              Send
            </button>
          )}
        </div>
        {ready && (
          <p className="mt-2 text-xs text-muted">
            {setup.provider === "gateway" ? "AI Gateway" : "OpenAI"} · {setup.chatModel}
            {messages.length === 0 && (
              <button
                type="button"
                className="ml-2 underline"
                onClick={() => setShowSample((value) => !value)}
              >
                {showSample ? "Hide sample" : "Show sample"}
              </button>
            )}
          </p>
        )}
      </form>
    </section>
  );
}

function StatusText({ setup, busy }: { setup: SetupState; busy: boolean }) {
  const label =
    setup.kind === "loading"
      ? "Checking"
      : setup.kind === "missing"
        ? "Key needed"
        : busy
          ? "Answering"
          : "Ready";
  return <p className="text-sm font-semibold text-signal">{label}</p>;
}

function MessageView({ message }: { message: ChatMessage }) {
  const user = message.role === "user";
  return (
    <div className={user ? "flex justify-end" : "flex justify-start"}>
      <div
        className={
          user
            ? "max-w-[90%] border-2 border-charcoal bg-charcoal px-3 py-2 text-sm leading-6 text-white"
            : "max-w-[95%] space-y-2 border-2 border-charcoal bg-paper px-3 py-2 text-sm leading-6"
        }
      >
        {message.parts.map((part, index) => {
          if (part.type === "text") {
            return (
              <p key={`${message.id}-text-${index}`} className="whitespace-pre-wrap">
                {part.text}
              </p>
            );
          }
          if (part.type === `tool-${APPOINTMENT_TOOL}`) {
            return <ToolView key={`${message.id}-tool-${index}`} part={part} />;
          }
          return null;
        })}
        {!user && message.metadata?.sources && message.metadata.sources.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-muted">
              Sources
              {message.metadata.retrieval === "keyword" ? " · keyword match" : ""}
              {message.metadata.weakMatch ? " · weak match" : ""}
            </p>
            <ul className="mt-1 flex flex-wrap gap-1">
              {message.metadata.sources.map((source) => (
                <li
                  key={source.id}
                  className="border border-charcoal bg-white px-1.5 py-0.5 text-[11px] font-semibold text-ink"
                >
                  {source.source} · {source.title}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

function ToolView({ part }: { part: ChatMessage["parts"][number] }) {
  if (!("state" in part)) return null;
  if (part.state === "output-available" && "output" in part && isAppointmentResult(part.output)) {
    return <AppointmentCard result={part.output} />;
  }
  if (part.state === "output-error" && "errorText" in part) {
    return <p className="text-[#6f1220]">The booking tool failed: {part.errorText}</p>;
  }
  return <p className="text-muted">Checking that request against the booking rules…</p>;
}
