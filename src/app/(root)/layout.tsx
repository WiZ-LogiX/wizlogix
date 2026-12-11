import type { ReactNode } from "react";
import "../globals.css";

/**
 * Root layout for the bare `/` entry point only. It exists so `/` has its own
 * root layout next to `app/[locale]/layout.tsx`; the page below always
 * redirects, so this markup never reaches the browser.
 */
export default function RootEntryLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
