import type { ReactNode } from "react";
import { AppointmentCard } from "@/components/appointment-card";
import { Citation } from "@/components/citation";
import type { AppointmentResult } from "@/lib/appointments/types";
import type { AnswerSnapshot, SourceCitation } from "@/lib/chat/types";

const diagnosticExcerpt =
  "Weekdays during posted business hours: $89.\nSaturday during posted hours: $129.\nAfter-hours emergency trip, including Sunday and holidays: $149, plus the repair.\nThe weekday or Saturday diagnostic fee is waived when the customer approves a repair on that same visit.";

export const featuredAnswer: AnswerSnapshot = {
  sample: true,
  question: "How much is a weekday diagnostic visit?",
  preview:
    "A weekday diagnostic visit during posted hours is $89. It is waived when a repair is approved on that same visit. Comfort Club members do not pay a diagnostic fee.",
  sources: [
    {
      id: "pricing-diagnostic",
      source: "pricing.md",
      title: "Diagnostic visit",
      excerpt: diagnosticExcerpt,
    },
  ],
};

const confirmed: AppointmentResult = {
  ok: true,
  status: "confirmed",
  emergency: false,
  emergencyKind: "none",
  dispatch: true,
  id: "OC-SAMPLE-1042",
  message:
    "Request OC-SAMPLE-1042 is logged for Priya Shah in Irvine. Preferred time: Thursday morning. The office would confirm a two-hour window. This is a fictional demo log, not a real appointment.",
  appointment: {
    id: "OC-SAMPLE-1042",
    name: "Priya Shah",
    city: "Irvine",
    cityMatched: "Irvine",
    issue: "Upstairs system is blowing warm air.",
    preferredTime: "Thursday morning",
    urgency: "routine",
    emergencyKind: "none",
    dispatch: true,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
};

export function SampleConversation() {
  return (
    <div className="space-y-3">
      <p className="rounded-xl border border-accent/40 bg-accent/10 px-3 py-2 text-xs leading-5 text-ink">
        Sample, written by hand — not a live model response.
      </p>
      <Bubble role="user">How much is a weekday diagnostic visit?</Bubble>
      <Bubble role="assistant">
        A weekday diagnostic visit during posted hours is $89. It is waived when
        a repair is approved on that same visit. Comfort Club members do not pay
        a diagnostic fee.
        <SampleSources
          openFirst
          sources={[
            {
              id: "pricing-diagnostic",
              source: "pricing.md",
              title: "Diagnostic visit",
              excerpt: diagnosticExcerpt,
            },
          ]}
        />
      </Bubble>
      <Bubble role="user">
        I smell gas in the kitchen. Can you send someone?
      </Bubble>
      <Bubble role="assistant">
        Leave the building now and call 911 from outside, then the gas utility.
        This shop will not send a technician as the first response.
        <div className="mt-2">
          <AppointmentCard
            result={{
              ok: true,
              status: "emergency-redirect",
              emergency: true,
              emergencyKind: "gas",
              dispatch: false,
              id: "OC-SAMPLE-9110",
              message:
                "Leave the building now. Do not wait for a technician. From outside, call 911, then call Southern California Gas Company at 1-800-427-2200. Reference OC-SAMPLE-9110 is only a log. It is not a dispatch.",
              appointment: {
                id: "OC-SAMPLE-9110",
                name: "Sample",
                city: "Santa Ana",
                cityMatched: "Santa Ana",
                issue: "Gas smell in the kitchen",
                preferredTime: "Now",
                urgency: "emergency",
                emergencyKind: "gas",
                dispatch: false,
                createdAt: "2026-01-01T00:00:00.000Z",
              },
            }}
          />
        </div>
        <SampleSources
          sources={[
            {
              id: "emergency-gas",
              source: "emergency.md",
              title: "Gas smell or carbon monoxide",
              excerpt:
                "Leave the building immediately. From outside, call 911. Then call the Southern California Gas Company emergency line at 1-800-427-2200. Do not wait for Orange County HVAC Techs. We will not dispatch a technician as the first response.",
            },
          ]}
        />
      </Bubble>
      <Bubble role="user">
        Book a routine visit for Priya Shah in Irvine. The upstairs system blows
        warm air. Thursday morning is fine.
      </Bubble>
      <Bubble role="assistant">
        <AppointmentCard result={confirmed} />
        <p className="mt-2">
          I logged that as a routine request. A real shop would still confirm the
          two-hour window by phone. This id is only a demo log.
        </p>
        <SampleSources
          sources={[
            {
              id: "booking-collect",
              source: "booking.md",
              title: "What we collect",
              excerpt:
                "A service request needs a customer name, a city on the service-area list, a short description of the issue, a preferred day and time window, and an urgency. The chat does not collect a phone number or a payment.",
            },
          ]}
        />
      </Bubble>
    </div>
  );
}

function Bubble({
  role,
  children,
}: {
  role: "user" | "assistant";
  children: ReactNode;
}) {
  const user = role === "user";
  return (
    <div className={user ? "flex justify-end" : "flex justify-start"}>
      <div
        className={
          user
            ? "max-w-[90%] rounded-2xl bg-accent px-3 py-2 text-sm leading-6 text-[#1a140c]"
            : "max-w-[95%] rounded-2xl border border-line bg-white/5 px-3 py-2 text-sm leading-6 text-ink"
        }
      >
        {children}
      </div>
    </div>
  );
}

function SampleSources({
  sources,
  openFirst = false,
}: {
  sources: SourceCitation[];
  openFirst?: boolean;
}) {
  return (
    <ul className="mt-2 flex flex-col items-start gap-2">
      {sources.map((source, index) => (
        <li key={source.id}>
          <Citation source={source} defaultOpen={openFirst && index === 0} />
        </li>
      ))}
    </ul>
  );
}
