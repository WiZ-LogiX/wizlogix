import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { site } from "./site";
import type { DiagnosticRecord } from "./diagnostic";
import {
  googleCalendarUrl,
  icsFor,
  marketName,
  nextBusinessSlot,
  slotLines,
  startName,
  type DiagnosticSlot,
} from "./calendar";
import { serviceLabels } from "./diagnostic";

export type DeliveryKind = "owner-email" | "crm-lead";

export type DeliveryStatus = "pending" | "sent" | "dead" | "blocked";

export type DeliveryJob = {
  id: string;
  kind: DeliveryKind;
  idempotencyKey: string;
  diagnosticId: string;
  record: DiagnosticRecord;
  slot: { start: string; end: string; timeZone: string };
  status: DeliveryStatus;
  attempts: number;
  nextAttemptAt: number;
  lastError: string | null;
  sentAt: string | null;
};

type Store = { version: 1; jobs: DeliveryJob[] };

type SendResult =
  | { kind: "ok" }
  | { kind: "retry"; error: string }
  | { kind: "dead"; error: string }
  | { kind: "blocked"; error: string };

const OUTBOX_DIR = path.join(process.cwd(), ".data", "delivery");
const OUTBOX_FILE = path.join(OUTBOX_DIR, "outbox.json");
const MAX_ATTEMPTS = 6;
const BASE_DELAY_MS = 500;
const REQUEST_TIMEOUT_MS = 5_000;
const INLINE_TRIES = 2;

type DeliveryConfig = {
  resendKey: string | null;
  resendBase: string;
  from: string;
  owner: string;
  crmUrl: string | null;
  timeZone: string;
  slotMinutes: number;
};

function readConfig(): DeliveryConfig {
  const minutes = Number(process.env.DIAGNOSTIC_SLOT_MINUTES);
  return {
    resendKey: process.env.RESEND_API_KEY || null,
    resendBase: (process.env.RESEND_BASE_URL || "https://api.resend.com").replace(
      /\/+$/,
      "",
    ),
    from: process.env.RESEND_FROM || `WIZNUX <${site.email}>`,
    owner: process.env.OWNER_EMAIL || site.email,
    crmUrl: process.env.CRM_WEBHOOK_URL || null,
    timeZone: process.env.DIAGNOSTIC_TIME_ZONE || "Africa/Cairo",
    slotMinutes: Number.isFinite(minutes) && minutes > 0 ? minutes : 30,
  };
}

function backoffMs(attempt: number): number {
  const base = BASE_DELAY_MS * 2 ** Math.max(0, attempt - 1);
  return Math.round(base + Math.random() * base * 0.25);
}

function toSlot(job: DeliveryJob): DiagnosticSlot {
  return {
    start: new Date(job.slot.start),
    end: new Date(job.slot.end),
    timeZone: job.slot.timeZone,
  };
}

async function loadStore(): Promise<Store> {
  try {
    const raw = await readFile(OUTBOX_FILE, "utf8");
    const parsed = JSON.parse(raw) as Store;
    if (!Array.isArray(parsed.jobs)) return { version: 1, jobs: [] };
    return parsed;
  } catch {
    return { version: 1, jobs: [] };
  }
}

async function saveStore(store: Store): Promise<void> {
  await mkdir(OUTBOX_DIR, { recursive: true });
  const tmp = `${OUTBOX_FILE}.${process.pid}.${Date.now()}.tmp`;
  await writeFile(tmp, `${JSON.stringify(store, null, 2)}\n`, "utf8");
  await rename(tmp, OUTBOX_FILE);
}

let chain: Promise<unknown> = Promise.resolve();

function serialize<T>(task: () => Promise<T>): Promise<T> {
  const run = chain.then(task, task);
  chain = run.catch(() => undefined);
  return run;
}

