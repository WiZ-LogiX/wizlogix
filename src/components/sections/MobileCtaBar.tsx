import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { waHref } from "@/lib/site";
import { WhatsAppGlyph } from "@/components/wz/Glyphs";

type Props = { locale: Locale; t: Messages };

export function MobileCtaBar({ locale, t }: Props) {
  return (
    <div className="border-t border-hairline bg-obsidian/95 px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md">
      <div className="grid grid-cols-2 gap-2">
        <Link href={`/${locale}/diagnostic`} className="wz-btn wz-btn--primary w-full">
          {t.nav.ctaShort}
        </Link>
        <a
          href={waHref(t.wa.shortPrefill)}
          target="_blank"
          rel="noopener noreferrer"
          className="wz-btn wz-btn--outline w-full"
        >
          <WhatsAppGlyph />
          {t.nav.wa}
        </a>
      </div>
    </div>
  );
}
