import { company } from "@/lib/company";

export function SiteFooter() {
  return (
    <footer className="bg-charcoal text-white">
      <p className="bg-brand px-4 py-3 text-center text-base leading-6">
        Gas smell or a carbon monoxide alarm: leave the building and call 911,
        then {company.gasUtility} at {company.gasPhone}. This shop does not send
        a technician as the first response.
      </p>
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="font-display text-2xl uppercase">Orange County HVAC Techs</p>
          <p className="mt-2 text-sm leading-6 text-white">
            Demo site — fictional company.
          </p>
          <p className="mt-3 leading-7">
            {company.address}
            <br />
            {company.license}
          </p>
        </div>
        <div>
          <p className="font-display text-2xl uppercase">Hours</p>
          <ul className="mt-3 space-y-2 leading-7">
            <li>{company.weekdayHours}</li>
            <li>{company.saturdayHours}</li>
            <li>{company.sundayHours}</li>
          </ul>
        </div>
        <div>
          <p className="font-display text-2xl uppercase">Contact</p>
          <p className="mt-3 leading-7">
            <a href={company.phoneTel} className="text-signal underline">
              {company.phoneDisplay}
            </a>
            <br />
            <a href={`mailto:${company.email}`} className="underline">
              {company.email}
            </a>
          </p>
        </div>
      </div>
      <p className="border-t border-white/20 px-4 pt-4 pb-24 text-center text-sm leading-6 text-white lg:pb-4">
        {company.name}, the address, the 555 phone number, and the license are
        invented for a portfolio demo by Prija Cash. Not a licensed contractor.
      </p>
    </footer>
  );
}
