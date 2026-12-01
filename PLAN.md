# WIZNUX — wiznux.xyz rebuild

## Goal and users
A bilingual (EN/AR) single-page studio site for WIZNUX — a Business Transformation & Operational AI studio in Egypt and the GCC. Its reader is an owner or decision-maker whose paid demand outruns a manual operation. Working means: the page states the thesis, proves the three platforms and the Syntra scorecard, and turns a qualified visitor into a booked diagnostic — on a phone, in either language.

## Scope
In: `/en` and `/ar` one-page site (sections 01–09), six interactive islands, diagnostic booking page with a Server Action, locale-aware WhatsApp links, SEO/metadata, monochrome design system.
Out for now: client portal, platform logins, CMS, analytics, legal pages beyond the footer labels, email/CRM delivery (see Risks).

## Architecture
- **Next.js 16 App Router + React 19, TypeScript** — the repo's stack; every section is a Server Component.
- **Routing**: `src/app/[locale]` is the root layout; `src/proxy.ts` redirects `/` to the negotiated locale. `messages/{en,ar}.json` hold all copy; `src/lib/*` holds bilingual data tables.
- **Styling**: Tailwind v4 CSS-first tokens in `src/app/globals.css` — the nine-value monochrome palette, type scale, 4/8px spacing, two radii, two shadows. Self-hosted fonts via `@fontsource` (Space Grotesk, IBM Plex Mono, IBM Plex Sans Arabic).
- **Islands**: `StateToggle`, `PlatformTabs`, `ScorecardDemo`, `Accordion` (pillars + FAQ), `CommandPalette`, `LocaleSwitch`, plus `MobileNav`, `NavScroll`, `SheenLayer`, `DiagnosticForm`. No animation or WebGL library.
- **Data**: platforms, pillars, rubric and FAQ live once in `src/lib` and feed both the UI and JSON-LD.
- **Diagnostic**: `/[locale]/diagnostic` form → Server Action (`actions.ts`) validating, honeypot-checking and appending to `.data/diagnostics.jsonl` (server filesystem).
- **Delivery**: `src/lib/delivery.ts` is a persisted outbox (`.data/delivery/outbox.json`). Each lead creates two jobs — owner email (`owner-email`) and CRM webhook (`crm-lead`) — keyed `diagnostic:<leadId>:<kind>`, sent with an `Idempotency-Key` header, retried with jittered exponential backoff (2 tries inline, 6 max), and parked as `blocked` while its destination has no credentials. `POST /api/delivery/retry` (Bearer `DELIVERY_RETRY_SECRET`) replays due and blocked jobs. `src/lib/calendar.ts` builds the proposed slot, the `.ics` invite and the Google Calendar link. Env: `RESEND_API_KEY`, `RESEND_FROM`, `OWNER_EMAIL`, `CRM_WEBHOOK_URL`, `DELIVERY_RETRY_SECRET`, `DIAGNOSTIC_TIME_ZONE`, `DIAGNOSTIC_SLOT_MINUTES`, optional `RESEND_BASE_URL`.
- **Hosting**: Vercel build; `wiznux.xyz` as canonical origin.

## Risks and assumptions
- WhatsApp number is not in either document; using the studio's published number `201119854494` from `src/lib/site.ts` (one constant to change).
- No CRM is connected yet; every submit is written to `.data/diagnostics.jsonl` and queued in the delivery outbox, and stays queued as `blocked` until `RESEND_API_KEY` and `CRM_WEBHOOK_URL` exist.
- The outbox lives on the local filesystem. On a serverless host that filesystem is ephemeral, so a durable database store is required before relying on replay there. A failed write of the lead record still surfaces an honest error in the form.
- Arabic pillar 01 body in the source copy file contains a corrupted fragment; repaired by hand and noted in the delivery summary.
- Copy file has no privacy/terms pages; footer legal labels render as plain text, not dead links.

## Phase 1: Bilingual monochrome site and diagnostic
Goal: the whole redesigned site, both locales, all six islands, and a working booking flow.
- [x] Tokens, fonts, RTL base and locale routing
- [x] Sections 01–09 with sequential kickers and copy-file strings
- [x] Six islands + mobile nav, palette, sheen and scroll nav
- [x] Diagnostic page + Server Action with inline validation
- [x] Metadata, JSON-LD, sitemap, proxy redirect
- [x] `tsc`, `lint`, `build` clean; browser checks at 390/1440 in EN and AR
Acceptance: `wiznux.xyz/en` and `/ar` render the full page with no overflow or clipped text; ⌘K, tabs, scorecard, accordions and language switch work; a diagnostic submit returns a confirmation.

## Phase 2: Delivery pipeline
Goal: leads reach a real inbox/CRM instead of a file.
- [x] Resend/CRM webhook with idempotency key and retry
- [x] Owner notification and calendar handoff
Acceptance: a submitted diagnostic arrives by email and is visible in the CRM.

Status: built and proven end to end against a local Resend/CRM stand-in (owner email with `.ics` attachment and Google Calendar link delivered once, CRM webhook retried after a 500 and landed once, replay sent nothing twice, unconfigured destinations parked as `blocked` with the form still confirming). Not yet proven against live Resend or a real CRM: that needs `RESEND_API_KEY` (Vault), `OWNER_EMAIL` and `CRM_WEBHOOK_URL`. Vercel's filesystem is ephemeral, so the outbox needs a persistent host or a database-backed store before production traffic.

## Phase 3: Platform 03 launch surface
Goal: dedicated PLANUM and PLATFORM 03 pages when their status changes.
- [ ] Per-platform routes, demos, structured data
Acceptance: each platform has a live, linked page.
