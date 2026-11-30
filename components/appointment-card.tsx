import type { AppointmentResult } from "@/lib/appointments/types";

export function AppointmentCard({ result }: { result: AppointmentResult }) {
  if (result.status === "emergency-redirect") {
    return (
      <article className="rounded-xl border border-[#ffb4b4] bg-[#3a1518] p-3 text-sm text-[#ffe8e8]">
        <p className="font-semibold">Gas or carbon monoxide — do not wait</p>
        <p className="mt-1 leading-6">{result.message}</p>
        <p className="mt-2 text-xs font-medium">Log id {result.id} · not a dispatch</p>
      </article>
    );
  }

  if (result.status === "needs-info") {
    return (
      <article className="rounded-xl border border-accent/50 bg-accent/10 p-3 text-sm text-ink">
        <p className="font-semibold">Need a few details before logging a visit</p>
        <p className="mt-1 leading-6">{result.message}</p>
        <ul className="mt-2 list-disc pl-4">
          {Object.entries(result.fieldErrors).map(([field, error]) => (
            <li key={field}>{error}</li>
          ))}
        </ul>
      </article>
    );
  }

  return (
    <article className="rounded-xl border border-line bg-white/5 p-3 text-sm text-ink">
      <p className="font-semibold">
        {result.emergency ? "Emergency visit logged" : "Visit request logged"}
      </p>
      <p className="mt-1 leading-6">{result.message}</p>
      <p className="mt-2 font-mono text-xs text-muted">Confirmation {result.id}</p>
    </article>
  );
}
