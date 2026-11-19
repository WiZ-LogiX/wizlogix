import Link from "next/link";
import { Arrow } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/Button";
import { getDictionary, homePath, route } from "@/lib/i18n";

const locale = "ar" as const;
const dict = getDictionary(locale);

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center pt-32 pb-24">
      <div
        aria-hidden
        className="dot-grid pointer-events-none absolute inset-0 opacity-30"
        style={{
          maskImage: "radial-gradient(ellipse 60% 60% at 50% 50%, black 10%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 60% at 50% 50%, black 10%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-2xl px-5 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-silver-2" dir="ltr">
          {"// ERROR 404"}
        </p>
        <h1 className="mt-6 font-display text-5xl font-bold tracking-tight text-white md:text-7xl">
          {dict.notFound.title}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-silver">
          {dict.notFound.desc}
        </p>
        <div className="mt-10 flex justify-center">
          <ButtonLink href={homePath(locale)} size="lg">
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              <Arrow />
            </span>
            {dict.notFound.cta}
          </ButtonLink>
        </div>
        <p className="mt-14 font-mono text-[10px] uppercase tracking-[0.25em] text-muted" dir="ltr">
          <Link href={route(locale, "/work")} className="hover:text-silver-2">
            /work
          </Link>
          {" · "}
          <Link href={route(locale, "/services")} className="hover:text-silver-2">
            /services
          </Link>
          {" · "}
          <Link href={route(locale, "/about")} className="hover:text-silver-2">
            /about
          </Link>
        </p>
      </div>
    </section>
  );
}