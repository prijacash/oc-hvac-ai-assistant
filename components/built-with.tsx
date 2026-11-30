export function BuiltWith() {
  return (
    <section aria-labelledby="built-heading" className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-col gap-4 border-t border-line pt-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 id="built-heading" className="text-xl font-semibold tracking-tight">
            Built with
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
            Next.js and the Vercel AI SDK. By default, retrieval embeds the
            question with OpenAI text-embedding-3-small and ranks passages in
            memory with cosine similarity. There is no vector database. Answers
            use openai/gpt-5.4-mini through the AI Gateway, or OpenAI when that
            key is the one configured. The shop notes are markdown files in the
            repo.
          </p>
        </div>
        <a
          href="https://github.com/prijacash/oc-hvac-ai-assistant"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline decoration-accent/60 underline-offset-4"
        >
          View the code on GitHub
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}
