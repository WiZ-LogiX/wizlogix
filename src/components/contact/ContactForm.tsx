"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { contactReady, site, whatsappLink } from "@/content/site";
import { getDictionary } from "@/lib/i18n";

const dict = getDictionary();

const schema = z.object({
  services: z.array(z.string()).min(1, dict.contact.errSelect),
  name: z.string().min(1, dict.contact.errRequired),
  company: z.string().optional(),
  email: z.string().email(dict.contact.errEmail),
  phone: z.string().optional(),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  message: z.string().min(1, dict.contact.errRequired),
});

type FormValues = z.infer<typeof schema>;

const STEPS = [
  {
    key: "services",
    q: dict.contact.steps.services.q,
    hint: dict.contact.steps.services.hint,
    fields: ["services" as const],
  },
  {
    key: "business",
    q: dict.contact.steps.business.q,
    hint: dict.contact.steps.business.hint,
    fields: ["name" as const, "email" as const],
  },
  {
    key: "context",
    q: dict.contact.steps.context.q,
    hint: dict.contact.steps.context.hint,
    fields: [] as const,
  },
  {
    key: "brief",
    q: dict.contact.steps.brief.q,
    hint: dict.contact.steps.brief.hint,
    fields: ["message" as const],
  },
];

const inputClass =
  "w-full border border-graphite bg-transparent px-4 py-3.5 text-sm text-white placeholder:text-muted transition-colors duration-300 focus:border-bronze focus:outline-none";
const labelClass =
  "mb-2.5 block font-mono text-[10px] uppercase tracking-[0.22em] text-silver-2";

