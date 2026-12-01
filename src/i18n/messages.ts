import en from "../../messages/en.json";
import ar from "../../messages/ar.json";
import { type Locale } from "./config";

export type Messages = typeof en;

const table: Record<Locale, Messages> = { en, ar };

export function getMessages(locale: Locale): Messages {
  return table[locale];
}

export function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
}
