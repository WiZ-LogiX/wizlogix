import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ContactForm } from "@/components/contact/ContactForm";
import { contactReady, site, whatsappLink } from "@/content/site";
import { getDictionary } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const locale = "en" as const;
const dict = getDictionary(locale);
const c = dict.contact;

export const metadata: Metadata = pageMetadata({
  locale,
  pathname: "/contact",
  title: "Contact",
  description:
    "Start a project with Wiz Logix. A four-question brief — services, business, context, and the problem worth solving.",
});

export default function ContactPage() {
  const wa = whatsappLink();

  return (
    <section className="relative pt-32 pb-24 md:pt-40">
      <div
        aria-hidden
        className="grid-lines pointer-events-none absolute inset-0 opacity-[0.3]"
        style={{
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, black 20%, transparent 75%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-3xl">
          <SectionLabel>{c.label}</SectionLabel>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
            {c.title}
          </h1>
          <p className="mt-6 text-base leading-relaxed text-silver md:text-lg">
            {c.sub}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          {/* form */}
          <Reveal>
            <ContactForm dict={dict} locale={locale} />
          </Reveal>

          {/* sidebar */}
          <Reveal delay={0.12}>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionLabel>{c.sidebarTitle}</SectionLabel>

              <dl className="mt-6 space-y-6">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                    {c.emailLabel}
                  </dt>
                  <dd className="mt-2">
                    {contactReady ? (
                      <a
                        href={`mailto:${site.contact.email}`}
                        className="text-sm text-silver transition-colors duration-300 hover:text-bronze-light"
                        dir="ltr"
                      >
                        {site.contact.email}
                      </a>
                    ) : (
                      <span className="text-sm text-muted">
                        {site.contact.email || "— coming soon"}
                      </span>
                    )}
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                    {c.whatsappLabel}
                  </dt>
                  <dd className="mt-2">
                    {wa ? (
                      <a
                        href={wa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-silver transition-colors duration-300 hover:text-bronze-light"
                      >
                        {c.whatsappLabel}
                      </a>
                    ) : (
                      <span className="text-sm text-muted">
                        {c.whatsappLabel} — coming soon
                      </span>
                    )}
                  </dd>
                </div>

                {c.hours && (
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                      {c.hoursLabel}
                    </dt>
                    <dd className="mt-2 text-sm text-silver">{c.hours}</dd>
                  </div>
                )}

                {site.contact.linkHub && (
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                      {c.linkHubLabel}
                    </dt>
                    <dd className="mt-2">
                      <a
                        href={site.contact.linkHub}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-silver transition-colors duration-300 hover:text-bronze-light"
                      >
                        linktr.ee/wiz.lgx
                      </a>
                    </dd>
                  </div>
                )}
              </dl>

              {!contactReady && (
                <p className="mt-8 border-s border-graphite-2 ps-4 text-xs leading-relaxed text-muted">
                  {c.pendingNote}
                </p>
              )}

              {/* wolf accent */}
              <div className="mt-10 opacity-[0.35]">
                <Image
                  src="/brand/wolf-logo-transparent.png"
                  alt=""
                  width={464}
                  height={503}
                  className="w-3/4 h-auto grayscale"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}