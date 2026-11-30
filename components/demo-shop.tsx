import { company } from "@/lib/company";
import { listServiceCities } from "@/lib/knowledge/cities";

export function DemoShop() {
  const cities = listServiceCities();
  return (
    <section aria-labelledby="shop-heading" className="mx-auto max-w-6xl px-4 py-8">
      <div className="panel p-6 sm:p-8">
        <h2 id="shop-heading" className="text-2xl font-semibold tracking-tight">
          Demo business: Orange County HVAC Techs (fictional)
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Not a real contractor. The prices, cities, and license below are the
          notes the assistant is allowed to use.
        </p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Fact title="Phone" value={company.phoneDisplay} />
          <Fact title="Weekdays" value="7:00 a.m.–6:00 p.m." />
          <Fact title="Diagnostic" value="$89 weekday" />
          <Fact title="Comfort Club" value="$189 / year" />
        </dl>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div>
            <h3 className="text-base font-semibold">Services</h3>
            <ul className="mt-2 space-y-1 text-sm leading-6 text-muted">
              <li>AC repair, after a diagnostic</li>
              <li>Heating, including furnaces that will not start</li>
              <li>Maintenance plans, two tune-ups a year</li>
            </ul>
          </div>
          <div>
            <h3 className="text-base font-semibold">Service area</h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              {cities.length} cities in Orange County, from the Santa Ana shop at{" "}
              {company.address}. {company.license} is a demo license.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Fact({ title, value }: { title: string; value: string }) {
  return (
    <div>
      <dt className="text-sm text-muted">{title}</dt>
      <dd className="mt-1 font-semibold text-ink">{value}</dd>
    </div>
  );
}
