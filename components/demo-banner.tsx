import { AssistantLauncher } from "@/components/assistant-launcher";

export function DemoBanner() {
  return (
    <div className="border-b-4 border-signal bg-charcoal text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-base leading-6">
          <span className="font-semibold">Portfolio demo:</span> AI assistant
          (RAG) built by Prija Cash for local HVAC shops.
        </p>
        <AssistantLauncher className="btn btn-signal w-full shrink-0 sm:w-auto">
          Try it
        </AssistantLauncher>
      </div>
    </div>
  );
}
