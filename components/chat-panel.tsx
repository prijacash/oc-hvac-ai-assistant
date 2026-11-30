"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useRef, useState } from "react";
import { AppointmentCard } from "@/components/appointment-card";
import { Citation } from "@/components/citation";
import { featuredAnswer, SampleConversation } from "@/components/sample-conversation";
import { SourcesPanel } from "@/components/sources-panel";
import {
  APPOINTMENT_TOOL,
  type AnswerSnapshot,
  type ChatMessage,
} from "@/lib/chat/types";
import { isAppointmentResult } from "@/lib/appointments/types";

const starters = [
  "How much is a diagnostic visit?",
  "Do you service Irvine?",
  "Book a tune-up",
];

type SetupState =
  | { kind: "loading" }
  | { kind: "ready"; provider: string; chatModel: string }
  | { kind: "missing"; message: string };

export function ChatPanel() {
  const [setup, setSetup] = useState<SetupState>({ kind: "loading" });
  const [input, setInput] = useState("");
  const [showSample, setShowSample] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (messages.length === 0) return;
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [messages, status]);

  const busy = status === "submitted" || status === "streaming";
  const ready = setup.kind === "ready";
  const snapshot =
    messages.length > 0
      ? snapshotFromMessages(messages)
      : showSample
        ? featuredAnswer
        : null;

  function submit(text: string) {
    const trimmed = text.trim();
    if (!trimmed || !ready || busy) return;
    sendMessage({ text: trimmed });
    setInput("");
    setShowSample(false);
  }

  return (
    <div
      id="assistant"
      className="mx-auto grid max-w-6xl items-stretch gap-5 px-4 pb-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)]"
    >
      <section aria-label="Customer assistant" className="panel flex h-[min(40rem,72vh)] min-h-[28rem] flex-col">
        <header className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">Shop assistant</h2>
            <p className="mt-1 text-sm leading-5 text-muted">
              Answers stay inside the shop notes and cite the file.
            </p>
          </div>
          <StatusText setup={setup} busy={busy} />
        </header>

        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4" role="log" aria-live="polite">
          {setup.kind === "missing" && (
            <div className="rounded-xl border border-accent/40 bg-accent/10 p-3 text-sm leading-6">
              <p className="font-semibold">Setup needed before live answers</p>
              <p className="mt-1">{setup.message}</p>
            </div>
          )}
          {error && (
            <p className="rounded-xl border border-[#ffb4b4] bg-[#3a1518] p-3 text-sm text-[#ffe8e8]">
              {error.message || "The assistant could not answer. Check the model key and try again."}
            </p>
          )}
          {messages.length === 0 && showSample && <SampleConversation />}
          {messages.map((message) => (
            <MessageView key={message.id} message={message} />
          ))}
          {busy && <p className="text-sm text-muted">Looking that up…</p>}
          <div ref={bottomRef} />
        </div>

        {messages.length === 0 && (
          <div className="flex gap-2 overflow-x-auto px-4 pb-3">
            {starters.map((question) => (
              <button
                key={question}
                type="button"
                disabled={!ready || busy}
                onClick={() => submit(question)}
                className="shrink-0 rounded-lg border border-line bg-white/5 px-3 py-2 text-left text-sm leading-5 text-ink disabled:text-muted"
              >
                {question}
              </button>
            ))}
          </div>
        )}

        <form
          className="border-t border-line p-4"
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
              className="min-h-16 flex-1 resize-none rounded-xl border border-line bg-black/40 px-3 py-2 text-base text-ink disabled:text-ink"
            />
            {busy ? (
              <button type="button" onClick={() => stop()} className="btn-accent">
                Stop
              </button>
            ) : (
              <button
                type="submit"
                disabled={!ready || input.trim().length === 0}
                className="btn-accent"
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
      <SourcesPanel snapshot={snapshot} />
    </div>
  );
}

function snapshotFromMessages(messages: ChatMessage[]): AnswerSnapshot | null {
  let lastAssistant = -1;
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    if (messages[index]?.role === "assistant") {
      lastAssistant = index;
      break;
    }
  }
  if (lastAssistant === -1) return null;
  const message = messages[lastAssistant];
  if (!message) return null;
  let question = "";
  for (let index = lastAssistant - 1; index >= 0; index -= 1) {
    const earlier = messages[index];
    if (earlier?.role === "user") {
      question = textOf(earlier);
      break;
    }
  }
  return {
    question,
    preview: textOf(message),
    sources: message.metadata?.sources ?? [],
    retrieval: message.metadata?.retrieval,
    weakMatch: message.metadata?.weakMatch,
  };
}

function textOf(message: ChatMessage): string {
  return message.parts
    .map((part) => (part.type === "text" ? part.text : ""))
    .filter(Boolean)
    .join("\n")
    .trim();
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
  return <p className="text-sm font-semibold text-accent">{label}</p>;
}

function MessageView({ message }: { message: ChatMessage }) {
  const user = message.role === "user";
  return (
    <div className={user ? "flex justify-end" : "flex justify-start"}>
      <div
        className={
          user
            ? "max-w-[90%] rounded-2xl bg-accent px-3 py-2 text-sm leading-6 text-[#1a140c]"
            : "max-w-[95%] space-y-2 rounded-2xl border border-line bg-white/5 px-3 py-2 text-sm leading-6"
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
            <ul className="mt-1 flex flex-col items-start gap-2">
              {message.metadata.sources.map((source) => (
                <li key={source.id}>
                  <Citation source={source} />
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
    return <p className="text-[#ffe8e8]">The booking tool failed: {part.errorText}</p>;
  }
  return <p className="text-muted">Checking that request against the booking rules…</p>;
}
