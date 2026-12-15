"use server";

import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { headers } from "next/headers";
import {
  diagnosticFields,
  marketLabels,
  serviceIds,
  startPaths,
  type DiagErrorCode,
  type DiagFormState,
  type DiagnosticField,
  type DiagnosticRecord,
  type MarketCode,
  type ServiceId,
  type StartPath,
} from "@/lib/diagnostic";
import { queueDiagnosticDelivery } from "@/lib/delivery";

const WINDOW_MS = 15 * 60 * 1000;
// Production keeps the strict cap; local QA shares one IP and would exhaust it.
const MAX_PER_WINDOW = process.env.NODE_ENV === "production" ? 5 : 50;
const buckets = new Map<string, number[]>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const hits = (buckets.get(key) ?? []).filter((stamp) => now - stamp < WINDOW_MS);
  if (hits.length >= MAX_PER_WINDOW) {
    buckets.set(key, hits);
    return true;
  }
  hits.push(now);
  buckets.set(key, hits);
  return false;
}

const marketSet = new Set<string>(Object.keys(marketLabels));
const serviceSet = new Set<string>(serviceIds);
const startSet = new Set<string>(startPaths);

function countDigits(value: string): number {
  return (value.match(/\d/g) ?? []).length;
}

export async function submitBrief(
  _prev: DiagFormState,
  formData: FormData,
): Promise<DiagFormState> {
  const raw = (field: DiagnosticField) => String(formData.get(field) ?? "").trim();
  const values: DiagFormState["values"] = Object.fromEntries(
    diagnosticFields.map((field) => [field, raw(field)]),
  );

  if (String(formData.get("website") ?? "").length > 0) {
    return { status: "ok", values };
  }

  const ip =
    (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";

  const fieldErrors: Partial<Record<DiagnosticField, DiagErrorCode>> = {};

  const name = raw("name");
  if (!name) fieldErrors.name = "required";
  else if (name.length < 2) fieldErrors.name = "short";
  else if (name.length > 120) fieldErrors.name = "long";

  const company = raw("company");
  if (!company) fieldErrors.company = "required";
  else if (company.length < 2) fieldErrors.company = "short";
  else if (company.length > 160) fieldErrors.company = "long";

  const whatsapp = raw("whatsapp");
  const digits = countDigits(whatsapp);
  if (!whatsapp) fieldErrors.whatsapp = "required";
  else if (digits < 8 || digits > 15) fieldErrors.whatsapp = "phone";

  const market = raw("market");
  if (!market || !marketSet.has(market)) fieldErrors.market = "required";

  const start = raw("start");
  if (!start || !startSet.has(start)) fieldErrors.start = "required";

  const selected = formData
    .getAll("services")
    .map((value) => String(value))
    .filter((value) => serviceSet.has(value)) as ServiceId[];

  let servicesError: DiagErrorCode | undefined;
  if (start === "direct" && selected.length === 0) {
    servicesError = "services";
  }

  if (Object.keys(fieldErrors).length > 0 || servicesError) {
    return {
      status: "error",
      fieldErrors: servicesError
        ? { ...fieldErrors, services: "services" }
        : fieldErrors,
      values,
      services: selected,
    };
  }

  if (rateLimited(ip)) {
    return { status: "error", formError: "rate", values };
  }

  const locale = formData.get("locale") === "ar" ? "ar" : "en";

  const record: DiagnosticRecord = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    locale,
    name,
    company,
    whatsapp,
    market: market as MarketCode,
    start: start as StartPath,
    services: start === "direct" ? selected : [],
  };

  try {
    const dir = path.join(process.cwd(), ".data");
    await mkdir(dir, { recursive: true });
    await appendFile(
      path.join(dir, "diagnostics.jsonl"),
      `${JSON.stringify(record)}\n`,
      "utf8",
    );
  } catch (error) {
    console.error("[diagnostic] could not persist submission", error);
    return { status: "error", formError: "server", values };
  }

  try {
    const delivery = await queueDiagnosticDelivery(record);
    if (delivery.errors.length > 0) {
      console.warn(
        `[diagnostic] delivery for ${record.id}: ${delivery.errors.join("; ")}`,
      );
    }
  } catch (error) {
    console.error("[diagnostic] delivery queue failed (record saved)", error);
  }

  return { status: "ok", values };
}
