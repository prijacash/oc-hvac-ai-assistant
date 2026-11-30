"use client";

import { useState } from "react";
import type { SourceCitation } from "@/lib/chat/types";

export function Citation({
  source,
  defaultOpen = false,
}: {
  source: SourceCitation;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const excerpt = source.excerpt?.trim();

  if (!excerpt) {
    return (
      <span className="border-2 border-charcoal bg-white px-2 py-1 text-xs font-semibold text-ink">
        {source.source} · {source.title}
      </span>
    );
  }

  return (
    <div className="max-w-full">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="border-2 border-charcoal bg-white px-2 py-1 text-left text-xs font-semibold text-ink underline decoration-brand decoration-2 underline-offset-2"
      >
        {source.source} · {source.title}
        <span className="ml-2 font-sans font-semibold no-underline text-brand">
          {open ? "Hide passage" : "Show passage"}
        </span>
      </button>
      {open ? (
        <blockquote className="mt-1 border-l-4 border-brand bg-white px-2 py-2 text-xs leading-5 whitespace-pre-wrap text-ink">
          {excerpt}
        </blockquote>
      ) : null}
    </div>
  );
}
