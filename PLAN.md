# WIZNUX — wiznux.xyz rebuild

## Goal and users
A bilingual (EN/AR) single-page site for WIZNUX, a service-first business solutions partner in Egypt and the GCC. Its reader is an owner whose paid demand outruns a manual operation. Working means: the page names the three revenue leaks and the one connected operating sequence that closes them, and turns a qualified visitor into a booked 4-Pillar Business Audit, on a phone, in either language.

## Scope
In: `/en` and `/ar` one-page site (sections 01–08), the intake and diagnostic flows with Server Actions, locale-aware WhatsApp links, SEO/metadata, the monochrome design system.
Out: public pricing or package tiers, standalone SaaS/ERP product pages, a client portal, a CMS, published legal pages beyond the footer.

## Architecture
- **Next.js 16 App Router + React 19, TypeScript** — the repo's stack; every section is a Server Component.
- **Routing**: `src/app/[locale]` is the root layout; `src/proxy.ts` redirects `/` to the negotiated locale. `messages/{en,ar}.json` hold all copy, including the market options; `src/lib/*` holds bilingual data tables.
- **Styling**: Tailwind v4 CSS-first tokens in `src/app/globals.css` — the monochrome palette (obsidian `#09090B`, white, zinc, hairlines), type scale, 4/8px spacing, two radii, two shadows. Self-hosted fonts via `@fontsource` (Space Grotesk, IBM Plex Mono, IBM Plex Sans Arabic).
- **Sections**: Hero, Problem, Tracks (the 00–03 sequence), Sectors, HowWeWork, Founders, IntakeSection, plus Nav, SiteFooter and the inverted CTA band.
- **Islands**: `TrackSequence`, `IntakeForm` with `MarketSelect` (a listbox combobox, so keyboard selection works on touch and with a screen reader), `CommandPalette`, `LocaleSwitch`, `MobileNav`, `NavScroll`, `PaletteTrigger`, `RevealGroup`, `SheenLayer`. No animation or WebGL library.
- **Intake**: one form on `/[locale]` and `/[locale]/diagnostic` → Server Action (`actions.ts`) validating name, company, WhatsApp, market, start path and the eight-service checklist, honeypot-checking, then appending to `.data/diagnostics.jsonl`.
- **Delivery**: `src/lib/delivery.ts` is a persisted outbox (`.data/delivery/outbox.json`). Each lead creates two jobs — owner email (`owner-email`) and CRM webhook (`crm-lead`) — keyed `diagnostic:<leadId>:<kind>`, sent with an `Idempotency-Key` header, retried with jittered exponential backoff (2 tries inline, 6 max), and parked as `blocked` while its destination has no credentials. `POST /api/delivery/retry` (Bearer `DELIVERY_RETRY_SECRET`) replays due and blocked jobs. `src/lib/calendar.ts` builds the proposed slot, the `.ics` invite and the Google Calendar link. Env: `RESEND_API_KEY`, `RESEND_FROM`, `OWNER_EMAIL`, `CRM_WEBHOOK_URL`, `DELIVERY_RETRY_SECRET`, `DIAGNOSTIC_TIME_ZONE`, `DIAGNOSTIC_SLOT_MINUTES`, optional `RESEND_BASE_URL`.
- **Footer year** comes from `BUILD_YEAR` in `next.config.ts`; `new Date()` during prerender is a Cache Components error.
- **Hosting**: Vercel build; `wiznux.xyz` as canonical origin.

## Risks and assumptions
- WhatsApp number is not in either document; using the studio's published number `201119854494` from `src/lib/site.ts` (one constant to change).
- No CRM is connected yet; every submit is written to `.data/diagnostics.jsonl` and queued in the delivery outbox, and stays queued as `blocked` until `RESEND_API_KEY` and `CRM_WEBHOOK_URL` exist.
- The outbox lives on the local filesystem. On a serverless host that filesystem is ephemeral, so a durable database store is required before relying on replay there. A failed write of the lead record still surfaces an honest error in the form.
- The v4 components (`StateToggle`, `PlatformTabs`, `ScorecardDemo`, `SyntraScorecard`, `PlatformSwitcher`, `Thesis`, `FrameworkMatrix`, `OperatorDepth`, `EngagementModel`, `FaqSection`, `InvertedCtaBand`, `MobileCtaBar`, `DiagnosticForm`, `ScrollCtaBar`, `Accordion`) are unused and reference copy keys that no longer exist. They are listed in `tsconfig.json` `exclude` so the build stays green, and `src/lib/platforms.ts` (only they import it) still holds the retired product names. All sixteen files are queued for deletion.
- Copy file has no privacy/terms pages; footer legal labels render as plain text, not dead links.

## Phase 1: Bilingual monochrome site and diagnostic
Goal: the whole redesigned site, both locales, every island, and a working intake flow.
- [x] Tokens, fonts, RTL base and locale routing
- [x] Sections 01–08 with sequential kickers and copy-file strings
- [x] Islands, including the keyboard-operable market listbox
- [x] Diagnostic page + Server Action with inline validation
- [x] Metadata, JSON-LD, sitemap, proxy redirect
- [x] `tsc`, `lint`, `build` clean; browser checks at 390/768/1280/1440 in EN and AR
Acceptance: `wiznux.xyz/en` and `/ar` render the full page with no overflow or clipped text; search, tracks, language switch and the market listbox work; a submit returns a confirmation.

## Phase 2: Delivery pipeline
Goal: leads reach a real inbox/CRM instead of a file.
- [x] Resend/CRM webhook with idempotency key and retry
- [x] Owner notification and calendar handoff
Acceptance: a submitted diagnostic arrives by email and is visible in the CRM.

Status: built and proven end to end against a local Resend/CRM stand-in (owner email with `.ics` attachment and Google Calendar link delivered once, CRM webhook retried after a 500 and landed once, replay sent nothing twice, unconfigured destinations parked as `blocked` with the form still confirming). Not yet proven against live Resend or a real CRM: that needs `RESEND_API_KEY` (Vault), `OWNER_EMAIL` and `CRM_WEBHOOK_URL`. Vercel's filesystem is ephemeral, so the outbox needs a persistent host or a database-backed store before production traffic.

## Phase 3: Service-first launch surface
Goal: the site ships only what the v5.0 model sells — a diagnosis and a scoped service engagement.
- [x] Retire every Syntra / Planum product surface, pricing table and tier framing from the live tree
- [x] Intake captures market, start path and the eight-service checklist
- [x] Free site teardown at `/en/audit` and `/ar/audit`, with `/` forwarding to the visitor's locale (`src/app/(root)/page.tsx`, `src/i18n/negotiate.ts`)
- [ ] Delete the retired v4 files and `src/lib/platforms.ts` (pending approval)
- [ ] Publish privacy and terms pages once the copy exists
Acceptance: `grep -ri "syntra\|planum"` over `src` and `messages` returns nothing, and every route in the sitemap renders with no overflow, clipped text or placeholder copy.
