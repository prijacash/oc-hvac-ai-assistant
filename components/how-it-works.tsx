import { listKnowledgeFiles } from "@/lib/knowledge/load";

const steps = [
  {
    n: "1",
    title: "Question",
    text: "A visitor asks about a price, a city, or a visit.",
  },
  {
    n: "2",
    title: "Retrieve",
    text: "The question is matched to the shop's own docs: the price list, the service area, and the FAQs.",
  },
  {
    n: "3",
    title: "Answer",
    text: "The reply cites those passages. A visit is logged only through the booking tool.",
  },
];

export function HowItWorks() {
  const files = listKnowledgeFiles();

  return (
    <section id="how" aria-labelledby="how-heading" className="mx-auto max-w-6xl px-4 py-8">
      <h2 id="how-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">
        How it works
      </h2>
      <p className="mt-3 max-w-2xl text-lg leading-8 text-muted">
        Retrieval-augmented generation. The model answers from the notes in this
        repo instead of inventing a price or a city.
      </p>
      <ol className="mt-8 grid gap-4 lg:grid-cols-3">
        {steps.map((step) => (
          <li key={step.n} className="panel p-5">
            <p className="text-sm font-semibold text-accent">{step.n}</p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight">{step.title}</h3>
            <p className="mt-2 leading-7 text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
      <div className="panel mt-6 p-5">
        <h3 className="text-xl font-semibold tracking-tight">Knowledge base</h3>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          These markdown files are what the assistant retrieves. The sources panel
          shows the passage used for the latest answer.
        </p>
        <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
          {files.map((file) => (
            <li key={file.source} className="border-b border-line py-2 text-sm leading-6">
              <span className="font-semibold text-ink">{file.source}</span>
              <span className="text-muted"> — {file.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
