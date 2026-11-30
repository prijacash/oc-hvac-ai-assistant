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
      <span className="text-xs font-semibold text-accent">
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
        className="rounded-lg border border-line bg-white/5 px-2 py-1 text-left text-xs font-semibold text-ink"
      >
        <span className="underline decoration-accent decoration-2 underline-offset-2">
          {source.source} · {source.title}
        </span>
        <span className="ml-2 text-accent">{open ? "Hide passage" : "Show passage"}</span>
      </button>
      {open ? (
        <blockquote className="mt-2 whitespace-pre-wrap rounded-lg border border-line bg-black/20 px-2 py-2 text-xs leading-5 text-ink">
          {excerpt}
        </blockquote>
      ) : null}
    </div>
  );
}
