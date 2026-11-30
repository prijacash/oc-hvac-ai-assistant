export function BuiltWith() {
  return (
    <section aria-labelledby="built-heading" className="bg-charcoal text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 id="built-heading" className="font-display text-2xl uppercase text-signal">
            Built with
          </h2>
          <p className="mt-2 max-w-3xl leading-7">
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
          className="inline-flex min-h-11 items-center font-semibold text-signal underline decoration-2 underline-offset-4"
        >
          View the code on GitHub
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}