async function postJson(
  url: string,
  body: unknown,
  headers: Record<string, string>,
): Promise<SendResult> {
  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", ...headers },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      cache: "no-store",
    });
  } catch (error) {
    return {
      kind: "retry",
      error: error instanceof Error ? error.message : "network error",
    };
  }

  if (response.ok) return { kind: "ok" };

  const detail = await response.text().catch(() => "");
  const error = `HTTP ${response.status}${detail ? `: ${detail.slice(0, 200)}` : ""}`;
  const retryable = response.status === 408 || response.status === 429 || response.status >= 500;
  return { kind: retryable ? "retry" : "dead", error };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function emailContent(record: DiagnosticRecord, slot: DiagnosticSlot) {
  const deliverables =
    (record.services ?? []).length > 0
      ? (record.services ?? []).map((id) => serviceLabels[id] ?? id).join(" · ")
      : "None selected — audit first";
  const rows: { label: string; value: string }[] = [
    { label: "Name", value: record.name },
    { label: "Company", value: record.company },
    { label: "WhatsApp", value: record.whatsapp },
    { label: "Market", value: marketName(record.market) },
    { label: "Entry door", value: startName(record) },
    { label: "Requested deliverables", value: deliverables },
    { label: "Language", value: record.locale === "ar" ? "Arabic" : "English" },
  ];

  const calendar = googleCalendarUrl(record, slot);

  const text = [
    `New business brief — ${record.company}`,
    `Submitted ${record.createdAt}`,
    "",
    ...rows.map((row) => `${row.label}: ${row.value}`),
    "",
    `Proposed slot: ${slotLines(slot)}`,
    `Add to Google Calendar: ${calendar}`,
    "A calendar invite (.ics) is attached.",
    "",
    `Lead reference: ${record.id}`,
  ].join("\n");

  const html = `<!doctype html>
<html lang="en"><body style="margin:0;padding:24px;background:#f4f4f5;font-family:Helvetica,Arial,sans-serif;color:#09090b">
<div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #d4d4d8">
<div style="padding:20px 24px;border-bottom:1px solid #d4d4d8">
<p style="margin:0;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#52525b">New business brief</p>
<h1 style="margin:8px 0 0;font-size:22px;line-height:1.25">${escapeHtml(record.company)}</h1>
</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px">
${rows
  .map(
    (row) => `<tr>
<td style="padding:10px 24px;vertical-align:top;width:40%;border-bottom:1px solid #f4f4f5;color:#52525b">${escapeHtml(row.label)}</td>
<td style="padding:10px 24px;vertical-align:top;border-bottom:1px solid #f4f4f5">${escapeHtml(row.value).replace(/\n/g, "<br>")}</td>
</tr>`,
  )
  .join("\n")}
</table>
<div style="padding:20px 24px;border-top:1px solid #d4d4d8">
<p style="margin:0 0 4px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#52525b">Proposed slot</p>
<p style="margin:0 0 16px;font-size:15px">${escapeHtml(slotLines(slot))}</p>
<a href="${escapeHtml(calendar)}" style="display:inline-block;padding:10px 16px;background:#09090b;color:#ffffff;text-decoration:none;font-size:13px">Add to Google Calendar</a>
<p style="margin:16px 0 0;font-size:12px;color:#52525b">A calendar invite (.ics) is attached to this email.</p>
</div>
<div style="padding:12px 24px;background:#f4f4f5;font-size:11px;color:#52525b">
Lead reference ${escapeHtml(record.id)}
</div>
</div>
</body></html>`;

  return {
    subject: `New business brief — ${record.company}`,
    text,
    html,
  };
}

