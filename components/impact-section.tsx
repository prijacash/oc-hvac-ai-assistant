const impacts = [
  {
    title: "Answers after the office closes",
    text: "The assistant stays on the site. It does not shut off at 6 p.m. the way the fictional shop’s posted hours do.",
    icon: "clock",
  },
  {
    title: "Quotes the published price",
    text: "A weekday diagnostic in the shop notes is $89. The model is told to copy that figure, not invent a single “exact” quote for a house it has not seen.",
    icon: "tag",
  },
  {
    title: "Captures the visit",
    text: "Booking runs through a tool that checks the city and the safety rules. A gas smell becomes a 911 instruction, not a dispatched truck.",
    icon: "book",
  },
];

export function ImpactSection() {
  return (
    <section id="impact" aria-labelledby="impact-heading" className="scroll-mt-24 border-b border-white/10 bg-[#16120c]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <h2 id="impact-heading" className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
          What this demo can do for a shop
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-ink">
          Capabilities of this assistant, grounded in the fictional shop’s notes.
          Not client results, and not testimonials.
        </p>
        <ul className="mt-10 grid gap-5 lg:grid-cols-3">
          {impacts.map((item) => (
            <li key={item.title} className="panel p-6">
              <Icon name={item.icon} />
              <h3 className="mt-4 text-2xl font-extrabold tracking-tight">{item.title}</h3>
              <p className="mt-3 leading-7 text-ink">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Icon({ name }: { name: string }) {
  const common = "h-10 w-10 text-cyan";
  if (name === "clock") {
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true" className={common} fill="none">
        <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="2.4" />
        <path d="M20 12v9l6 3" stroke="#ffb020" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "tag") {
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true" className={common} fill="none">
        <path d="M8 20 20 8h12v12L20 32 8 20Z" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="26" cy="14" r="2" fill="#ffb020" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={common} fill="none">
      <rect x="8" y="8" width="24" height="24" rx="3" stroke="currentColor" strokeWidth="2.4" />
      <path d="M14 20h12M14 15h8" stroke="#ffb020" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
