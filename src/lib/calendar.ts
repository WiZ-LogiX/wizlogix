import { site } from "./site";
import type { DiagnosticRecord } from "./diagnostic";
import { marketLabels, serviceLabels, type MarketCode } from "./diagnostic";

export type DiagnosticSlot = {
  start: Date;
  end: Date;
  timeZone: string;
};

const WEEKEND = new Set([5, 6]);

function localParts(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(date);
  const value = (type: string) => {
    const part = parts.find((item) => item.type === type);
    return part ? Number(part.value) : 0;
  };
  return {
    year: value("year"),
    month: value("month"),
    day: value("day"),
    hour: value("hour") % 24,
    minute: value("minute"),
  };
}

function zoneOffsetMs(date: Date, timeZone: string): number {
  const local = localParts(date, timeZone);
  const asUtc = Date.UTC(
    local.year,
    local.month - 1,
    local.day,
    local.hour,
    local.minute,
  );
  return asUtc - Math.floor(date.getTime() / 60_000) * 60_000;
}

function zonedToUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  timeZone: string,
): Date {
  const wallClock = Date.UTC(year, month - 1, day, hour, 0);
  let stamp = wallClock - zoneOffsetMs(new Date(wallClock), timeZone);
  stamp = wallClock - zoneOffsetMs(new Date(stamp), timeZone);
  return new Date(stamp);
}

export function nextBusinessSlot(
  now: Date,
  timeZone: string,
  minutes: number,
  hourOfDay = 10,
): DiagnosticSlot {
  const today = localParts(now, timeZone);
  const base = Date.UTC(today.year, today.month - 1, today.day);

  for (let offset = 1; offset <= 14; offset += 1) {
    const day = new Date(base + offset * 86_400_000);
    if (WEEKEND.has(day.getUTCDay())) continue;
    const start = zonedToUtc(
      day.getUTCFullYear(),
      day.getUTCMonth() + 1,
      day.getUTCDate(),
      hourOfDay,
      timeZone,
    );
    return {
      start,
      end: new Date(start.getTime() + minutes * 60_000),
      timeZone,
    };
  }

  const fallback = new Date(now.getTime() + 86_400_000);
  return {
    start: fallback,
    end: new Date(fallback.getTime() + minutes * 60_000),
    timeZone,
  };
}

export function utcStamp(date: Date): string {
  return `${date.toISOString().replace(/[-:]/g, "").split(".")[0]}Z`;
}

function escapeText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

function fold(line: string): string {
  if (line.length <= 73) return line;
  const chunks = [line.slice(0, 73)];
  let rest = line.slice(73);
  while (rest.length > 0) {
    chunks.push(` ${rest.slice(0, 72)}`);
    rest = rest.slice(72);
  }
  return chunks.join("\r\n");
}

export function marketName(code: string): string {
  return marketLabels[code as MarketCode] ?? "Not stated";
}

export function startName(record: DiagnosticRecord): string {
  return record.start === "direct" ? "Direct service brief" : "4-Pillar Business Audit";
}

function serviceList(record: DiagnosticRecord): string {
  const services = record.services ?? [];
  if (services.length === 0) return "None selected — diagnose first";
  return services.map((id) => serviceLabels[id] ?? id).join(" · ");
}

export function briefTitle(record: DiagnosticRecord): string {
  return `${startName(record)} — ${record.company}`;
}

function organizer(): string {
  return process.env.OWNER_EMAIL || site.email;
}

export function slotLines(slot: DiagnosticSlot): string {
  const format = new Intl.DateTimeFormat("en-GB", {
    timeZone: slot.timeZone,
    weekday: "short",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return `${format.format(slot.start)}–${new Intl.DateTimeFormat("en-GB", {
    timeZone: slot.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(slot.end)} (${slot.timeZone})`;
}

export function icsFor(record: DiagnosticRecord, slot: DiagnosticSlot): string {
  const description = [
    briefTitle(record),
    `Contact: ${record.name}`,
    `WhatsApp: ${record.whatsapp}`,
    `Market: ${marketName(record.market)}`,
    `Entry door: ${startName(record)}`,
    `Requested deliverables: ${serviceList(record)}`,
    "",
    `Lead reference: ${record.id}`,
  ].join("\n");

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//WIZNUX//Business Solutions//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:brief-${record.id}@wiznux.xyz`,
    `DTSTAMP:${utcStamp(new Date())}`,
    `DTSTART:${utcStamp(slot.start)}`,
    `DTEND:${utcStamp(slot.end)}`,
    `SUMMARY:${escapeText(briefTitle(record))}`,
    `DESCRIPTION:${escapeText(description)}`,
    `LOCATION:${escapeText("Google Meet / call")}`,
    `ORGANIZER;CN=WIZNUX:mailto:${organizer()}`,
    "STATUS:CONFIRMED",
    "SEQUENCE:0",
    "TRANSP:OPAQUE",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return `${lines.map(fold).join("\r\n")}\r\n`;
}

export function googleCalendarUrl(
  record: DiagnosticRecord,
  slot: DiagnosticSlot,
): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: briefTitle(record),
    dates: `${utcStamp(slot.start)}/${utcStamp(slot.end)}`,
    details: [
      `Contact: ${record.name}`,
      `WhatsApp: ${record.whatsapp}`,
      `Market: ${marketName(record.market)}`,
      `Entry door: ${startName(record)}`,
      `Requested deliverables: ${serviceList(record)}`,
      `Lead reference: ${record.id}`,
    ].join("\n"),
    ctz: slot.timeZone,
    location: "Google Meet / call",
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
