import { company } from "@/lib/company";

export function SiteFooter() {
  return (
    <footer>
      <div className="bg-accent text-[#1a1206]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-extrabold">Portfolio demo by Prija Cash</p>
            <h2 className="mt-2 max-w-xl text-3xl font-extrabold tracking-tight sm:text-4xl">
              Ask the fictional shop something a homeowner would ask.
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#demo"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border-2 border-[#1a1206] px-4 text-base font-extrabold text-[#1a1206]"
            >
              Try the demo
            </a>
            <a
              href="https://github.com/prijacash/oc-hvac-ai-assistant"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center text-base font-extrabold underline decoration-2 underline-offset-4"
            >
              GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
      <div className="bg-[#07080d] text-ink">
        <div className="mx-auto max-w-6xl space-y-3 px-4 py-8 text-sm leading-6">
          <p>
            Gas smell or a carbon monoxide alarm: leave the building and call
            911, then {company.gasUtility} at {company.gasPhone}. This demo will
            not dispatch a technician first.
          </p>
          <p>
            {company.name}, {company.phoneDisplay}, and {company.license} are
            invented for this portfolio demo. Not a real contractor.
          </p>
          <p>
            Built with Next.js and the Vercel AI SDK. Retrieval defaults to
            OpenAI text-embedding-3-small and in-memory cosine similarity. There
            is no vector database. Answers default to openai/gpt-5.4-mini.
          </p>
        </div>
      </div>
    </footer>
  );
}
