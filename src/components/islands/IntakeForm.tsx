"use client";

import { useActionState, useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import {
  initialDiagState,
  type DiagErrorCode,
  type DiagFormState,
  type ServiceId,
  type StartPath,
} from "@/lib/diagnostic";
import { submitBrief } from "@/app/[locale]/diagnostic/actions";
import { Check, ArrowRight, X } from "lucide-react";
import { CheckGlyph, WhatsAppGlyph } from "@/components/wz/Glyphs";
import { BidiText } from "@/components/wz/BidiText";
import { MarketSelect } from "@/components/islands/MarketSelect";

type Props = {
  locale: Locale;
  t: Messages["intake"];
  waLabel: string;
  wa: string;
};

/** Track links in Section 03 pre-select the deliverables behind that track. */
const TRACK_SERVICES: Record<string, ServiceId[]> = {
  "track-01": ["brand", "website", "content", "paid"],
  "track-02": ["automation", "process", "custom"],
  "track-03": ["analytics"],
};

export function IntakeForm({ locale, t, waLabel, wa }: Props) {
  const [state, action, pending] = useActionState<DiagFormState, FormData>(
    submitBrief,
    initialDiagState,
  );
  const [start, setStart] = useState<StartPath>(
    state.values?.start === "direct" ? "direct" : "audit",
  );
  const [services, setServices] = useState<ServiceId[]>(state.services ?? []);
  const [pulse, setPulse] = useState<string[]>([]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;

      const preset = target?.closest?.("[data-intake-preset]")?.getAttribute("data-intake-preset");
      if (preset === "audit" || preset === "direct") {
        setStart(preset);
        return;
      }

      const track = target?.closest?.("[data-intake-track]")?.getAttribute("data-intake-track");
      if (track && TRACK_SERVICES[track]) {
        setStart("direct");
        setServices(TRACK_SERVICES[track]);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const onPulse = (event: Event) => {
      const detail = (event as CustomEvent<{ labels?: string[] }>).detail;
      setPulse(detail?.labels ?? []);
      setStart("audit");
    };
    document.addEventListener("wz:leakpulse", onPulse);
    return () => document.removeEventListener("wz:leakpulse", onPulse);
  }, []);

  const message = (code: DiagErrorCode) => {
    switch (code) {
      case "phone":
        return t.errors.phone;
      case "short":
        return t.errors.short;
      case "long":
        return t.errors.long;
      case "services":
        return t.errors.services;
      default:
        return t.errors.required;
    }
  };

  const error = (field: "name" | "company" | "whatsapp" | "market") =>
    state.fieldErrors?.[field];

  if (state.status === "ok") {
    return (
      <div className="border border-line bg-paper-2 p-6 sm:p-8" role="status">
        <span className="grid h-12 w-12 place-items-center border border-obsidian text-obsidian">
          <CheckGlyph className="h-5 w-5" />
        </span>
        <h3 className="font-display mt-6 text-2xl font-medium tracking-[-0.02em] text-obsidian">
          {t.success.title}
        </h3>
        <p className="wz-body mt-3 max-w-[46ch]">{t.success.body}</p>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="wz-btn wz-btn--outline mt-6">
          <WhatsAppGlyph className="h-4 w-4" />
          {waLabel}
        </a>
      </div>
    );
  }

  return (
    <form action={action}>
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="pulse" value={pulse.join(" | ")} />
      <div className="hidden" aria-hidden="true">
        <label htmlFor="brief-website">Website</label>
        <input id="brief-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === "error" && state.formError ? (
        <p
          className="mb-5 flex items-start gap-2 border border-obsidian bg-paper-2 px-3 py-2.5 text-[12px] leading-relaxed text-obsidian"
          role="alert"
        >
          <span aria-hidden="true" className="wz-num mt-px">
            !
          </span>
          {state.formError === "rate" ? t.errors.rate : t.errors.server}
        </p>
      ) : null}

      {pulse.length > 0 ? (
        <div className="mb-5 border border-line bg-paper-2 p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="wz-label">{t.pulseLabel}</p>
            <button
              type="button"
              onClick={() => setPulse([])}
              className="inline-flex min-h-8 items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3 transition-colors duration-150 hover:text-obsidian"
            >
              <X className="h-3 w-3" aria-hidden="true" />
              {t.pulseRemove}
            </button>
          </div>
          <ul className="mt-3 flex flex-wrap gap-2">
            {pulse.map((label) => (
              <li key={label} className="wz-chip">
                <span aria-hidden="true" className="h-1 w-1 bg-obsidian" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="brief-name" className="wz-label">
            {t.fields.name}
          </label>
          <input
            id="brief-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            defaultValue={state.values?.name ?? ""}
            aria-invalid={error("name") ? true : undefined}
            aria-describedby={error("name") ? "brief-name-error" : undefined}
            className="wz-field"
          />
          {error("name") ? (
            <p id="brief-name-error" className="wz-num text-2xs text-obsidian">
              ! {message(error("name")!)}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="brief-company" className="wz-label">
            {t.fields.company}
          </label>
          <input
            id="brief-company"
            name="company"
            type="text"
            required
            autoComplete="organization"
            defaultValue={state.values?.company ?? ""}
            aria-invalid={error("company") ? true : undefined}
            aria-describedby={error("company") ? "brief-company-error" : undefined}
            className="wz-field"
          />
          {error("company") ? (
            <p id="brief-company-error" className="wz-num text-2xs text-obsidian">
              ! {message(error("company")!)}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="brief-market" className="wz-label">
            {t.fields.market}
          </label>
          <MarketSelect
            id="brief-market"
            name="market"
            options={t.fields.marketOptions}
            placeholder={t.fields.marketPlaceholder}
            defaultValue={state.values?.market ?? ""}
            invalid={Boolean(error("market"))}
            describedBy={error("market") ? "brief-market-error" : undefined}
          />
          {error("market") ? (
            <p id="brief-market-error" className="wz-num text-2xs text-obsidian">
              ! {message(error("market")!)}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="brief-whatsapp" className="wz-label">
            {t.fields.whatsapp}
          </label>
          <input
            id="brief-whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            dir="ltr"
            required
            autoComplete="tel"
            placeholder="+20 100 000 0000"
            defaultValue={state.values?.whatsapp ?? ""}
            aria-invalid={error("whatsapp") ? true : undefined}
            aria-describedby={error("whatsapp") ? "brief-whatsapp-error" : undefined}
            className="wz-field"
          />
          {error("whatsapp") ? (
            <p id="brief-whatsapp-error" className="wz-num text-2xs text-obsidian">
              ! {message(error("whatsapp")!)}
            </p>
          ) : null}
        </div>
      </div>

      <fieldset className="mt-8 border-t border-line pt-6">
        <legend className="wz-label">{t.fields.start}</legend>
        <input type="hidden" name="start" value={start} />
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {t.startOptions.map((option) => {
            const checked = start === option.value;
            return (
              <button
                key={option.value}
                type="button"
                value={option.value}
                aria-pressed={checked}
                onClick={() => setStart(option.value as StartPath)}
                className={`flex min-h-[88px] cursor-pointer flex-col gap-1 border p-4 text-start transition-colors duration-200 ${
                  checked
                    ? "border-obsidian bg-obsidian text-white"
                    : "border-line bg-paper text-obsidian hover:border-obsidian"
                }`}
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="text-[13px] font-medium leading-snug">{option.label}</span>
                  <span
                    className={`wz-num shrink-0 text-[9px] uppercase tracking-[0.1em] ${
                      checked ? "text-zinc-300" : "text-ink-2"
                    }`}
                  >
                    {option.tag}
                  </span>
                </span>
                <span
                  className={`text-[11.5px] leading-relaxed ${checked ? "text-zinc-300" : "text-ink-2"}`}
                >
                  {option.hint}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {start === "direct" ? (
        <fieldset className="mt-6 border-t border-line pt-6">
          <legend className="wz-label">{t.fields.services}</legend>
          <p className="mt-1 text-[11.5px] leading-relaxed text-ink-3">{t.servicesHint}</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {t.serviceOptions.map((service) => (
              <label
                key={service.id}
                className="flex min-h-[48px] cursor-pointer items-center gap-3 border border-line px-3 py-2.5 transition-colors duration-150 hover:border-obsidian has-[:checked]:border-obsidian has-[:checked]:bg-wash has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-obsidian"
              >
                <input
                  type="checkbox"
                  name="services"
                  value={service.id}
                  checked={services.includes(service.id as ServiceId)}
                  onChange={(event) => {
                    const id = service.id as ServiceId;
                    setServices((current) =>
                      event.target.checked
                        ? [...new Set([...current, id])]
                        : current.filter((item) => item !== id),
                    );
                  }}
                  className="peer sr-only"
                />
                <span className="grid h-4 w-4 shrink-0 place-items-center border border-zinc-300 transition-colors duration-150 peer-checked:border-obsidian peer-checked:bg-obsidian">
                  <Check
                    className="h-3 w-3 text-white opacity-0 transition-opacity duration-150 peer-checked:opacity-100"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                </span>
                <span className="text-[12.5px] leading-snug text-ink-2 peer-checked:text-obsidian">
                  <BidiText text={service.label} />
                </span>
              </label>
            ))}
          </div>
          {state.fieldErrors?.services ? (
            <p className="wz-num mt-3 text-2xs text-obsidian" role="alert">
              ! {message(state.fieldErrors.services)}
            </p>
          ) : null}
        </fieldset>
      ) : null}

      <div className="mt-8 border-t border-line pt-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button type="submit" className="wz-btn wz-btn--primary w-full sm:w-auto" disabled={pending}>
            {pending ? t.sending : t.submit}
            <ArrowRight className="wz-arrow h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className="mt-4 text-[11.5px] leading-relaxed text-ink-3">{t.privacy}</p>
    </form>
  );
}
