import { company } from "@/lib/company";

const facts = [
  { value: "$89", label: "Weekday diagnostic visit" },
  { value: "7am–6pm", label: "Monday through Friday" },
  { value: "8am–2pm", label: "Saturday shop hours" },
  { value: "CSLB", label: "Demo license #999999" },
];

export function TrustStrip() {
  return (
    <section aria-label="Shop facts" className="bg-charcoal text-white">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4">
        {facts.map((fact) => (
          <li
            key={fact.label}
            className="border-b border-white/15 px-4 py-5 odd:border-r lg:border-b-0 lg:border-r lg:last:border-r-0"
          >
            <p className="font-display text-3xl leading-none text-signal sm:text-5xl">
              {fact.value}
            </p>
            <p className="mt-2 text-sm leading-5 text-white">{fact.label}</p>
          </li>
        ))}
      </ul>
      <p className="sr-only">
        {company.license} is a fictional license number for this demo.
      </p>
    </section>
  );
}
