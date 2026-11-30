"use client";

import { useEffect, useRef, useState } from "react";
import {
  OPEN_ASSISTANT_EVENT,
  type OpenAssistantDetail,
} from "@/components/assistant-launcher";
import { ChatPanel, type ChatPanelHandle } from "@/components/chat-panel";

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [pulse, setPulse] = useState(true);
  const previousFocus = useRef<HTMLElement | null>(null);
  const everOpened = useRef(false);
  const openRef = useRef(false);
  const skipFocus = useRef(false);
  const panelRef = useRef<ChatPanelHandle>(null);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    function onOpen(event: Event) {
      const detail =
        event instanceof CustomEvent
          ? (event.detail as OpenAssistantDetail | undefined)
          : undefined;
      if (document.activeElement instanceof HTMLElement) {
        previousFocus.current = document.activeElement;
      }
      if (detail?.prefill) {
        panelRef.current?.applyDraft(detail.prefill);
      }
      setOpen(true);
      if (openRef.current) {
        panelRef.current?.focusInput();
      }
    }

    window.addEventListener(OPEN_ASSISTANT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_ASSISTANT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    if (!desktop.matches) return;
    const id = window.setTimeout(() => {
      if (openRef.current || everOpened.current) return;
      skipFocus.current = true;
      setOpen(true);
    }, 2000);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!open) {
      if (everOpened.current && !skipFocus.current) previousFocus.current?.focus();
      return;
    }
    const shouldFocus = !skipFocus.current;
    everOpened.current = true;
    skipFocus.current = false;
    if (shouldFocus) panelRef.current?.focusInput();
    panelRef.current?.reveal();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function toggleFromBubble() {
    if (open) {
      setOpen(false);
      return;
    }
    if (document.activeElement instanceof HTMLElement) {
      previousFocus.current = document.activeElement;
    }
    setOpen(true);
  }

  return (
    <>
      <div
        id="assistant"
        role="dialog"
        aria-modal="false"
        aria-labelledby="assistant-heading"
        aria-hidden={!open}
        inert={!open}
        className={`fixed right-4 z-40 h-[min(36rem,calc(100dvh-8rem))] w-[min(24rem,calc(100vw-2rem))] overflow-hidden border-2 border-charcoal bg-white stamp-shadow sm:h-[min(42rem,calc(100dvh-6.5rem))] bottom-[calc(max(1rem,env(safe-area-inset-bottom))+6.25rem)] ${
          open ? "" : "invisible"
        }`}
      >
        <ChatPanel onClose={() => setOpen(false)} handleRef={panelRef} />
      </div>
      <button
        type="button"
        className={`fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex h-[4.5rem] w-[4.5rem] flex-col items-center justify-center gap-0.5 bg-brand text-white stamp-shadow ${
          pulse && !open ? "assistant-pulse" : ""
        }`}
        aria-expanded={open}
        aria-controls="assistant"
        aria-label={open ? "Close the AI assistant" : "Ask our AI assistant"}
        onClick={toggleFromBubble}
        onAnimationEnd={() => setPulse(false)}
      >
        <ChatGlyph />
        <span className="font-display text-sm uppercase leading-none">
          {open ? "Close" : "Ask"}
        </span>
      </button>
    </>
  );
}

function ChatGlyph() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="h-7 w-7" fill="none">
      <path
        d="M6 7h20v14H13l-5 5v-5H6V7Z"
        stroke="#fff"
        strokeWidth="2.2"
      />
      <path d="M11 13h10M11 17h6" stroke="#f5c400" strokeWidth="2.2" />
    </svg>
  );
}
