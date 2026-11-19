import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Process } from "@/components/sections/Process";
import { Stats } from "@/components/sections/Stats";
import { CtaBand } from "@/components/sections/CtaBand";
import { getDictionary } from "@/lib/i18n";
import { homeMetadata } from "@/lib/seo";

const locale = "ar" as const;
const dict = getDictionary(locale);

export const metadata: Metadata = homeMetadata(
  locale,
  dict.meta.description,
);

export default function Home() {
  return (
    <>
      <Hero locale="ar" dict={dict} />
      <Services locale="ar" dict={dict} />
      <FeaturedWork locale="ar" dict={dict} />
      <Process dict={dict} />
      <Stats dict={dict} />
      <CtaBand locale="ar" dict={dict} />
    </>
  );
}