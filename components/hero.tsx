export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(700px 380px at 88% 0%, rgb(255 176 32 / 0.28), transparent 60%), radial-gradient(640px 420px at 0% 80%, rgb(92 225 255 / 0.18), transparent 55%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <p className="text-sm font-bold text-cyan">Portfolio demo by Prija Cash</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-extrabold tracking-tight text-ink sm:text-6xl sm:leading-[1.02]">
          Never miss the lead because nobody picked up.
        </h1>
        <p className="mt-5 max-w-2xl text-xl leading-8 text-ink">
          An AI assistant that answers from your shop&apos;s own docs. RAG demo
          for a local HVAC shop: cited answers, real prices, booking.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#demo" className="btn-accent">
            Try the demo
          </a>
          <a
            href="https://github.com/prijacash/oc-hvac-ai-assistant"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            View the code on GitHub
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
