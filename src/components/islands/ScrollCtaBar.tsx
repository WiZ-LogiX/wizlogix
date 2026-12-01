"use client";

import { useEffect, useState } from "react";
import { MobileCtaBar } from "@/components/sections/MobileCtaBar";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";

type Props = { locale: Locale; t: Messages };

export function ScrollCtaBar({ locale, t }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 transition-transform duration-300 ease-out motion-reduce:transition-none lg:hidden ${
        visible ? "translate-y-0" : "translate-y-full invisible"
      }`}
    >
      <MobileCtaBar locale={locale} t={t} />
    </div>
  );
}