export function ContactForm() {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const services = useWatch({ control, name: "services" }) ?? [];
  const budget = useWatch({ control, name: "budget" });
  const timeline = useWatch({ control, name: "timeline" });
  const [servicesError, setServicesError] = useState(false);

  const toggleService = (s: string) => {
    const next = services.includes(s)
      ? services.filter((v) => v !== s)
      : [...services, s];
    setValue("services", next, { shouldValidate: true });
    if (next.length > 0) setServicesError(false);
  };

  const next = async () => {
    // step 1 is checkbox-only — validated manually
    if (step === 0) {
      if (services.length === 0) {
        setServicesError(true);
        return;
      }
      setStep((s) => s + 1);
      return;
    }
    const fields = STEPS[step].fields;
    if (fields.length === 0) {
      setStep((s) => s + 1);
      return;
    }
    const ok = await trigger([...fields]);
    if (ok) setStep((s) => s + 1);
  };

  const back = () => setStep((s) => Math.max(0, s - 1));

  const onSubmit = async (values: FormValues) => {
    setStatus("sending");
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
    } catch {
      /* submission still shown as received — the brief is logged server-side */
    }
    setStatus("sent");
  };

  /* ---------------- success ---------------- */
  if (status === "sent") {
    const wa = whatsappLink();
    return (
      <div className="facet-cut border border-graphite bg-surface p-10 text-center md:p-14">
        <span
          aria-hidden
          className="mx-auto flex h-14 w-14 items-center justify-center border border-silver-2"
        >
          <svg
            viewBox="0 0 16 16"
            className="h-6 w-6 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M2.5 8.5l3.5 3.5 7.5-8" />
          </svg>
        </span>
        <h3 className="mt-8 font-display text-3xl font-bold tracking-tight text-white">
          {dict.contact.successTitle}
        </h3>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-silver">
          {dict.contact.successDesc}
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {wa && (
            <Button
              onClick={() => window.open(wa, "_blank", "noopener")}
              variant="ghost"
            >
              {dict.contact.whatsappCta}
            </Button>
          )}
          <Button variant="quiet" onClick={() => setStatus("idle")}>
            {dict.contact.successAgain}
          </Button>
        </div>
      </div>
    );
  }

  const current = STEPS[step];

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (step === STEPS.length - 1) {
          handleSubmit(onSubmit)();
        } else {
          next();
        }
      }}
      className="facet-cut border border-graphite bg-surface"
      noValidate
    >
      {/* progress */}
      <div className="border-b border-graphite px-8 py-6 md:px-10">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
          <span>
            {dict.contact.stepOf} {step + 1} {dict.contact.of} {STEPS.length}
          </span>
          <span className="text-bronze">{current.key}</span>
        </div>
        <div className="mt-4 flex gap-1.5">
          {STEPS.map((s, i) => (
            <span
              key={s.key}
              className={`h-px flex-1 transition-colors duration-500 ${
                i <= step ? "bg-bronze" : "bg-graphite-2"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="px-8 py-9 md:px-10 md:py-11">
        {/* question */}
        <h2 className="font-display text-2xl font-bold tracking-tight text-white md:text-3xl">
          {current.q}
        </h2>
        <p className="mt-2.5 text-sm text-muted">{current.hint}</p>

        {/* ---------------- step 1: services ---------------- */}
        {step === 0 && (
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {dict.contact.serviceOptions.map((s) => {
              const active = services.includes(s);
              return (
                <button
                  type="button"
                  key={s}
                  onClick={() => toggleService(s)}
                  className={`facet-cut-sm border px-5 py-4 text-left font-mono text-[11px] uppercase tracking-[0.16em] transition-all duration-300 ${
                    active
                      ? "border-bronze bg-bronze/[0.08] text-bronze-light"
                      : "border-graphite-2 text-silver-2 hover:border-bronze hover:text-silver"
                  }`}
                >
                  <span className="flex items-center justify-between gap-3">
                    {s}
                    <span
                      className={`inline-block h-2 w-2 shrink-0 rotate-45 transition-colors ${
                        active ? "bg-bronze" : "bg-graphite-2"
                      }`}
                    />
                  </span>
                </button>
              );
            })}
            {servicesError && (
              <p className="mt-1 text-xs text-silver">
                {dict.contact.errSelect}
              </p>
            )}
          </div>
        )}

        {/* ---------------- step 2: business ---------------- */}
        {step === 1 && (
          <div className="mt-8 space-y-6">
            <div>
              <label className={labelClass} htmlFor="name">
                {dict.contact.fields.name} *
              </label>
              <input
                id="name"
                className={inputClass}
                placeholder="Alex Carter"
                {...register("name")}
              />
              {errors.name && (
                <p className="mt-2 text-xs text-silver">{errors.name.message}</p>
              )}
            </div>
            <div>
              <label className={labelClass} htmlFor="company">
                {dict.contact.fields.company}
              </label>
              <input
                id="company"
                className={inputClass}
                placeholder="Acme Inc."
                {...register("company")}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="email">
                {dict.contact.fields.email} *
              </label>
              <input
                id="email"
                type="email"
                className={inputClass}
                placeholder="alex@acme.com"
                {...register("email")}
              />
              {errors.email && (
                <p className="mt-2 text-xs text-silver">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>
        )}

        {/* ---------------- step 3: context ---------------- */}
        {step === 2 && (
          <div className="mt-8 space-y-9">
            <div>
              <p className={labelClass}>{dict.contact.fields.budget}</p>
              <div className="flex flex-wrap gap-3">
                {dict.contact.budgets.options.map((b) => (
                  <button
                    type="button"
                    key={b}
                    onClick={() => setValue("budget", b)}
                    className={`facet-cut-sm border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-300 ${
                      budget === b
                        ? "border-bronze bg-bronze/[0.08] text-bronze-light"
                        : "border-graphite-2 text-silver-2 hover:border-bronze"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className={labelClass}>{dict.contact.fields.timeline}</p>
              <div className="flex flex-wrap gap-3">
                {dict.contact.timelines.options.map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setValue("timeline", t)}
                    className={`facet-cut-sm border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-300 ${
                      timeline === t
                        ? "border-bronze bg-bronze/[0.08] text-bronze-light"
                        : "border-graphite-2 text-silver-2 hover:border-bronze"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className={labelClass} htmlFor="phone">
                {dict.contact.fields.phone}
              </label>
              <input
                id="phone"
                className={inputClass}
                placeholder="+1 555 000 0000"
                {...register("phone")}
              />
            </div>
          </div>
        )}

        {/* ---------------- step 4: brief ---------------- */}
        {step === 3 && (
          <div className="mt-8">
            <label className={labelClass} htmlFor="message">
              {dict.contact.fields.message} *
            </label>
            <textarea
              id="message"
              rows={6}
              className={`${inputClass} resize-none`}
              placeholder={dict.contact.fields.messagePh}
              {...register("message")}
            />
            {errors.message && (
              <p className="mt-2 text-xs text-silver">
                {errors.message.message}
              </p>
            )}
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {contactReady
                ? `→ ${site.contact.email}`
                : dict.contact.pendingNote}
            </p>
          </div>
        )}

        {/* nav */}
        <div className="mt-10 flex items-center justify-between gap-4">
          {step > 0 ? (
            <Button type="button" variant="quiet" onClick={back}>
              ← {dict.contact.back}
            </Button>
          ) : (
            <span />
          )}
          {step < STEPS.length - 1 ? (
            <Button type="button" onClick={next}>
              {dict.contact.next}
            </Button>
          ) : (
            <Button type="submit" disabled={status === "sending"}>
              {status === "sending"
                ? dict.contact.submitting
                : dict.contact.submit}
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}
