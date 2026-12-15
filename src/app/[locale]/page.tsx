import WiznuxFlagship, { type Locale } from "@/components/WiznuxFlagship";

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolved: Locale = locale === "ar" ? "ar" : "en";
  return <WiznuxFlagship initialLocale={resolved} />;
}
