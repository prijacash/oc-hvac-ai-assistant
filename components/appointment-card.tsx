import type { AppointmentResult } from "@/lib/appointments/types";

export function AppointmentCard({ result }: { result: AppointmentResult }) {
  if (result.status === "emergency-redirect") {
    return (
      <article className="border-2 border-brand bg-[#fff1f2] p-3 text-sm text-[#6f1220]">
        <p className="font-semibold">Gas or carbon monoxide — do not wait</p>
        <p className="mt-1 leading-6">{result.message}</p>
        <p className="mt-2 text-xs font-medium">Log id {result.id} · not a dispatch</p>
      </article>
    );
  }

  if (result.status === "needs-info") {
    return (
      <article className="border-2 border-charcoal bg-[#fff4cc] p-3 text-sm">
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
    <article
      className={
        result.emergency
          ? "border-2 border-brand bg-white p-3 text-sm"
          : "border-2 border-charcoal bg-white p-3 text-sm"
      }
    >
      <p className="font-semibold">
        {result.emergency ? "Emergency visit logged" : "Visit request logged"}
      </p>
      <p className="mt-1 leading-6">{result.message}</p>
      <p className="mt-2 font-mono text-xs">Confirmation {result.id}</p>
    </article>
  );
}
