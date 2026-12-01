import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { platforms } from "@/lib/platforms";
import { SectionHead } from "@/components/wz/SectionHead";
import { PlatformTabs } from "@/components/islands/PlatformTabs";

type Props = { locale: Locale; t: Messages };

export function PlatformSwitcher({ locale, t }: Props) {
  return (
    <section
      id="platforms"
      className="border-b border-hairline"
      aria-labelledby="platforms-title"
    >
      <div className="wz-container py-section">
        <SectionHead
          id="platforms-title"
          kicker={t.plat.kicker}
          title={t.plat.h2}
          sub={t.plat.sub}
          className="max-w-3xl"
        />

        <div className="mt-12">
          <PlatformTabs
            platforms={platforms}
            locale={locale}
            headers={t.plat.headers}
            rowLabels={t.plat.rowLabels}
            statusLive={t.plat.statusLive}
            statusBuilding={t.plat.statusBuilding}
          />
        </div>
      </div>
    </section>
  );
}
