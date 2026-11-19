"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { site } from "@/content/site";
import {
  alternateLocale,
  homePath,
  localizedPath,
  navItems,
  type Locale,
} from "@/lib/i18n";
import type { Dictionary } from "@/dictionaries/en";
import { ButtonLink } from "@/components/ui/Button";

type HeaderProps = {
  locale: Locale;
  dict: Dictionary;
};

export function Header({ locale, dict }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const links = navItems(locale);
  const contactHref = links.find((l) => l.key === "contact")!.href;
  const switchTo = alternateLocale(locale);
  const switchHref = localizedPath(switchTo, pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* scroll progress */}
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-60 h-px origin-left bg-white"
        style={{ scaleX: progress }}
      />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-graphite bg-void/85 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
          {/* brand mark — the bronze X, kept dir="ltr" in both locales */}
          <Link
            href={homePath(locale)}
            dir="ltr"
            className="relative z-10 block transition-opacity duration-300 hover:opacity-80"
            aria-label={`${site.name} — home`}
            aria-current={pathname === homePath(locale) ? "page" : undefined}
          >
            <Image
              src="/brand/x-logo.png"
              alt={site.name}
              width={128}
              height={128}
              priority
              className="h-11 w-11 rounded-md object-contain"
            />
          </Link>

          {/* desktop nav */}
          <nav className="hidden items-center gap-9 md:flex">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative font-mono text-[11px] uppercase tracking-[0.22em] text-silver-2 transition-colors duration-300 hover:text-bronze-light"
              >
                {item.label}
                <span className="absolute -bottom-1.5 start-0 h-px w-0 bg-bronze transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            {/* language switcher */}
            <Link
              href={switchHref}
              hrefLang={switchTo}
              aria-label={dict.nav.langSwitchAria}
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted transition-colors duration-300 hover:text-bronze-light"
            >
              {dict.nav.langSwitch}
            </Link>
            <ButtonLink href={contactHref} size="sm">
              {dict.nav.cta}
            </ButtonLink>
          </div>

          {/* mobile trigger */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="relative z-10 flex h-10 w-10 items-center justify-center border border-graphite-2 text-silver transition-colors hover:border-bronze hover:text-bronze-light md:hidden"
            aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
            aria-expanded={open}
          >
            <div className="flex flex-col gap-[5px]">
              <span
                className={`block h-px w-5 bg-current transition-transform duration-300 ${open ? "translate-y-[3px] rotate-45" : ""}`}
              />
              <span
                className={`block h-px w-5 bg-current transition-transform duration-300 ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
              />
            </div>
          </button>
        </div>
      </header>

      {/* mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col bg-void/97 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-1 flex-col justify-center px-8">
              {links.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.05, duration: 0.5 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-graphite py-6 font-display text-4xl font-bold tracking-tight text-white"
                  >
                    <span className="me-4 font-mono text-xs text-silver-2">
                      0{i + 1}
                    </span>
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                className="pt-10"
              >
                <ButtonLink href={contactHref} size="lg" className="w-full">
                  {dict.nav.cta}
                </ButtonLink>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.5 }}
                className="pt-8"
              >
                <Link
                  href={switchHref}
                  hrefLang={switchTo}
                  onClick={() => setOpen(false)}
                  className="font-mono text-[11px] uppercase tracking-[0.24em] text-silver-2 transition-colors hover:text-bronze-light"
                >
                  {dict.nav.langSwitch}
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}