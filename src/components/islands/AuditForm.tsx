"use client";

import { type FormEvent, type MouseEvent, useMemo, useRef, useState } from "react";
import { dirFor, type Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { site, waHref } from "@/lib/site";

type AuditCopy = Messages["audit"];
type Field = "url" | "name" | "wa" | "email";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeUrl(raw: string): string {
  const value = raw.trim();
  if (!value) return "";
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(value)) return value;
  return `https://${value}`;
}

function hostOf(url: string): string {
  const match = url.match(/^[a-z][a-z0-9+.-]*:\/\/([^/?#\s]+)/i);
  return match ? match[1].toLowerCase() : "";
}

function isDomainUrl(url: string): boolean {
  const host = hostOf(url);
  return host.includes(".") && !host.startsWith(".") && !host.endsWith(".");
}

const inputClass =
  "w-full px-3.5 py-2.5 rounded-md border border-zinc-300 bg-white text-sm text-[#09090B] placeholder:text-zinc-400 focus:border-[#09090B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09090B]";

const labelClass = "block text-xs font-semibold text-zinc-700 mb-1.5";

export function AuditForm({ locale, t }: { locale: Locale; t: AuditCopy }) {
  const dir = dirFor(locale);
  const [website, setWebsite] = useState("");
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});

  const urlRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const waRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const url = normalizeUrl(website);

  const lines = useMemo(() => {
    const empty = t.msg.empty;
    return [
      { label: "", value: t.msg.title },
      { label: t.msg.site, value: url || empty },
      { label: t.msg.name, value: name.trim() || empty },
      { label: t.msg.whatsapp, value: whatsapp.trim() || empty },
      { label: t.msg.email, value: email.trim() || empty },
      { label: t.msg.first, value: note.trim() || empty },
    ];
  }, [t, url, name, whatsapp, email, note]);

  const message = lines
    .map((line) => (line.label ? `${line.label}: ${line.value}` : line.value))
    .join("\n");

  const subject = t.msg.subject.replace("{site}", hostOf(url) || t.form.urlPlaceholder);
  const waLink = waHref(message);
  const mailLink = `mailto:${site.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(message)}`;

  const validate = (): boolean => {
    const next: Partial<Record<Field, string>> = {};
    if (!isDomainUrl(url)) next.url = t.form.urlError;
    if (!name.trim()) next.name = t.form.nameError;
    if (!whatsapp.trim()) next.wa = t.form.waError;
    if (email.trim() && !EMAIL_RE.test(email.trim())) next.email = t.form.emailError;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const focusFirstError = () => {
    if (!isDomainUrl(url)) urlRef.current?.focus();
    else if (!name.trim()) nameRef.current?.focus();
    else if (!whatsapp.trim()) waRef.current?.focus();
    else if (email.trim() && !EMAIL_RE.test(email.trim())) emailRef.current?.focus();
  };

  const guard = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!validate()) {
      event.preventDefault();
      focusFirstError();
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) {
      focusFirstError();
      return;
    }
    window.open(waLink, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      id="audit-form"
      noValidate
      onSubmit={handleSubmit}
      className="rounded-card border border-zinc-200 bg-white p-5 sm:p-7 shadow-soft"
    >
      <p className="font-mono text-2xs uppercase tracking-[0.16em] text-zinc-500">
        {t.form.kicker}
      </p>

      <div className="mt-4 space-y-4">
        <div>
          <label htmlFor="audit-url" className={labelClass}>
            {t.form.urlLabel}
          </label>
          <input
            ref={urlRef}
            id="audit-url"
            name="url"
            type="text"
            inputMode="url"
            dir="ltr"
            autoComplete="url"
            placeholder={t.form.urlPlaceholder}
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            aria-invalid={Boolean(errors.url)}
            aria-describedby={errors.url ? "audit-url-error" : undefined}
            className={`${inputClass} wz-ltr-mono`}
          />
          {errors.url && (
            <p id="audit-url-error" role="alert" className="mt-1.5 text-2xs font-semibold text-[#09090B]">
              {errors.url}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="audit-name" className={labelClass}>
              {t.form.nameLabel}
            </label>
            <input
              ref={nameRef}
              id="audit-name"
              name="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "audit-name-error" : undefined}
              className={inputClass}
            />
            {errors.name && (
              <p id="audit-name-error" role="alert" className="mt-1.5 text-2xs font-semibold text-[#09090B]">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="audit-wa" className={labelClass}>
              {t.form.waLabel}
            </label>
            <input
              ref={waRef}
              id="audit-wa"
              name="whatsapp"
              type="tel"
              dir="ltr"
              autoComplete="tel"
              placeholder={t.form.waPlaceholder}
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              aria-invalid={Boolean(errors.wa)}
              aria-describedby={errors.wa ? "audit-wa-error" : undefined}
              className={`${inputClass} wz-ltr-mono`}
            />
            {errors.wa && (
              <p id="audit-wa-error" role="alert" className="mt-1.5 text-2xs font-semibold text-[#09090B]">
                {errors.wa}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="audit-email" className={labelClass}>
              {t.form.emailLabel}{" "}
              <span className="font-normal text-zinc-500">({t.form.emailOptional})</span>
            </label>
            <input
              ref={emailRef}
              id="audit-email"
              name="email"
              type="email"
              dir="ltr"
              autoComplete="email"
              placeholder={t.form.emailPlaceholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "audit-email-error" : undefined}
              className={`${inputClass} wz-ltr-mono`}
            />
            {errors.email && (
              <p id="audit-email-error" role="alert" className="mt-1.5 text-2xs font-semibold text-[#09090B]">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="audit-note" className={labelClass}>
              {t.form.noteLabel}{" "}
              <span className="font-normal text-zinc-500">({t.form.noteOptional})</span>
            </label>
            <input
              id="audit-note"
              name="note"
              type="text"
              maxLength={160}
              placeholder={t.form.notePlaceholder}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </div>

      <div className="mt-6">
        <p className="font-mono text-2xs uppercase tracking-[0.16em] text-zinc-500">
          {t.form.previewLabel}
        </p>
        <div
          id="audit-preview"
          dir={dir}
          className="mt-2 max-h-40 overflow-auto rounded-md border border-zinc-200 bg-[#FAFAFA] px-3.5 py-3 font-mono text-2xs leading-relaxed text-zinc-700 [unicode-bidi:plaintext]"
        >
          {lines.map((line, index) => (
            <p key={index} className="whitespace-pre-wrap break-words">
              {line.label ? `${line.label}: ` : ""}
              <bdi dir="ltr" className="wz-ltr-mono">
                {line.value}
              </bdi>
            </p>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-col-reverse sm:flex-row sm:items-center gap-3">
        <a
          id="audit-send-mail"
          href={mailLink}
          onClick={guard}
          className="inline-flex items-center justify-center text-xs font-semibold text-zinc-600 underline underline-offset-4 decoration-zinc-300 hover:text-[#09090B] hover:decoration-[#09090B] transition-colors min-h-11 px-1"
        >
          {t.form.sendMail}
        </a>
        <a
          id="audit-send-wa"
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          onClick={guard}
          className="inline-flex flex-1 items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#09090B] text-white text-sm font-semibold hover:bg-zinc-800 transition-colors min-h-11"
        >
          {t.form.sendWa}
        </a>
      </div>

      <p className="mt-3 text-2xs leading-relaxed text-zinc-600">{t.form.disclosure}</p>
    </form>
  );
}
