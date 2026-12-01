export const errorCodes = [
  "required",
  "email",
  "phone",
  "short",
  "long",
] as const;

export type DiagErrorCode = (typeof errorCodes)[number];

export const diagnosticFields = [
  "name",
  "company",
  "email",
  "whatsapp",
  "market",
  "pillar",
  "bottleneck",
  "spend",
] as const;

export type DiagnosticField = (typeof diagnosticFields)[number];

export const marketLabels = {
  eg: "Egypt",
  sa: "Saudi Arabia",
  ae: "UAE",
  kw: "Kuwait",
  om: "Oman",
  other: "Other",
} as const;

export type MarketCode = keyof typeof marketLabels;

export type DiagnosticRecord = {
  id: string;
  createdAt: string;
  locale: "en" | "ar";
  name: string;
  company: string;
  email: string;
  whatsapp: string;
  market: MarketCode | string;
  pillar: string | null;
  bottleneck: string;
  spend: string | null;
};

export type DiagFormState = {
  status: "idle" | "ok" | "error";
  fieldErrors?: Partial<Record<DiagnosticField, DiagErrorCode>>;
  formError?: "rate" | "server";
  values?: Partial<Record<DiagnosticField, string>>;
};

export const initialDiagState: DiagFormState = { status: "idle" };
