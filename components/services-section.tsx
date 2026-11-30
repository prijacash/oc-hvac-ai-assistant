const services = [
  {
    n: "01",
    title: "AC repair",
    text: "Warm air, short cycling, frozen lines, failed capacitors, fan motors, and condensate leaks. Diagnosis comes before a repair price. We work on Carrier, Trane, Lennox, Rheem, Goodman, and most other residential brands.",
    price: "Common repairs $180–$850",
  },
  {
    n: "02",
    title: "Heating",
    text: "Gas and electric furnaces that will not start, short cycle, or run loud. Igniters, flame sensors, inducers, and control boards. A cracked heat exchanger shuts the furnace down. We do not patch one.",
    price: "Common repairs $200–$900",
  },
  {
    n: "03",
    title: "Maintenance plans",
    text: "Comfort Club covers two tune-ups a year, a spring cooling visit and a fall heating visit. Members skip the diagnostic fee, get 15% off repairs, and move ahead of routine calls. Parts and refrigerant are extra.",
    price: "$189 a year, one system",
  },
];

const also = [
  {
    title: "Heat pumps",
    text: "Repair, and changeouts when the ducts and electrical panel can carry the new equipment. Rebates are checked at the visit. We do not quote a rebate dollar amount here.",
  },
  {
    title: "Duct cleaning",
    text: "Supply and return cleaning on a typical house, plus a look at the ducts we can reach. It is housekeeping for dust. It is not mold remediation.",
  },
  {
    title: "Outside this shop",
    text: "No solar, pool equipment, water heaters, or plumbing. No commercial rooftop units over 10 tons. Los Angeles, Riverside, San Bernardino, and San Diego counties are off the map.",
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-8 border-t-2 border-charcoal bg-white lg:scroll-mt-44"
    >
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h2
          id="services-heading"
          className="display max-w-3xl text-5xl uppercase sm:text-6xl"
        >
          What the trucks are for
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-8">
          Repair first, then a plan to keep the system on a spring and fall
          schedule. Prices below are the shop&apos;s published ranges. A written
          estimate after a visit controls.
        </p>
        <ol className="mt-8 grid border-2 border-charcoal lg:grid-cols-3">
          {services.map((service) => (
            <li
              key={service.title}
              className="border-b-2 border-charcoal p-5 last:border-b-0 lg:border-r-2 lg:border-b-0 lg:last:border-r-0"
            >
              <p aria-hidden="true" className="font-display text-5xl text-brand">
                {service.n}
              </p>
              <h3 className="display mt-2 text-4xl uppercase">{service.title}</h3>
              <p className="mt-3 leading-7">{service.text}</p>
              <p className="mt-4 font-display text-2xl uppercase text-brand">
                {service.price}
              </p>
            </li>
          ))}
        </ol>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {also.map((item) => (
            <li key={item.title} className="border-t-4 border-charcoal pt-3">
              <h3 className="font-display text-2xl uppercase">{item.title}</h3>
              <p className="mt-2 leading-7 text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
