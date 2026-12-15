"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import {
  initialDiagState,
  type DiagErrorCode,
  type DiagFormState,
  type DiagnosticField,
} from "@/lib/diagnostic";
import { submitDiagnostic } from "@/app/[locale]/diagnostic/actions";
import { CheckGlyph, WhatsAppGlyph } from "@/components/wz/Glyphs";

type Props = {
  locale: Locale;
  t: Messages["diag"];
  pillars: { id: string; label: string }[];
  wa: string;
};

export function DiagnosticForm({ locale, t, pillars, wa }: Props) {
  const [state, action, pending] = useActionState<DiagFormState, FormData>(
    submitDiagnostic,
    initialDiagState,
  );

  const message = (code: DiagErrorCode) => {
    switch (code) {
      case "email":
        return t.errorEmail;
      case "phone":
        return t.errorPhone;
      case "short":
        return t.errorShort;
      case "long":
        return t.errorLong;
      default:
        return t.errorRequired;
    }
  };

  if (state.status === "ok") {
    return (
      <div
        className="wz-card p-6 sm:p-8"
        role="status"
        aria-live="polite"
      >
        <span className="grid h-12 w-12 place-items-center rounded-full border border-line text-ink">
          <CheckGlyph className="h-5 w-5" />
        </span>
        <h2 className="wz-h3 mt-6 text-2xl">{t.successTitle}</h2>
        <p className="wz-body mt-3 max-w-[46ch]">{t.successBody}</p>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="wz-btn wz-btn--outline mt-6"
        >
          <WhatsAppGlyph />
          {t.successWa}
        </a>
        <div>
          <Link
            href={`/${locale}`}
            className="mt-6 inline-block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-3 underline decoration-line underline-offset-4 hover:text-ink"
          >
            {t.back}
          </Link>
        </div>
      </div>
    );
  }

  const err = (field: DiagnosticField) => state.fieldErrors?.[field];

  const fieldProps = (field: DiagnosticField, extra?: string) => ({
    id: field,
    name: field,
    "aria-invalid": err(field) ? true : undefined,
    "aria-describedby": err(field) ? `${field}-error` : undefined,
    className: `wz-field ${extra ?? ""}`,
  });

  const errorLine = (field: DiagnosticField) => {
    const code = err(field);
    if (!code) return null;
    return (
      <p id={`${field}-error`} className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink">
        {message(code)}
      </p>
    );
  };

  return (
    <form action={action} noValidate className="wz-card p-5 sm:p-7">
      {state.status === "error" && state.formError ? (
        <div
          role="alert"
          className="mb-6 border border-line bg-wash-soft p-4 text-[13px] leading-relaxed text-ink-2"
        >
          <p className="font-medium text-ink">{t.failTitle}</p>
          <p className="mt-1">
            {state.formError === "rate" ? t.errorSummary : t.failBody}
          </p>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="wz-label mb-2 block">
            {t.name}
          </label>
          <input
            {...fieldProps("name")}
            defaultValue={state.values?.name ?? ""}
            autoComplete="name"
            maxLength={80}
            required
          />
          {errorLine("name")}
        </div>

        <div>
          <label htmlFor="company" className="wz-label mb-2 block">
            {t.company}
          </label>
          <input
            {...fieldProps("company")}
            defaultValue={state.values?.company ?? ""}
            autoComplete="organization"
            maxLength={120}
            required
          />
          {errorLine("company")}
        </div>

        <div>
          <label htmlFor="email" className="wz-label mb-2 block">
            {t.email}
          </label>
          <input
            {...fieldProps("email")}
            type="email"
            dir="ltr"
            defaultValue={state.values?.email ?? ""}
            autoComplete="email"
            inputMode="email"
            required
          />
          {errorLine("email")}
        </div>

        <div>
          <label htmlFor="whatsapp" className="wz-label mb-2 block">
            {t.whatsapp}
          </label>
          <input
            {...fieldProps("whatsapp")}
            type="tel"
            dir="ltr"
            defaultValue={state.values?.whatsapp ?? ""}
            autoComplete="tel"
            placeholder="+20 1X XXX XXXX"
            required
          />
          {errorLine("whatsapp")}
        </div>

        <div>
          <label htmlFor="market" className="wz-label mb-2 block">
            {t.market}
          </label>
          <select {...fieldProps("market")} defaultValue={state.values?.market ?? "eg"} required>
            {Object.entries(t.markets).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          {errorLine("market")}
        </div>

        <div>
          <label htmlFor="pillar" className="wz-label mb-2 block">
            {t.pillar}
          </label>
          <select {...fieldProps("pillar")} defaultValue={state.values?.pillar ?? ""}>
            <option value="">{t.pillarAny}</option>
            {pillars.map((pillar) => (
              <option key={pillar.id} value={pillar.id}>
                {pillar.label}
              </option>
            ))}
          </select>
          {errorLine("pillar")}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="bottleneck" className="wz-label mb-2 block">
            {t.bottleneck}
          </label>
          <textarea
            {...fieldProps("bottleneck", "min-h-[120px] py-3")}
            defaultValue={state.values?.bottleneck ?? ""}
            placeholder={t.bottleneckHint}
            maxLength={1000}
            required
          />
          {errorLine("bottleneck")}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="spend" className="wz-label mb-2 block">
            {t.spend}
          </label>
          <input
            {...fieldProps("spend")}
            dir="ltr"
            defaultValue={state.values?.spend ?? ""}
            inputMode="numeric"
            maxLength={40}
          />
          {errorLine("spend")}
        </div>
      </div>

      <div
        className="pointer-events-none absolute -z-10 h-0 w-0 overflow-hidden opacity-0"
        aria-hidden="true"
      >
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <input type="hidden" name="locale" value={locale} />

      <div className="mt-7 flex flex-col gap-4 border-t border-hairline pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[36ch] text-[11px] leading-relaxed text-ink-3">{t.privacy}</p>
        <button type="submit" disabled={pending} suppressHydrationWarning className="wz-btn wz-btn--primary">
          {pending ? t.sending : t.submit}
        </button>
      </div>

      <p aria-live="polite" className="sr-only">
        {pending ? t.sending : ""}
      </p>
    </form>
  );
}
