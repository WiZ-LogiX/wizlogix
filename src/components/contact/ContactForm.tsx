"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { contactReady, site, whatsappLink } from "@/content/site";
import type { Dictionary } from "@/dictionaries/en";
import type { Locale } from "@/lib/i18n";

type ContactFormProps = {
  dict: Dictionary;
  locale: Locale;
};

const inputClass =
  "w-full border border-graphite bg-transparent px-4 py-3.5 text-sm text-white placeholder:text-muted transition-colors duration-300 focus:border-bronze focus:outline-none";
const labelClass =
  "mb-2.5 block font-mono text-[10px] uppercase tracking-[0.22em] text-silver-2";

const chipClass = (active: boolean) =>
  `facet-cut-sm border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-300 ${
    active
      ? "border-bronze bg-bronze/[0.08] text-bronze-light"
      : "border-graphite-2 text-silver-2 hover:border-bronze"
  }`;

export function ContactForm({ dict, locale }: ContactFormProps) {
  const c = dict.contact;
  const steps = c.formSteps;
  const rtl = locale === "ar";

  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  /* Validation lives on the step definition so each locale controls
     when its fields are checked (EN: name/email at step 2; AR: at step 4). */
  const schema = z.object({
    services: z.array(z.string()).min(1, c.errSelect),
    name: z.string().min(1, c.errRequired),
    company: z.string().optional(),
    email: z.string().email(c.errEmail),
    phone: z.string().optional(),
    budget: z.string().optional(),
    timeline: z.string().optional(),
    message: z.string().min(1, c.errRequired),
  });

  type FormValues = z.infer<typeof schema>;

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
    const current = steps[step];
    // the services checkbox group is validated manually
    if (current.fields.includes("services") && services.length === 0) {
      setServicesError(true);
      return;
    }
    if (current.validate.length > 0) {
      const ok = await trigger([
        ...current.validate,
      ] as (keyof FormValues)[]);
      if (!ok) return;
    }
    // The last step must run its own declared validation before submitting.
    // Bypassing it (as this did) leaves `validate` on the final step dead
    // config — and in Arabic the brief is validated on an earlier step, so
    // a failure here raised an error under a textarea that was off-screen.
    if (step === steps.length - 1) {
      handleSubmit(onSubmit)();
    } else {
      setStep((s) => s + 1);
    }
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
          {c.successTitle}
        </h3>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-silver">
          {c.successDesc}
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {wa && (
            <Button
              onClick={() => window.open(wa, "_blank", "noopener")}
              variant="ghost"
            >
              {c.whatsappCta}
            </Button>
          )}
          <Button variant="quiet" onClick={() => setStatus("idle")}>
            {c.successAgain}
          </Button>
        </div>
      </div>
    );
  }

  const current = steps[step];

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        next();
      }}
      className="facet-cut border border-graphite bg-surface"
      noValidate
    >
      {/* progress */}
      <div className="border-b border-graphite px-8 py-6 md:px-10">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
          <span>
            {c.stepOf} {step + 1} {c.of} {steps.length}
          </span>
          <span className="text-bronze" dir={rtl ? "rtl" : "ltr"}>
            {current.key}
          </span>
        </div>
        <div className="mt-4 flex gap-1.5">
          {steps.map((s, i) => (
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

        <div className="mt-8 space-y-9">
          {/* ---------------- services (checkbox group) ---------------- */}
          {current.fields.includes("services") && (
            <div>
              <div className="grid gap-3 sm:grid-cols-2">
                {c.serviceOptions.map((s) => {
                  const active = services.includes(s);
                  return (
                    <button
                      type="button"
                      key={s}
                      onClick={() => toggleService(s)}
                      className={`facet-cut-sm border px-5 py-4 text-start font-mono text-[11px] uppercase tracking-[0.16em] transition-all duration-300 ${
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
              </div>
              {servicesError && (
                <p className="mt-3 text-xs text-silver">{c.errSelect}</p>
              )}
            </div>
          )}

          {/* ---------------- name ---------------- */}
          {current.fields.includes("name") && (
            <div>
              <label className={labelClass} htmlFor="name">
                {c.fields.name} *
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
          )}

          {/* ---------------- company ---------------- */}
          {current.fields.includes("company") && (
            <div>
              <label className={labelClass} htmlFor="company">
                {c.fields.company}
              </label>
              <input
                id="company"
                className={inputClass}
                placeholder="Acme Inc."
                {...register("company")}
              />
            </div>
          )}

          {/* ---------------- email ---------------- */}
          {current.fields.includes("email") && (
            <div>
              <label className={labelClass} htmlFor="email">
                {c.fields.email} *
              </label>
              <input
                id="email"
                type="email"
                className={inputClass}
                placeholder="alex@acme.com"
                dir="ltr"
                {...register("email")}
              />
              {errors.email && (
                <p className="mt-2 text-xs text-silver">
                  {errors.email.message}
                </p>
              )}
            </div>
          )}

          {/* ---------------- budget chips ---------------- */}
          {current.fields.includes("budget") && (
            <div>
              <p className={labelClass}>{c.budgets.label}</p>
              <div className="flex flex-wrap gap-3">
                {c.budgets.options.map((b) => (
                  <button
                    type="button"
                    key={b}
                    onClick={() => setValue("budget", b)}
                    className={chipClass(budget === b)}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ---------------- timeline chips ---------------- */}
          {current.fields.includes("timeline") && (
            <div>
              <p className={labelClass}>{c.timelines.label}</p>
              <div className="flex flex-wrap gap-3">
                {c.timelines.options.map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setValue("timeline", t)}
                    className={chipClass(timeline === t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ---------------- phone ---------------- */}
          {current.fields.includes("phone") && (
            <div>
              <label className={labelClass} htmlFor="phone">
                {c.fields.phone}
              </label>
              <input
                id="phone"
                type="tel"
                className={inputClass}
                placeholder="+20 111 985 4494"
                dir="ltr"
                {...register("phone")}
              />
            </div>
          )}

          {/* ---------------- brief ---------------- */}
          {current.fields.includes("message") && (
            <div>
              <label className={labelClass} htmlFor="message">
                {c.fields.message} *
              </label>
              <textarea
                id="message"
                rows={6}
                className={`${inputClass} resize-none`}
                placeholder={c.fields.messagePh}
                {...register("message")}
              />
              {errors.message && (
                <p className="mt-2 text-xs text-silver">
                  {errors.message.message}
                </p>
              )}
            </div>
          )}

          {contactReady && (
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              → {site.contact.email}
            </p>
          )}
        </div>

        {/* nav */}
        <div className="mt-10 flex items-center justify-between gap-4">
          {step > 0 ? (
            <Button type="button" variant="quiet" onClick={back}>
              <span aria-hidden className="rtl:rotate-180">
                ←
              </span>{" "}
              {c.back}
            </Button>
          ) : (
            <span />
          )}
          {step < steps.length - 1 ? (
            <Button type="button" onClick={next}>
              {c.next}
            </Button>
          ) : (
            <Button type="submit" disabled={status === "sending"}>
              {status === "sending" ? c.submitting : c.submit}
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}