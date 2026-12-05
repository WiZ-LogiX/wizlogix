import { Fragment } from "react";

const LATIN_RUN = /([A-Za-z0-9][A-Za-z0-9+×%/.,:\-–]*)/g;

/**
 * Isolates every Latin or numeric run (40x–90x, 54+, CAPI, GA4) in its own
 * LTR span so Arabic word order and letter joins are never disturbed.
 */
export function BidiText({ text }: { text: string }) {
  const parts = text.split(LATIN_RUN);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <span key={index} dir="ltr" className="inline-block whitespace-nowrap">
            {part}
          </span>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}
