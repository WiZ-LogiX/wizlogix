"use server";

import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { headers } from "next/headers";
import {
  diagnosticFields,
  marketLabels,
  type DiagErrorCode,
  type DiagFormState,
  type DiagnosticField,
  type DiagnosticRecord,
} from "@/lib/diagnostic";
import { pillars } from "@/lib/framework";
import { queueDiagnosticDelivery } from "@/lib/delivery";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 5;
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

const markets = new Set<string>(Object.keys(marketLabels));
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function countDigits(value: string): number {
  return (value.match(/\d/g) ?? []).length;
}

export async function submitDiagnostic(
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
  if (rateLimited(ip)) {
    return { status: "error", formError: "rate", values };
  }

  const fieldErrors: Partial<Record<DiagnosticField, DiagErrorCode>> = {};

  const name = raw("name");
  if (!name) fieldErrors.name = "required";
  else if (name.length < 2) fieldErrors.name = "short";

  const company = raw("company");
  if (!company) fieldErrors.company = "required";
  else if (company.length < 2) fieldErrors.company = "short";

  const email = raw("email");
  if (!email) fieldErrors.email = "required";
  else if (!emailPattern.test(email)) fieldErrors.email = "email";

  const whatsapp = raw("whatsapp");
  const digits = countDigits(whatsapp);
  if (!whatsapp) fieldErrors.whatsapp = "required";
  else if (digits < 8 || digits > 15) fieldErrors.whatsapp = "phone";

  const market = raw("market");
  if (!market || !markets.has(market)) fieldErrors.market = "required";

  const pillar = raw("pillar");
  if (pillar && !pillars.some((item) => item.id === pillar)) {
    fieldErrors.pillar = "required";
  }

  const bottleneck = raw("bottleneck");
  if (!bottleneck) fieldErrors.bottleneck = "required";
  else if (bottleneck.length < 10) fieldErrors.bottleneck = "short";
  else if (bottleneck.length > 1000) fieldErrors.bottleneck = "long";

  const spend = raw("spend");
  if (spend && spend.length > 40) fieldErrors.spend = "long";

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", fieldErrors, values };
  }

  const locale = formData.get("locale") === "ar" ? "ar" : "en";

  const record: DiagnosticRecord = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    locale,
    name,
    company,
    email,
    whatsapp,
    market,
    pillar: pillar || null,
    bottleneck,
    spend: spend || null,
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