function crmPayload(job: DeliveryJob) {
  const { record } = job;
  const slot = toSlot(job);
  return {
    event: "brief.submitted",
    idempotencyKey: job.idempotencyKey,
    source: "wiznux.xyz",
    leadId: record.id,
    submittedAt: record.createdAt,
    locale: record.locale,
    contact: {
      name: record.name,
      company: record.company,
      whatsapp: record.whatsapp,
    },
    qualification: {
      market: record.market,
      marketLabel: marketName(record.market),
      entryDoor: record.start,
      entryDoorLabel: startName(record),
      services: record.services ?? [],
      serviceLabels: (record.services ?? []).map((id) => serviceLabels[id] ?? id),
    },
    calendar: {
      proposedStart: slot.start.toISOString(),
      proposedEnd: slot.end.toISOString(),
      timeZone: slot.timeZone,
      ics: icsFor(record, slot),
    },
  };
}

async function sendOwnerEmail(job: DeliveryJob, config: DeliveryConfig): Promise<SendResult> {
  if (!config.resendKey) {
    return { kind: "blocked", error: "RESEND_API_KEY is not set" };
  }
  if (!config.owner) {
    return { kind: "blocked", error: "OWNER_EMAIL is not set" };
  }

  const slot = toSlot(job);
  const content = emailContent(job.record, slot);
  const ics = Buffer.from(icsFor(job.record, slot), "utf8").toString("base64");

  return postJson(
    `${config.resendBase}/emails`,
    {
      from: config.from,
      to: [config.owner],
      subject: content.subject,
      text: content.text,
      html: content.html,
      attachments: [
        { filename: `brief-${job.record.id.slice(-8)}.ics`, content: ics },
      ],
    },
    {
      authorization: `Bearer ${config.resendKey}`,
      "idempotency-key": job.idempotencyKey,
    },
  );
}

async function sendCrmLead(job: DeliveryJob, config: DeliveryConfig): Promise<SendResult> {
  if (!config.crmUrl) {
    return { kind: "blocked", error: "CRM_WEBHOOK_URL is not set" };
  }
  return postJson(config.crmUrl, crmPayload(job), {
    "idempotency-key": job.idempotencyKey,
    "x-wiznux-event": "diagnostic.requested",
  });
}

function send(job: DeliveryJob, config: DeliveryConfig): Promise<SendResult> {
  return job.kind === "owner-email"
    ? sendOwnerEmail(job, config)
    : sendCrmLead(job, config);
}

function applyResult(job: DeliveryJob, result: SendResult): void {
  const now = Date.now();

  if (result.kind === "ok") {
    job.attempts += 1;
    job.status = "sent";
    job.lastError = null;
    job.sentAt = new Date(now).toISOString();
    job.nextAttemptAt = 0;
    return;
  }

  job.lastError = result.error;
  job.sentAt = null;

  if (result.kind === "blocked") {
    job.status = "blocked";
    job.nextAttemptAt = 0;
    return;
  }

  job.attempts += 1;

  if (result.kind === "dead" || job.attempts >= MAX_ATTEMPTS) {
    job.status = "dead";
    job.nextAttemptAt = 0;
    return;
  }

  job.status = "pending";
  job.nextAttemptAt = now + backoffMs(job.attempts);
}

function jobId(idempotencyKey: string): string {
  return idempotencyKey.replace(/[^a-z0-9-]+/gi, "-").toLowerCase();
}

type JobDefinition = {
  kind: DeliveryKind;
  idempotencyKey: string;
  slot: DeliveryJob["slot"];
};

function buildJobs(record: DiagnosticRecord, slot: DiagnosticSlot): JobDefinition[] {
  const stored = {
    start: slot.start.toISOString(),
    end: slot.end.toISOString(),
    timeZone: slot.timeZone,
  };
  return [
    {
      kind: "owner-email",
      idempotencyKey: `diagnostic:${record.id}:owner-email`,
      slot: stored,
    },
    {
      kind: "crm-lead",
      idempotencyKey: `diagnostic:${record.id}:crm-lead`,
      slot: stored,
    },
  ];
}

