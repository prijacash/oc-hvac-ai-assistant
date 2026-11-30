import Image from "next/image";
import { AssistantLauncher } from "@/components/assistant-launcher";
import { company } from "@/lib/company";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 lg:grid-cols-[1.15fr_0.85fr] lg:py-14">
      <div>
        <h1 className="display text-[2.35rem] uppercase text-ink sm:text-6xl lg:text-7xl">
          Air conditioning and heating for Orange County homes.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-ink sm:mt-5 sm:text-lg sm:leading-8">
          {company.name} works out of Santa Ana and rolls trucks across the
          county. We repair central air, furnaces, and heat pumps. A weekday
          diagnostic visit is $89.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <AssistantLauncher
            prefill="I'd like to book a tune-up."
            className="btn btn-brand w-full sm:w-auto"
          >
            Book a tune-up
          </AssistantLauncher>
          <AssistantLauncher className="btn w-full sm:w-auto">
            Ask our AI assistant
          </AssistantLauncher>
        </div>
        <p className="mt-4 text-base">
          Or call{" "}
          <a href={company.phoneTel} className="font-semibold underline">
            {company.phoneDisplay}
          </a>
          .
        </p>
      </div>
      <figure className="border-2 border-charcoal bg-charcoal stamp-shadow">
        <Image
          src="/images/hero-condenser.jpg"
          alt="Gray outdoor air conditioner on a concrete pad beside a beige stucco house and a trimmed hedge."
          width={1152}
          height={864}
          priority
          sizes="(min-width: 1024px) 32rem, 100vw"
          className="aspect-[4/3] h-auto w-full object-cover"
        />
        <figcaption className="px-3 py-2 text-sm text-white">
          Residential condensers, furnaces, and heat pumps
        </figcaption>
      </figure>
    </section>
  );
}
