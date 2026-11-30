import { company } from "@/lib/company";

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-6xl px-4 pb-10 text-sm leading-6 text-muted">
      <p>
        Gas smell or a carbon monoxide alarm: leave the building and call 911,
        then {company.gasUtility} at {company.gasPhone}. This demo will not
        dispatch a technician first.
      </p>
      <p className="mt-2">
        {company.name}, {company.phoneDisplay}, and {company.license} are
        invented for this portfolio demo.
      </p>
    </footer>
  );
}
