export function SiteHeader() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5">
      <a href="#top" className="text-sm font-semibold tracking-tight text-ink">
        OC HVAC Assistant
      </a>
      <a
        href="https://github.com/prijacash/oc-hvac-ai-assistant"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-semibold text-accent underline decoration-accent/50 underline-offset-4"
      >
        GitHub
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </header>
  );
}
