const stats = [
  {
    figure: "34%",
    accent: "text-accent",
    claim: "of inbound HVAC calls are answered by a person.",
    detail:
      "Invoca’s 2026 Home Services Lead Conversion Benchmarks. That is all inbound calls, not the longer-call filter that drops quick hangups.",
    href: "https://www.invoca.com/reports/the-invoca-home-services-lead-conversion-benchmarks-report-2026",
    source: "Invoca report, July 2026",
  },
  {
    figure: "17%",
    accent: "text-cyan",
    claim: "of HVAC pros say they reply to a new lead within an hour.",
    detail:
      "Jobber’s 2026 Home Service Trends Report, HVAC spotlight. Owners reported this in a survey. It is the slowest trade in that survey, not a count of live calls.",
    href: "https://www.getjobber.com/home-service-trends-report/",
    source: "Jobber report, 2026",
  },
];

export function ProblemSection() {
  return (
    <section id="problem" aria-labelledby="problem-heading" className="scroll-mt-24 border-b border-white/10 bg-[#101820]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <h2 id="problem-heading" className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
          The phone rings. Most of the time, the job walks.
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-ink">
          Homeowners with a hot house call the next shop on the list. These are
          published industry figures, not results from this demo.
        </p>
        <ul className="mt-10 grid gap-5 lg:grid-cols-2">
          {stats.map((stat) => (
            <li key={stat.figure} className="panel p-6 sm:p-8">
              <p className={`text-6xl font-extrabold tracking-tight sm:text-7xl ${stat.accent}`}>
                {stat.figure}
              </p>
              <p className="mt-3 text-xl font-semibold leading-8 text-ink">{stat.claim}</p>
              <p className="mt-3 text-base leading-7 text-ink">{stat.detail}</p>
              <a
                href={stat.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center text-sm font-bold text-cyan underline decoration-2 underline-offset-4"
              >
                {stat.source}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
