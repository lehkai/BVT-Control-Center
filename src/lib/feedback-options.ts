import type { FeedbackSeverity, FeedbackStatus } from "@/types/database";

export const feedbackStatuses = [
  "new",
  "reviewed",
  "converted",
  "rejected",
  "closed",
] as const satisfies readonly FeedbackStatus[];

export const feedbackSeverities = [
  "low",
  "medium",
  "high",
  "critical",
] as const satisfies readonly FeedbackSeverity[];

export const feedbackCategories = [
  "organisation",
  "helfer",
  "stationen",
  "verpflegung",
  "kommunikation",
  "sicherheit",
  "turnier",
  "sonstiges",
] as const;

export type FeedbackCategory = (typeof feedbackCategories)[number];
