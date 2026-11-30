"use client";

export const OPEN_ASSISTANT_EVENT = "oc-hvac-open-assistant";

export type OpenAssistantDetail = {
  prefill?: string;
};

export function openAssistant(detail?: OpenAssistantDetail) {
  window.dispatchEvent(
    new CustomEvent<OpenAssistantDetail>(OPEN_ASSISTANT_EVENT, { detail }),
  );
}

export function AssistantLauncher({
  children,
  className,
  prefill,
}: {
  children: React.ReactNode;
  className?: string;
  prefill?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => openAssistant(prefill ? { prefill } : undefined)}
    >
      {children}
    </button>
  );
}
