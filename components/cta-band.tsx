import { AssistantLauncher } from "@/components/assistant-launcher";
import { company } from "@/lib/company";

export function CtaBand() {
  return (
    <section aria-labelledby="cta-heading" className="bg-brand text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 id="cta-heading" className="display text-4xl uppercase sm:text-5xl">
            Book the tune-up. Ask a question first if you want.
          </h2>
          <p className="mt-3 max-w-xl text-lg leading-8 text-white">
            The assistant can quote the published ranges and log a visit request.
            A person would still confirm the window by phone at {company.phoneDisplay}.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <AssistantLauncher
            prefill="I'd like to book a tune-up."
            className="btn btn-signal"
          >
            Book a tune-up
          </AssistantLauncher>
          <AssistantLauncher className="btn btn-invert">
            Ask our AI assistant
          </AssistantLauncher>
        </div>
      </div>
    </section>
  );
}
