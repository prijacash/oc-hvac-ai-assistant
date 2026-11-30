import { company } from "@/lib/company";

export function AreaSection({ cities }: { cities: string[] }) {
  return (
    <section
      id="area"
      aria-labelledby="area-heading"
      className="scroll-mt-8 border-t-2 border-charcoal lg:scroll-mt-44"
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-[20rem_1fr]">
        <div className="border-2 border-charcoal bg-signal p-5 text-ink">
          <h2 id="area-heading" className="display text-5xl uppercase">
            Service area
          </h2>
          <p className="mt-3 leading-7">
            Homes in these Orange County cities. Anywhere else, including Long
            Beach, we point you to a local company. The assistant books only
            this list.
          </p>
          <dl className="mt-5 space-y-3 text-base">
            <div>
              <dt className="font-display text-xl uppercase">Weekdays</dt>
              <dd>{company.weekdayHours}</dd>
            </div>
            <div>
              <dt className="font-display text-xl uppercase">Saturday</dt>
              <dd>{company.saturdayHours}</dd>
            </div>
            <div>
              <dt className="font-display text-xl uppercase">Sunday</dt>
              <dd>{company.sundayHours}</dd>
            </div>
            <div>
              <dt className="font-display text-xl uppercase">Shop</dt>
              <dd>{company.address}</dd>
            </div>
          </dl>
        </div>
        <div>
          <h3 className="display text-3xl uppercase">
            {cities.length} cities on the route
          </h3>
          <ul className="mt-4 columns-2 gap-x-8 md:columns-3">
            {cities.map((city) => (
              <li
                key={city}
                className="break-inside-avoid border-b border-line py-2"
              >
                {city}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