async function attemptOnce(key: string, config: DeliveryConfig): Promise<DeliveryStatus | null> {
  return serialize(async () => {
    const store = await loadStore();
    const job = store.jobs.find((item) => item.idempotencyKey === key);
    if (!job) return null;
    if (job.status === "sent" || job.status === "dead") return job.status;

    const result = await send(job, config);
    applyResult(job, result);
    await saveStore(store);
    return job.status;
  });
}

export type DeliveryReport = {
  queued: number;
  sent: number;
  pending: number;
  blocked: number;
  dead: number;
  errors: string[];
};

export async function queueDiagnosticDelivery(
  record: DiagnosticRecord,
): Promise<DeliveryReport> {
  const config = readConfig();
  const slot = nextBusinessSlot(
    new Date(record.createdAt),
    config.timeZone,
    config.slotMinutes,
  );
  const definitions = buildJobs(record, slot);

  const jobs = await serialize(async () => {
    const store = await loadStore();
    const created: DeliveryJob[] = [];

    for (const definition of definitions) {
      const existing = store.jobs.find(
        (job) => job.idempotencyKey === definition.idempotencyKey,
      );
      if (existing) {
        created.push(existing);
        continue;
      }
      const job: DeliveryJob = {
        id: jobId(definition.idempotencyKey),
        kind: definition.kind,
        idempotencyKey: definition.idempotencyKey,
        diagnosticId: record.id,
        record,
        slot: definition.slot,
        status: "pending",
        attempts: 0,
        nextAttemptAt: 0,
        lastError: null,
        sentAt: null,
      };
      store.jobs.push(job);
      created.push(job);
    }

    await saveStore(store);
    return created;
  });

  const report: DeliveryReport = {
    queued: jobs.length,
    sent: 0,
    pending: 0,
    blocked: 0,
    dead: 0,
    errors: [],
  };

  for (const job of jobs) {
    let status: DeliveryStatus | null = job.status;
    for (let attempt = 0; attempt < INLINE_TRIES; attempt += 1) {
      if (status === "sent" || status === "dead" || status === "blocked") break;
      const next = await attemptOnce(job.idempotencyKey, config);
      if (next === null) break;
      status = next;
      if (status !== "pending") break;
      const store = await loadStore();
      const current = store.jobs.find(
        (item) => item.idempotencyKey === job.idempotencyKey,
      );
      const wait = current ? Math.max(0, current.nextAttemptAt - Date.now()) : 0;
      if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
    }
  }

  const finalStore = await loadStore();
  for (const definition of definitions) {
    const current = finalStore.jobs.find(
      (item) => item.idempotencyKey === definition.idempotencyKey,
    );
    if (!current) continue;
    if (current.status === "sent") {
      report.sent += 1;
      continue;
    }
    if (current.status === "pending") report.pending += 1;
    if (current.status === "blocked") report.blocked += 1;
    if (current.status === "dead") report.dead += 1;
    report.errors.push(
      `${current.kind} (${current.status}): ${current.lastError ?? "no response"}`,
    );
  }

  return report;
}

export type ReplayReport = {
  attempted: number;
  sent: number;
  pending: number;
  blocked: number;
  dead: number;
};

export async function retryPendingDeliveries(max = 25): Promise<ReplayReport> {
  const config = readConfig();
  const now = Date.now();

  const due = await serialize(async () => {
    const store = await loadStore();
    return store.jobs
      .filter(
        (job) =>
          job.status === "blocked" ||
          (job.status === "pending" && job.nextAttemptAt <= now),
      )
      .slice(0, max)
      .map((job) => job.idempotencyKey);
  });

  const report: ReplayReport = {
    attempted: due.length,
    sent: 0,
    pending: 0,
    blocked: 0,
    dead: 0,
  };

  for (const key of due) {
    const status = await attemptOnce(key, config);
    if (status === "sent") report.sent += 1;
    else if (status === "pending") report.pending += 1;
    else if (status === "blocked") report.blocked += 1;
    else if (status === "dead") report.dead += 1;
  }

  return report;
}
