import type { UIMessage } from "ai";

export type SourceCitation = {
  id: string;
  source: string;
  title: string;
  excerpt?: string;
};

export type ChatMetadata = {
  sources?: SourceCitation[];
  retrieval?: "embedding" | "keyword";
  weakMatch?: boolean;
};

export type AnswerSnapshot = {
  question: string;
  preview: string;
  sources: SourceCitation[];
  retrieval?: "embedding" | "keyword";
  weakMatch?: boolean;
  sample?: boolean;
};

export type ChatMessage = UIMessage<ChatMetadata>;

export const APPOINTMENT_TOOL = "requestServiceAppointment";
