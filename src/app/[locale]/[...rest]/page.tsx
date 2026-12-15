import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { WolfEmblem } from "@/components/wz/WolfEmblem";

type Props = {
  params: Promise<{ locale: string; rest: string[] }>;
};

export const metadata = {
  robots: { index: false, follow: false },
};

export default function CatchAll({ params }: Props) {
  return (
    <Suspense fallback={null}>
      <CatchAllContent params={params} />
    </Suspense>
  );
}

async function CatchAllContent({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getMessages(locale);

  return (
    <section className="wz-container flex min-h-[60vh] flex-col justify-center py-section">
      <WolfEmblem className="h-10 w-auto text-ink" />
      <p className="wz-kicker mt-8">{t.notfound.code}</p>
      <h1 className="wz-display mt-4 max-w-[20ch]">{t.notfound.h1}</h1>
      <p className="wz-body mt-5 max-w-prose">{t.notfound.body}</p>
      <Link href={`/${locale}`} className="wz-btn wz-btn--outline mt-8 w-fit">
        {t.notfound.back}
      </Link>
    </section>
  );
}
