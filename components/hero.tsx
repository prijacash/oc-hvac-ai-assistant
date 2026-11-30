export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-8 pt-4 sm:pt-8">
      <p className="text-sm font-semibold text-accent">Portfolio demo by Prija Cash</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-6xl sm:leading-[1.05]">
        An AI assistant that answers from your shop&apos;s own docs
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
        RAG demo for a local HVAC shop: cited answers, real prices, booking.
      </p>
      <p className="mt-4 text-sm text-muted">
        <a
          href="https://github.com/prijacash/oc-hvac-ai-assistant"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-ink underline decoration-accent underline-offset-4"
        >
          View the code on GitHub
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>
    </section>
  );
}
