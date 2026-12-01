import type { Messages } from "@/i18n/messages";
import { waHref } from "@/lib/site";
import { WhatsAppGlyph } from "@/components/wz/Glyphs";

type Props = { t: Messages };

export function MobileCtaBar({ t }: Props) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-obsidian/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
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
  );
}
