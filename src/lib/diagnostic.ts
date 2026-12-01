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

export type DiagFormState = {
  status: "idle" | "ok" | "error";
  fieldErrors?: Partial<Record<DiagnosticField, DiagErrorCode>>;
  formError?: "rate" | "server";
  values?: Partial<Record<DiagnosticField, string>>;
};

export const initialDiagState: DiagFormState = { status: "idle" };
