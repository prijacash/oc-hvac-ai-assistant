import type { AnswerSnapshot } from "@/lib/chat/types";

export function SourcesPanel({ snapshot }: { snapshot: AnswerSnapshot | null }) {
  return (
    <aside aria-label="How it answered" className="panel flex min-h-0 flex-col p-5">
      <h2 className="text-lg font-semibold tracking-tight">How it answered</h2>
      <p className="mt-1 text-sm leading-6 text-muted">
        Passages retrieved for the latest answer. The model is limited to these notes.
      </p>
      {!snapshot ? (
        <p className="mt-6 text-sm leading-6 text-muted">
          Ask a question and the retrieved passages will show up here.
        </p>
      ) : (
        <div className="mt-5 min-h-0 flex-1 space-y-4 overflow-y-auto">
          {snapshot.sample ? (
            <p className="text-xs font-semibold text-accent">Sample answer, written by hand</p>
          ) : null}
          {snapshot.question ? (
            <p className="text-sm leading-6">
              <span className="text-muted">Question. </span>
              {snapshot.question}
            </p>
          ) : null}
          {snapshot.preview ? (
            <p className="text-sm leading-6 text-ink">{snapshot.preview}</p>
          ) : null}
          <ul className="space-y-3">
            {snapshot.sources.map((source) => (
              <li key={source.id} className="rounded-xl border border-line bg-white/5 p-3">
                <p className="text-sm font-semibold text-accent">
                  {source.source}
                  <span className="text-ink"> · {source.title}</span>
                </p>
                {snapshot.retrieval ? (
                  <p className="mt-1 text-xs text-muted">
                    {snapshot.retrieval === "keyword" ? "Keyword match" : "Embedding match"}
                    {snapshot.weakMatch ? " · weak match" : ""}
                  </p>
                ) : null}
                {source.excerpt ? (
                  <blockquote className="mt-2 whitespace-pre-wrap text-sm leading-6 text-ink">
                    {source.excerpt}
                  </blockquote>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
