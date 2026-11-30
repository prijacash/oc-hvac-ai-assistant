import { AssistantLauncher } from "@/components/assistant-launcher";
import { LogoMark } from "@/components/logo-mark";
import { company } from "@/lib/company";

const links = [
  { href: "#how", label: "How it works" },
  { href: "#services", label: "Services" },
  { href: "#area", label: "Service area" },
  { href: "#reviews", label: "Reviews" },
];

export function SiteHeader() {
  return (
    <header className="z-30 bg-charcoal text-white lg:sticky lg:top-0">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-x-3 gap-y-3 px-4 py-3 lg:grid-cols-[1fr_auto_auto] lg:gap-6">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <LogoMark className="h-11 w-11 shrink-0" />
          <span className="min-w-0">
            <span className="display block text-xl uppercase leading-none sm:text-3xl">
              Orange County
              <br />
              HVAC Techs
            </span>
            <span className="mt-1 block text-sm text-white">
              Heating and air · Santa Ana
            </span>
          </span>
        </a>
        <a
          href={company.phoneTel}
          className="inline-flex min-h-11 items-center justify-end whitespace-nowrap font-display text-lg font-semibold leading-none text-signal underline decoration-2 underline-offset-4 sm:text-2xl lg:text-3xl"
        >
          {company.phoneDisplay}
        </a>
        <AssistantLauncher
          prefill="I'd like to book a tune-up."
          className="btn btn-signal col-span-2 w-full lg:col-span-1 lg:w-auto"
        >
          Book a tune-up
        </AssistantLauncher>
      </div>
      <nav aria-label="Page" className="border-t border-white/20">
        <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-5 px-4 text-base font-semibold">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="inline-flex min-h-11 items-center hover:text-signal">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="hazard-bar" aria-hidden="true" />
    </header>
  );
}
