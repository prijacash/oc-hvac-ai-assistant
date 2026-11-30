import { listKnowledgeFiles } from "@/lib/knowledge/load";

const steps = [
  {
    n: "01",
    title: "Question",
    text: "A visitor asks about a price, a city, or a visit. The words go to the assistant as typed.",
  },
  {
    n: "02",
    title: "Retrieve",
    text: "The question is matched to the shop’s own docs: the price list, the service area, and the FAQs.",
  },
  {
    n: "03",
    title: "Answer",
    text: "The reply cites those passages. A visit is logged only when the booking tool accepts the city and the safety rules.",
  },
];

export function HowItWorks() {
  const files = listKnowledgeFiles();

  return (
    <section id="how" aria-labelledby="how-heading" className="scroll-mt-24 border-b border-white/10 bg-[#0c1520]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <h2 id="how-heading" className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          How it works
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-ink">
          Retrieval-augmented generation. The model answers from the notes in
          this repo. It does not invent a price or a city.
        </p>
        <ol className="mt-10 grid gap-4 lg:grid-cols-3">
          {steps.map((step) => (
            <li key={step.n} className="panel relative p-6">
              <p className="text-3xl font-extrabold text-cyan">{step.n}</p>
              <h3 className="mt-3 text-2xl font-extrabold tracking-tight">{step.title}</h3>
              <p className="mt-3 leading-7 text-ink">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="panel mt-6 p-6 sm:p-8">
          <h3 className="text-2xl font-extrabold tracking-tight">Knowledge base</h3>
          <p className="mt-2 max-w-2xl leading-7 text-ink">
            These markdown files are the only notes the assistant retrieves. The
            sources panel shows the passage used for the latest answer.
          </p>
          <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
            {files.map((file) => (
              <li key={file.source} className="border-b border-white/15 py-2.5 text-base leading-6">
                <span className="font-bold text-accent">{file.source}</span>
                <span className="text-ink"> — {file.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
