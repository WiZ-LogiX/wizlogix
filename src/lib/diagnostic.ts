export const errorCodes = ["required", "phone", "short", "long", "services"] as const;

export type DiagErrorCode = (typeof errorCodes)[number];

export const diagnosticFields = ["name", "company", "whatsapp", "market", "start"] as const;

export type DiagnosticField = (typeof diagnosticFields)[number];

export const marketLabels = {
  eg: "Egypt",
  gcc: "Saudi Arabia / UAE / GCC",
  jo: "Jordan / Regional",
} as const;

export type MarketCode = keyof typeof marketLabels;

export const startPaths = ["audit", "direct"] as const;

export type StartPath = (typeof startPaths)[number];

export const serviceLabels = {
  brand: "Brand identity / corporate profile",
  website: "Conversion website / landing page",
  content: "Content & video storytelling / social media",
  paid: "Paid media management",
  automation: "WhatsApp / CRM lead automation",
  process: "Process improvement, SOPs & quoting redesign",
  analytics: "GA4 / Meta CAPI & executive BI dashboard",
  custom: "Custom operational system",
} as const;

export type ServiceId = keyof typeof serviceLabels;

export const serviceIds = Object.keys(serviceLabels) as ServiceId[];

export type DiagnosticRecord = {
  id: string;
  createdAt: string;
  locale: "en" | "ar";
  name: string;
  company: string;
  whatsapp: string;
  market: MarketCode;
  start: StartPath;
  services: ServiceId[];
};

export type DiagFormState = {
  status: "idle" | "ok" | "error";
  fieldErrors?: Partial<Record<DiagnosticField | "services", DiagErrorCode>>;
  formError?: "rate" | "server";
  values?: Partial<Record<DiagnosticField, string>>;
  services?: ServiceId[];
};

export const initialDiagState: DiagFormState = { status: "idle" };
