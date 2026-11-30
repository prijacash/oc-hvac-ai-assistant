import { listKnowledgeFiles } from "@/lib/knowledge/load";

const steps = [
  {
    n: "1",
    title: "Question",
    text: "A visitor asks about a price, a city, or a visit. The question goes to the assistant as written.",
  },
  {
    n: "2",
    title: "Retrieve",
    text: "The question is matched against the shop's own docs: the price list, the service area, and the FAQs. The closest passages are the only notes the model may use.",
  },
  {
    n: "3",
    title: "Answer",
    text: "The reply comes back with those passages cited. A visit is logged only when the booking tool accepts the city and the safety rules.",
  },
];

export function HowItWorks() {
  const files = listKnowledgeFiles();

  return (
    <section
      id="how"
      aria-labelledby="how-heading"
      className="scroll-mt-8 border-t-2 border-charcoal bg-white lg:scroll-mt-44"
    >
      <div className="mx-auto max-w-6xl px-4 py-12">
        <h2 id="how-heading" className="display text-5xl uppercase sm:text-6xl">
          How the AI works
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-8">
          This is retrieval-augmented generation. The model answers from the
          shop notes in this repo. It does not invent a price, a city, or a
          dispatch.
        </p>
        <ol className="mt-8 grid border-2 border-charcoal lg:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.n}
              className="border-b-2 border-charcoal p-5 last:border-b-0 lg:border-r-2 lg:border-b-0 lg:last:border-r-0"
            >
              <p aria-hidden="true" className="font-display text-5xl text-brand">
                {step.n}
              </p>
              <h3 className="display mt-2 text-3xl uppercase">{step.title}</h3>
              <p className="mt-3 leading-7">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <h3 className="display text-3xl uppercase">Knowledge base</h3>
          <p className="mt-2 max-w-2xl leading-7">
            These markdown files are the only source the assistant retrieves.
            Open a citation in the chat to read the passage it used.
          </p>
          <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
            {files.map((file) => (
              <li
                key={file.source}
                className="border-b border-line py-2 text-base leading-6"
              >
                <span className="font-semibold">{file.source}</span>
                <span className="text-muted"> — {file.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
