# HANDOFF — Wiz Logix Agency Website

**Created:** 2026-12-01 · **Project:** `/home/wiz/wizlogix` · **Branch:** `main` (synced with `origin/main`)
**Remote:** `https://github.com/WiZ-LogiX/wizlogix.git` — org slug is mixed-case `WiZ-LogiX`; do not "normalise" it.
**Status:** Bilingual (EN + AR RTL), feature-complete, verified green (lint / tsc / build). Real brand assets, real case studies, live contact details. **Not deployed.** The contact pipeline is still a stub.

> This file **supersedes** the older `HANDOFF.md` (pre-launch monochrome build, placeholder content, "Current Bugs" section). Anything sourced from that file has already been fixed.

---

## 0. README TL;DR

**Commands**

```bash
cd /home/wiz/wizlogix
npm run dev      # → http://localhost:3001   (port 3000 is taken — see §11)
npm run lint     # must stay 0 errors / 0 warnings
npm run build    # production build — expect 23/23 static pages generated
npx tsc --noEmit # typecheck; next build runs it too
```

**There is no test runner** — no `test` script, no test files, no test framework in `package.json`. Lint + typecheck + build are the whole gate.

**Files you will actually edit**

| What | Where |
|---|---|
| Email, WhatsApp, Linktree, socials | `src/content/site.ts` |
| All UI copy — EN | `src/dictionaries/en.ts` |
| All UI copy — AR | `src/dictionaries/ar.ts` |
| Case study registry (both locales) | `src/content/case-studies.ts` |
| Case study long-form bodies | `src/content/case-studies/*.mdx` and `…/ar/*.mdx` |

For a full task→file map see **Appendix A** (§14). For "what must be edited together" see **Appendix C** (§16).

---

## 1. Project Goal & Scope

Wiz Logix is the marketing site for an agency that sells three things: **AI systems & custom software**, **marketing & growth engineering**, and **data & workflow automation**. The site's job is to generate qualified leads through a four-step contact form — not to explain the technology. Site priorities are fixed and client-approved: showcase work → build authority → present services → capture leads.

**Non-goals (deliberately absent):** no pricing page, no blog/Insights, no client portal, no light theme. Scoped out; re-open only if the client asks.

Positioning is client-approved and fixed: *"Strategic Thinking. Systematic Execution."*

---

## 2. Tech Stack & Constraints

| Layer | Choice |
|---|---|
| Framework | **Next.js 16.4.5** — App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true` |
| UI | React 19.3, TypeScript 5 (strict, `skipLibCheck: true`), **Tailwind CSS v4** (CSS-first `@theme`) |
| Animation | framer-motion — `MotionConfig reducedMotion="user"` in both layouts |
| Forms | react-hook-form + `useWatch` + zod (`zodResolver`) |
| Content | **MDX** via `@next/mdx` — curried `withMDX()(nextConfig)` (not `createMDX`) |
| i18n | **Hand-rolled** — route groups + dictionary modules. **No i18n library, no middleware, no next-intl** |
| Fonts | EN: Space Grotesk (display) / Inter (body) / JetBrains Mono (labels, numerals) · AR: **IBM Plex Sans Arabic** (explicit weights 400/500/600/700, subsets `arabic`+`latin`, `--font-arabic`) + JetBrains Mono |
| Deploy target | Vercel, `wizlogix.tech`; canonical URLs use **`https://www.wizlogix.tech`** |
| Node | v22.22.3 / npm 11.17.0 (via nvm; **nothing pins the version** — no `.nvmrc`, no `engines`) |

`next.config.ts` pins `pageExtensions: ["ts","tsx","mdx"]`, `cacheComponents`, `partialPrefetching`, a Turbopack `root` override (deliberate — guards against wrong workspace inference) and a `*.css` loader rule routing CSS through `@tailwindcss/turbopack`.

**AGENTS.md is auto-managed by `next dev`** and warns that this Next.js version has breaking changes vs. training data. Read `node_modules/next/dist/docs/` before writing framework code; commit the generated block with your work so the tree stays clean.

---

## 3. Folder Structure

```
src/
├── app/
│   ├── globals.css            # DESIGN SYSTEM: @theme tokens, utilities, RTL typography
│   ├── (en)/layout.tsx        # <html lang="en" dir="ltr"> — EN fonts + metadata + shell
│   ├── (en)/                  # page.tsx (home), about/, services/, contact/, work/, work/[slug]/, not-found.tsx
│   ├── ar/layout.tsx          # <html lang="ar" dir="rtl"> — IBM Plex Sans Arabic
│   ├── ar/                    # mirrored routes (same slugs), all static
│   ├── api/contact/route.ts   # form intake — STUB, email delivery TODO inside
│   ├── sitemap.ts             # 16 URLs + per-entry hreflang alternates
│   ├── robots.ts              # → https://www.wizlogix.tech/sitemap.xml
│   └── mdx-components.tsx
├── components/
│   ├── layout/Header.tsx      # scroll blur, progress bar, mobile overlay, language switcher
│   ├── layout/Footer.tsx
│   ├── sections/              # Hero, WolfMark (signature hero), Services, FeaturedWork,
│   │                          #   Process, Stats, CtaBand   (all take locale + dict props)
│   ├── contact/ContactForm.tsx# 4-step form, step-definition driven (per-locale fields + validation)
│   └── ui/                    # Button/ButtonLink, Arrow, Reveal, SectionLabel, CaseStudyCard, MetricValue
├── content/
│   ├── site.ts                # contact + socials (only live fields — see §6)
│   ├── case-studies.ts        # locale registry (en + ar arrays, identical slugs)
│   ├── case-study-bodies.tsx  # MDX map with static branches per locale
│   └── case-studies/*.mdx     # EN bodies; ar/ holds the AR bodies
├── dictionaries/en.ts         # ★ EDIT ME — EN copy + widened `Dictionary` type
├── dictionaries/ar.ts         # AR copy — `satisfies Dictionary` → key parity enforced at build
├── lib/i18n.ts                # locales, dirs, ogLocale, path builders
├── lib/seo.ts                 # canonical + hreflang + OpenGraph/Twitter helpers
└── mdx-components.tsx
```

**Route group → URL mapping**

| Group | URLs published | `<html>` |
|---|---|---|
| `(en)` | `/`, `/work`, `/work/:slug`, `/services`, `/about`, `/contact` | `lang="en" dir="ltr"` |
| `ar` | `/ar`, `/ar/work`, `/ar/work/:slug`, `/ar/services`, `/ar/about`, `/ar/contact` | `lang="ar" dir="rtl"` |
| *(neither)* | `/sitemap.xml`, `/robots.txt`, `/api/contact` | — |

Both groups define their own **root** layout; `src/app/layout.tsx` does not exist (removing it is what permits two root layouts). **A third locale must be another route group with its own layout — never a middleware rewrite.**

---

## 4. Routing & i18n Model

- English → `/` … `/work/[slug]` via route group `(en)`; URLs unchanged, so existing links and SEO carry over.
- Arabic → `/ar` … `/ar/work/[slug]` via a real (non-group) segment, `dir="rtl"`.
- Both locales are **fully static**. Last build: `23/23` static pages generated; only `/api/contact` and `/sitemap.xml` are dynamic (`ƒ`). The three slugs per locale are fully static (`○`); the generic `/work/[slug]` shells are Partial Prerender (`◐`) — the streamed part is the params lookup.
- **No middleware.** Locale is chosen purely by which tree the URL hits; each layout hardcodes `const locale = "en" | "ar" as const`.
- All path construction goes through `src/lib/i18n.ts` — `localizedPath`, `route` (alias), `homePath`, `navItems`, `alternateLocale`. **Hardcoding an `/ar` prefix in a component is the single change most likely to break the language switcher, the hreflang alternates and the sitemap simultaneously.**
- The header/footer switcher maps the current pathname through `localizedPath()`, so navigation survives a locale change mid-flow (`/work/planum-erp` ↔ `/ar/work/planum-erp`). It uses `usePathname()` only, so **query strings and hashes are dropped** on switch.
- OG locales: `en_US` / `ar_EG` — Arabic is Egypt-first, matching the Cairo business hours.

---

## 5. Design System

### Tokens (`src/app/globals.css:10-37`)

| Token | Hex | Role |
|---|---|---|
| `--color-void` | `#0b0c0e` | dark obsidian canvas / page bg |
| `--color-surface` | `#101114` | elevated panels |
| `--color-surface-2` | `#16181d` | cards on cards |
| `--color-graphite` | `#23262c` | hairlines, dividers |
| `--color-graphite-2` | `#2e3138` | stronger borders |
| `--color-bronze` | `#c59b6d` | primary accent — CTAs, active states, wing nodes |
| `--color-bronze-light` | `#d4b483` | brightened accent — hovers, highlights |
| `--color-white` | `#f4f5f7` | primary text (**not** `#ffffff`) |
| `--color-silver` | `#c6cad1` | secondary text |
| `--color-silver-2` | `#9aa0a9` | tertiary |
| `--color-muted` | `#6f757e` | quaternary / labels |

Fonts: `--font-display`/`--font-sans` → Space Grotesk / Inter (EN) or IBM Plex Sans Arabic (AR); `--font-mono` → JetBrains Mono in **both** locales (never swapped — technical labels and numerals stay LTR). The same bronze hexes are hardcoded a second time as `NODE`/`NODE_HOT` in `WolfMark.tsx` because SVG `fill`/`stroke` props take literals.

### Utilities

`svg-center` (SVG self-centering transform), `facet-cut` / `facet-cut-sm` (14px/8px angular clip-path — the low-poly wolf-facet motif), `grid-lines` (72px hairline backdrop), `dot-grid` (28px node field), `text-silver-gradient`, `fade-x` (**defined but unused**).

### RTL typography — the rules that matter

1. `[dir="rtl"] { --font-display / --font-sans: var(--font-arabic) }` — Plex Arabic takes over display *and* body type (`globals.css:82-85`).
2. `[dir="rtl"] [class*="tracking-"] { letter-spacing: normal !important; }` — **Arabic is a cursive script and positive tracking breaks glyph joins**, making words look broken. Unlayered on purpose so it beats Tailwind's utilities layer. ⚠️ It matches **any** element whose class attribute contains a `tracking-` substring — including `tracking-tight` — so a new `tracking-*` utility silently no-ops in Arabic.
3. `[dir="rtl"] body { line-height: 1.7 }` — Arabic ascenders/descenders need more leading.
4. **Numerals:** `MetricValue` (`src/components/ui/MetricValue.tsx`) splits a string on `NUMERIC_RUN` and wraps each numeric run in `<span dir="ltr" className="font-mono">`. **Without it**, `< 20 ثانية` renders as `20 >` (the operator jumps sides under the Unicode bidi algorithm) and `15,600+` loses LTR grouping. Used in Stats, CaseStudyCard and both case-study detail pages. The same isolation is applied ad hoc to the brand X, email links and process step numerals.
5. Logical properties everywhere direction matters: `text-start`/`text-end`, `ms-`/`me-`/`ps-`/`pe-`, `border-s`, `start-0`, `-end-px`. Directional arrows flip with `rtl:rotate-180`; hover slides use `group-hover:translate-x-1 rtl:group-hover:-translate-x-1`. The Process watermark uses `left-1/2 -translate-x-1/2` — both physical, so it stays correctly centered in RTL; do not "fix" half of it.

### Accessibility (verified)

- White `:focus-visible` ring, never bronze. Skip link in both layouts.
- Wolf wing nodes: `<svg role="group">` containing six `role="button" tabIndex={0} aria-label aria-pressed` nodes with pointer, click and focus handlers — fully keyboard-operable. No roving-tabindex/arrow-key group though: six consecutive tab stops.
- Language switcher carries `hrefLang` + `aria-label` on desktop; **the mobile copy has `hrefLang` but no `aria-label`**.
- Brand images have alt text; decorative wolves are `alt=""` inside `aria-hidden` parents.
- Reduced motion in **three** independent layers: CSS media query, `MotionConfig reducedMotion="user"`, and component-level `useReducedMotion()` (Reveal falls back to a static element; WolfMark drops tilt, entrance, float and scanline).
- Form fields have `<label htmlFor>` wired to input ids. Gaps: service toggles convey selection by **colour only** (no `aria-pressed`), and validation messages are plain `<p>` with no `role="alert"`.

**Deliberate treatments — do NOT report as bugs:** the Process watermark wolf (`opacity-[0.04]` + `grayscale`), the contact-page sidebar wolf accent (`opacity-[0.35]` + `grayscale`), the oversized ghost service index, the ambient glow/dot fields. There is no light theme — dark-first is a product decision.

---

## 6. Content Architecture — the Single Edit Surface

Three layers; **no component code needs to change** to update any of them:

1. **`src/content/site.ts`** — contact (email `me@wizlogix.tech`, WhatsApp `201119854494`, Linktree `https://linktr.ee/wiz.lgx`), socials. `whatsappLink()` and `contactReady` derive from it, so clearing a value degrades to a "coming soon" state rather than a broken link.
2. **`src/dictionaries/en.ts`**, mirrored key-for-key by **`ar.ts`** — all translatable copy, including the stats band, nav labels and hours. The `Dictionary` type is widened from `en` and `ar` is `satisfies`-checked, so a **missing or extra Arabic key fails the type check**.
3. **`src/content/case-studies.ts`** — `en` and `ar` arrays; `caseStudySlugs`, `caseStudiesFor(locale)`, `getCaseStudy(slug, locale)`, `featuredCaseStudies(locale)`.

### ⚠️ Live vs. dead config in `site.ts` — verified by grep

`site.stats`, `site.nav`, `site.description`, `site.tagline`, `site.domain` and `site.contact.hours` are **never rendered**. The stats band reads `dict.stats.items`; nav comes from `navItems()` built on `dict.nav`; the footer description reads `dict.meta.description`; hours read `dict.contact.hours`. Only `site.name`, `site.url`, `site.contact.email`, `site.contact.linkHub` and `site.socials` are actually consumed.

Consequences:
- **Editing `site.ts` → `stats` does nothing.** The header comment there claims "no code changes needed anywhere else" for stats/hours/nav — that is wrong. The README guidance was corrected during handoff prep.
- The four stat values exist in **both** dictionaries plus a dead copy in `site.ts` — change both dicts and treat the `site.ts` copy as a decoy.
- `contact.email` is duplicated a third time as the hardcoded `cta.secondary` in **both** dictionaries. Change the inbox and the CTA bands keep advertising the old one. (Note `cta.secondary` is itself dead — nothing renders it.)
- `site.description` and `en.ts` `meta.description` had **drifted apart**: `site.ts` used the current three-pillar wording while `en.ts` still said "AI solutions, business development, web & app engineering." **Fixed during handoff prep** — EN now matches the pillars and the Arabic wording.

### Case-study contract (add one = six places)

An entry in **both** the `en` and `ar` arrays of `case-studies.ts`, an MDX story in `case-studies/` and `case-studies/ar/`, and one import + branch per slug per locale in `case-study-bodies.tsx`. The `slug` must be byte-identical everywhere or the detail page renders **title and metrics with an empty body**, silently (`return null` for an unknown slug). Branches are **static** — required by `cacheComponents`, because a runtime-keyed lookup would be uncacheable request-time data and break prerendering.

⚠️ Unlike the dictionaries, **nothing enforces slug parity** between the `en` and `ar` arrays. Add to `en` only and `caseStudySlugs` (derived from `en`) makes the sitemap advertise a `/ar/work/<slug>` that 404s.

---

## 7. Brand Assets

| File | Used for | Notes |
|---|---|---|
| `public/brand/x-logo.png` | Header brand mark (44px tile) + favicon source | 278 KB, 1200×1200 RGBA. **Rename history:** arrived as `x logo.png` — the space broke Next's image optimizer (404), so it was renamed **`x-logo.png`**. Never reintroduce spaces in `public/` paths. |
| `public/brand/x-favicon.png` | `<link rel="icon">` + `apple-touch-icon` (`?v=1`) | 72 KB, 512×512 tight crop — the X fills only ~70% of the 1200² canvas, so the uncropped file renders tiny in a tab. Regenerate: `python3 scripts/build-x-favicon.py` (auto-detects the artwork's alpha bbox, crops with a 6% margin, re-composes on `#0B0C0E`). Bump `?v=` after any swap. |
| `public/brand/wolf-logo-transparent.png` | Hero `WolfMark`, About, Contact sidebar, Process watermark | 857 KB, winged-wolf emblem, alpha-trimmed |
| `public/brand/wolf-wordmark-transparent.png` | Footer brand block, About lockup, **JSON-LD `logo`** | 917 KB, wolf + WIZLOGIX lockup, 600×600 |

**Client rule (still enforced):** never inspect/edit/derive the PNG/JPG assets by hand — they are client-supplied finals. The only script that writes into `public/brand/` is `scripts/build-x-favicon.py`, which *reads* `x-logo.png` and writes a new favicon file. `clean-wolf.py` and `extract-final-logo.py` are historical, already-applied transforms — running `extract-final-logo.py` would **reintroduce** the stale wolf `favicon.png`. Client originals live in `final logos/` (a tracked directory whose name contains a space).

**Dead assets:** `public/favicon.png` (147 KB, wolf — referenced nowhere; it is *not* an auto-favicon, only `src/app/favicon.ico` or `public/favicon.ico` are conventions) and `public/{next,vercel,file,window,globe}.svg` (create-next-app leftovers).

**Payload note:** the two ~900 KB wolf PNGs are served through `next/image` with no custom image config, and are the dominant payload on first paint. No `images` config block exists in `next.config.ts`.

**`src/app/favicon.ico` was deliberately deleted** (commit `e9f74c0`) because the file convention auto-emitted a competing `<link rel="icon">` and left two icon sources. Icons now come **only** from `metadata.icons` in both layouts. Do not "restore" it.

---

## 8. Build / Run / Test Commands + Verification Evidence

```bash
cd /home/wiz/wizlogix
npm run dev                         # → http://localhost:3001
npm run lint                        # eslint — MUST stay 0 errors / 0 warnings
npm run build                       # production build — must stay clean
npx tsc --noEmit                    # typecheck (build runs it too)
PORT=3020 npx next start -p 3020    # serve a build for route/HTML checks
python3 scripts/build-x-favicon.py  # regenerate public/brand/x-favicon.png (then bump ?v=)
```

**Verification evidence — 2026-12-01** (all commands actually run):

- `npm run lint` → exit 0, zero output.
- `npx tsc --noEmit` → exit 0, no output.
- `npm run build` → `✓ Compiled successfully`, TypeScript clean, **`Generating static pages using 11 workers (23/23)`**. Only `/api/contact` and `/sitemap.xml` dynamic; the three slugs per locale fully static; generic `/work/[slug]` shells Partial Prerender.
- Rendered-HTML checks on both locales: `<html lang/dir>` correct; canonical + `en`/`ar`/`x-default` hreflang present on every page; `og:locale` `en_US`/`ar_EG`; full OpenGraph block incl. `og:image`; per-page `twitter:` cards; JSON-LD `logo` now resolves **200** (was 404); `sitemap.xml` 16 URLs with `alternates.languages`; `robots.txt` → `https://www.wizlogix.tech/sitemap.xml`; the Arabic form's `formSteps` payload shows `["message"]` on step 2 and `["name","email"]` on step 4.

Browser tooling used previously lived in `/tmp/opencode` (ephemeral): Playwright scripts via cached Chromium at `~/.cache/ms-playwright/chromium-1234`. `fullPage` screenshots are unreliable with scroll-reveal animations — use a tall viewport.

---

## 9. SEO & Sharing Surface

- **Single source:** `src/lib/seo.ts`. `absoluteUrl()` always yields the **www** host with **no trailing slash**; `languageAlternates()` emits exactly three keys — `en`, `ar`, `x-default` (pointing at English).
- Every page (EN and AR) emits the full language set, so both locales' pages carry canonical + alternates. Case studies use `ogType: "article"`.
- **Next does NOT merge `openGraph` per-key** — a page-level block *replaces* the layout's (documented at `node_modules/next/dist/docs/…/generate-metadata.md`: nested fields such as `openGraph` are overwritten by the last segment to define them). That is why `openGraphBlock()` always emits the complete set, and why **`twitter` must also be emitted per page** rather than inherited.
- `metadataBase: new URL(site.url)` is set in both root layouts — there is no shared root layout.
- Favicons: `/brand/x-favicon.png?v=1` for both `icon` and `apple-touch-icon`, in both layouts.
- `sitemap.ts` = 5 base pages + 3 slugs, × 2 locales = **16 entries**, each carrying `alternates.languages`.
- Host/trailing-slash is consistent: no `trailingSlash` setting (Next default), `absoluteUrl` strips a trailing slash, robots appends `/sitemap.xml` directly.
- OG gaps: `og:image` is a single English wolf card shared by `/ar`; no `og:image:alt`; no `openGraph.alternateLocale`; Organization JSON-LD `url` is always the EN root even on `/ar` (acceptable for a site-wide entity).

---

## 10. Known Limitations & Open Items

**Launch blockers**

1. 🔴 **The contact form delivers nothing and reports success unconditionally.** `src/app/api/contact/route.ts:35-49` only validates and `console.log`s — on serverless hosting that log is ephemeral, so **briefs are lost, not "captured"** as the comment claims. `ContactForm.tsx`'s `onSubmit` wraps the fetch in a `try/catch` that never checks `res.ok` and swallows network failures, so a 400 or 500 renders the same "Received." screen as a success — and the success copy promises a reply within one business day. This is the site's entire conversion path. Wire the Resend snippet already in the file (or a webhook to n8n) **and** make the client check `res.ok` and surface failure.
2. **Not deployed.** See §12.

**Fixed during handoff preparation** (all verified in rendered HTML)

- 🔴 **Arabic form dead-end** — the brief textarea sits on AR step 2 but was validated only on AR step 4, where it isn't rendered; because the last step bypassed the step-validation path, an empty brief blocked submit with an error displayed under an off-screen textarea — a silent no-op button. Fixed: AR step 2 now validates `["message"]`, AR step 4 `["name","email"]`, and **the last step now runs its own declared validation before submitting** (the final step's `validate` array was previously dead config in *both* locales).
- 🟡 **JSON-LD `logo` was a 404** in both layouts (`/brand/wolf-wordmark.png` does not exist) → now `/brand/wolf-wordmark-transparent.png`, verified 200.
- 🟡 **No per-page Twitter cards** — pages emitted `openGraph` but not `twitter`, so every share showed the generic site title. `pageMetadata`/`homeMetadata` now emit a `twitter` block.
- 🟡 **EN/AR description drift** — `en.ts` `meta.description` still used the retired three-discipline wording. Now aligned with the pillars and the Arabic copy.

**Known content gaps**

3. **Share card is English-only.** `public/og.png` is wolf art with English copy and both locales reference it, so `/ar` pages with `og:locale: ar_EG` show an English card. Recommend adding `public/og-ar.png` (Arabic tagline `تفكير استراتيجي. تنفيذ منهجي.`) and making `openGraphBlock`'s image locale-aware. 1200×630 is already ideal for WhatsApp/LinkedIn.
4. **Arabic page descriptions are generic** — `ar/about`, `ar/work`, `ar/services`, `ar/contact` all fall back to `dict.meta.description` instead of localized per-page copy like English has.
5. **`og:title` duplicates the brand for Arabic** — `openGraphBlock` always appends `— ${site.name}`, so AR reads `عن Wiz Logix — Wiz Logix`.
6. **`sameAs` is an empty array** in the JSON-LD (all socials are `""`); consider omitting the key when empty.
7. **Social links** are intentionally empty strings (rendered hidden) until the client's accounts exist.
8. **Arabic collects no budget** — no AR step lists the budget chips, so `ar.ts` budget options are unreachable and Arabic briefs silently lack the budget signal English briefs carry. `common.backToTop`, `common.minutesRead`, `featuredWork.metricsLabel`, `work.empty`, `work.challengeLabel`, `work.approachLabel`, `work.outcomeLabel` and `contact.pendingNote` are defined in both dictionaries but referenced nowhere (dead keys; `contact.pendingNote` is gated behind `contactReady`, permanently true).

**Accessibility / RTL nits**

9. `quiet` Button underline uses physical `after:left-0` (`ui/Button.tsx`) — grows from the physical left edge on Arabic pages too; should be `after:start-0`.
10. Header scroll-progress uses physical `origin-left` — cosmetic RTL mismatch.
11. Contact-form service toggles convey selection by colour only (no `aria-pressed`); validation messages have no `role="alert"`.
12. Mobile language switcher has `hrefLang` but no `aria-label`.
13. WolfMark's six nodes are six consecutive tab stops with no roving tabindex/arrow-key group.
14. `fade-x` utility and `--animate-drift-slow` are defined but unused.
15. Hardcoded English placeholders ("Alex Carter", "Acme Inc.", "alex@acme.com", "+20 111 985 4494") render inside the Arabic flow.
16. Arabic sector names render in JetBrains Mono (which has no Arabic glyphs) inside the mono/uppercase context on case-study cards — fallback glyphs, cosmetic.

---

## 11. Environment Quirks (read before debugging)

1. **Port 3000 is occupied by a self-hosted Gitea instance** — `ss -ltnp | grep :3000` shows no PID (not your process), and `curl` returns `HTTP/1.1 200` with `<title>Installation - Gitea…</title>`. **Do not try to kill whatever is on 3000.** `npm run dev` therefore lands on **3001** (verified). An `n8n` instance also runs here (port 5678) and a Python service on 8080.
2. **An unrelated `next-server` (v16.4.6) runs on port 20128** (`307 → /dashboard`, `PWD=/home/wiz`) — a production server for a *different* project, on a *different* Next version. Don't confuse it with a wizlogix server.
3. **Never run `npm run build` while `next start`/`next dev` serves the same dir** — they share `.next/` and the build clobbers it. Kill the server first (`ss -ltnp | grep :3001` → kill the pid).
4. **Never run `npm install`** for this project unless explicitly asked.
5. **Stale `.next` is the first suspect for type errors.** `tsconfig.json` includes *both* `.next/types/**` and `.next/dev/types/**`, and the two disagree on which route handlers exist. With `skipLibCheck: true` (the repo default) both `tsc --noEmit` and the build pass. Turning `skipLibCheck` **off** produces ~6 duplicate-identifier errors from Next's own generated globals — that is not a broken repo. The cure for any `LayoutProps`/`RouteContext` error that doesn't map to a real file is `rm -rf .next` (and `.next/dev` is safe to delete; `next dev` regenerates it).
6. **`~/.npmrc` contains `allow-scripts=9router`** — a trusted-dependency allow-list restricted to a single globally-installed package named `9router`. Any fresh `npm install`/`npm ci` on this machine will refuse postinstall scripts for every dependency not named `9router`. The tree is already installed so this doesn't affect the commands here, but a fresh install or an inherited CI environment will hit it. `fetch-timeout=600000` means a hung registry looks like a 10-minute hang, not an error. **Do not edit the user's global `~/.npmrc`.**
7. `tsconfig.tsbuildinfo` (ignored, `incremental: true`) is updated by every `tsc` run and can make a later run skip work; it is not a substitute for a clean build.
8. No `.nvmrc` or `engines` field pins the Node version across machines.

---

## 12. Deploy, Domain & Environment Variables — and why it isn't live yet

### 🔴 The domain is currently dark (verified 2026-12-01)

| Check | Result |
|---|---|
| `dig A wizlogix.tech` | **no A record** |
| `dig www.wizlogix.tech` | **NXDOMAIN** |
| `curl https://www.wizlogix.tech/` | Could not resolve host |
| Vercel edge cert for `www.wizlogix.tech` | **exists**, Let's Encrypt, valid **2026-11-17 → 2027-02-15** |
| Vercel edge cert for the apex | exists, same window |
| `curl -H "Host: www.wizlogix.tech" http://76.76.21.21/` | `308` → Vercel (the IP is still live) |
| `curl -H "Host: unknown.example" http://76.76.21.21/` | `404 DEPLOYMENT_NOT_FOUND` (control test) |
| Authoritative NS | `tech-domains.{earth,venus,mars,mercury}.orderbox-dns.com` (registrar DNS, not Vercel DNS) |
| MX / TXT | `mx1/mx2.titan.email` · `v=spf1 include:spf.titan.email ~all` |

**Both hostnames were added to a Vercel project and validated on 2026-11-17, and the DNS records have since been removed or lost.** Certs expire 2027-02-15, so there is roughly a 10-week window before re-validation is needed. **Restoring DNS is the single most urgent action item on this project.**

### Deploy facts

- **Target:** Vercel. **No CI/CD config exists anywhere** — no `.github/workflows`, no `vercel.json`, no `netlify.toml`, no `.vercel` link dir. Deploy is dashboard/CLI or Git-import driven, not pipeline driven.
- **Build requirements:** `next build`, serve with `next start` (defaults to port 3000). `package-lock.json` is present → `npm install` on Vercel. `next.config.ts` is load-bearing and must ship as-is. **`next/font/google` requires outbound network to fonts.googleapis.com at build time** — Vercel has it; an offline/air-gapped build would fail.
- **Node version:** `next` declares `engines.node >=20.9.0`, but this project has **no `engines` field and no `.nvmrc`**, so Vercel falls back to its account default (**26.x for a new project**) while everything was developed and tested on **22.22.3**. **Pin 22.x** (project settings or `engines`).
- **Env vars:** **none are required** to build or run. Grep finds exactly 3 `process.env`/`NEXT_PUBLIC` hits, all inside the comment block in `src/app/api/contact/route.ts`. Once delivery is wired: `RESEND_API_KEY` + `CONTACT_EMAIL`, or `CONTACT_WEBHOOK_URL`.
- **Static vs dynamic (verified from the built `.next` + a served build):** 18 prerendered HTML pages (both locales' 8 content routes + `_not-found`/`_global-error`), `/robots.txt` prerendered, and `/api/contact` + `/sitemap.xml` request-time functions (the sitemap calls `new Date()`). `/work/[slug]` and `/ar/work/[slug]` are `PARTIALLY_STATIC` / `compute: "blocking"`. Trailing-slash URLs (`/ar/`, `/work/`) 308-redirect to the no-slash form.

### Deploy runbook
1. `npx vercel` (first) → `npx vercel --prod` (subsequent).
2. **Restore DNS** — copy the *current* project-specific records from Vercel → Settings → Domains (or `vercel domains verify`). The README's `cname.vercel-dns.com` is **stale**: Vercel now issues a unique per-project CNAME target. `A → 76.76.21.21` for the apex is still the documented IP.
3. Add **both** hostnames, then redirect `wizlogix.tech` → `www.wizlogix.tech` (Vercel recommends exactly this shape, matching `site.url`).
4. Set **Node 22.x** in project settings.
5. Add env vars once delivery is wired.

### Post-deploy verification checklist
**Health & DNS:** `vercel domains verify` passes for both hostnames; `vercel certs list` shows both; `dig +short CNAME www` matches the dashboard value; `curl -I http://wizlogix.tech/` → `308` to the www HTTPS host; `curl -I https://www.wizlogix.tech/` → `200`; MX/SPF unchanged.
**Route matrix (both locales, expect 200):** `/` · `/about` · `/services` · `/contact` · `/work` · `/work/{planum-erp,ai-lead-growth-engine,ops-bi-command-center}` and the same 8 under `/ar/`. Plus `/ar/` → 308 → `/ar`.
**HTML assertions:** `lang`/`dir` per locale; canonical on the `www` host; the three hreflang alternates; favicon link + its asset returning 200; complete `og:` block; Organization JSON-LD with a **200** `logo`.
**Arabic-specific:** Plex Arabic actually renders (not a fallback); Arabic MDX bodies present, not the English fallback; switcher carries `hrefLang`; Latin/numeric blocks keep `dir="ltr"`.
**SEO files:** `robots.txt` exact body; `sitemap.xml` 16 entries, each with the three `<xhtml:link rel="alternate">`.
**Contact form:** POST returns `{"ok":true}` and the brief appears in the runtime logs — and eventually in the inbox `me@wizlogix.tech` once a provider is wired. `GET /api/contact` → `405`.

### Deploy risks specific to this project
- **Contact form is a silent no-op** (§10) — no user-visible failure path.
- **Node drift** — pin 22.x.
- **Cold-request soft-404 on unknown `/work/<slug>`.** Reproduced on two fresh `next start` instances: the *first* request to an unknown slug returns **HTTP 200** with `x-nextjs-postponed` and `Cache-Control: private, no-store` and a near-empty body; warm requests return a proper 404 + `noindex`. On a multi-instance edge this can serve a crawlable 200 soft-404 for junk URLs. **Mitigation:** a middleware/edge guard. Note `dynamicParams = false` cannot be used here — it is rejected when `cacheComponents` is enabled (verified; the constraint is documented in both `[slug]` page files).
- **Cold `200` bodies are `private, no-cache, no-store`** — do not treat a smoke-test 200 as proof of a cached/prerendered page.
- **~900 KB unoptimized PNGs on the critical path.** No `next/image` anywhere; the wolf emblem and wordmark are delivered as-is, and EN/AR home HTML is 115/124 KB before assets. Expect poor LCP on mobile. Converting to `next/image` is the fix (it changes markup, so it needs its own deploy + visual check).
- **Favicon hard-caching** — `?v=1` is the only cache-buster and the filename never changes; any swap **must** bump it or returning visitors keep the old icon indefinitely.
- **Two root layouts** — non-default shape. Any future root-level file (`not-found.tsx`, `error.tsx`, middleware) must be locale-neutral at `src/app/` or it becomes a second, untranslated 404. There is **no middleware at all** — no apex→www redirect from the app and no locale negotiation; those depend entirely on Vercel's domain settings.
- **MDX in non-app directories** — works today, but any `.mdx` accidentally dropped into `src/app/**` becomes a routable page.
- `/sitemap.xml` and `/api/contact` invoke a function per request, so the site is not a pure static export.
- `AGENTS.md` is regenerated by `next dev`, so a workspace that has run dev may show it as uncommitted. Harmless, but don't let it block a deploy gate.

---

## 13. Git State

```
c1d2b21  feat: add full Arabic (RTL) locale alongside English, bilingual sitemap + hreflang
e9f74c0  feat: swap brand marks to the X logo, tighten favicon, refresh About/Footer
14007fd  feat: finalize Wiz Logix brand, winged mark, Planum case study, and contact config
```

Repo hygiene: `.gitignore` covers `/node_modules`, `/.next/`, `*.tsbuildinfo`, `next-env.d.ts`, `.env*`. The stale `HANDOFF.md` is removed in favour of this file; on this Linux box that is staged as a delete + add rather than a rename. `.next/dev` is untracked and never shared.

`AGENTS.md` is auto-managed by `next dev` — it re-adds its `nextjs-agent-rules` block if removed, so expect that uncommitted change after any dev run; commit it with your work.

---

## 14. Appendix A — "Where do I change X?"

| Task | File |
|---|---|
| Email address | `src/content/site.ts` → `contact.email` |
| WhatsApp number | `src/content/site.ts` → `contact.whatsappNumber` |
| Linktree hub | `src/content/site.ts` → `contact.linkHub` |
| Business hours (EN + AR) | `src/dictionaries/en.ts` + `ar.ts` → `contact.hours` |
| Stats band (all 4 values) | `src/dictionaries/en.ts` + `ar.ts` → `stats.items` |
| Nav labels / hrefs | `src/lib/i18n.ts` → `navItems()` (a fixed 4-item list — a 5th item means editing this function, not just the dict) |
| Add a case study | §6 — six places, both locales |
| A home headline | `src/dictionaries/en.ts` + `ar.ts` → `hero.*` |
| The 3 service pillars | `src/dictionaries/en.ts` + `ar.ts` → `services.items` |
| Contact form steps | `src/dictionaries/en.ts` + `ar.ts` → `contact.formSteps` |
| Colours / fonts | `src/app/globals.css` → `@theme` |
| Favicon | `python3 scripts/build-x-favicon.py`, then bump `?v=` in both layouts |
| OG share card | `public/og.png` — three references: both layouts' `openGraph.images`/`twitter.images`, and `seo.ts` |

---

## 15. Appendix B — Vocabulary map (EN ↔ AR)

Canonical terms so Arabic copy stays consistent rather than translated ad hoc:

| EN | AR |
|---|---|
| Strategic Thinking. Systematic Execution. | تفكير استراتيجي. تنفيذ منهجي. |
| AI Systems & Custom Software | أنظمة الذكاء الاصطناعي والبرمجيات المخصصة |
| Marketing & Growth Engineering | هندسة التسويق والنمو |
| Data & Workflow Automation | أتمتة البيانات وسير العمل |
| Start a project | ابدأ مشروعك |
| Work | أعمالنا |
| Services | خدماتنا |
| About | عن الاستوديو |
| Contact | تواصل معنا |

`dir="ltr"` exceptions (brand lockup, numerals, Latin email/domain): the tagline lockup, the X mark, `me@wizlogix.tech`, `wizlogix.tech`, and every metric numeral.

---

## 16. Appendix C — Drift checklist (edit-together map)

**New dictionary key → 2 files, 1 trap**
1. `src/dictionaries/en.ts`
2. `src/dictionaries/ar.ts`
- Trap: **keys are compile-enforced; array lengths are not.** After editing any array (`services.items`, `stats.items`, `wolf.nodes`, `process.*.steps`, `about.values`, `formSteps`) re-check the hardcoded grids: `Stats.tsx` assumes **4** stats, `CaseStudyCard` assumes **3** metrics, `WolfMark` indexes **6** labels (a shorter array yields `undefined` and `text.length` throws — a white screen, not a graceful gap).

**New case study → 5 edits**
1. `case-studies.ts` `en[]`
2. `case-studies.ts` `ar[]` — **slug must match by hand; nothing enforces it**
3. `case-studies/<slug>.mdx` (EN body)
4. `case-studies/ar/<slug>.mdx` (AR body)
5. `case-study-bodies.tsx` — import + **one branch per locale**. Forget either branch → the page renders with an empty body, no error.
- The sitemap picks up EN slugs only, so an EN-only entry advertises a 404ing `/ar/work/<slug>`.

**New page → 2 mirrored routes + registry**
1. `src/app/(en)/<route>/page.tsx`
2. `src/app/ar/<route>/page.tsx` — full mirror; `locale = "ar" as const`, `route()` for links, `pageMetadata()` for hreflang
3. Add to `src/app/sitemap.ts` `pages[]` (EN path only; the sitemap fans out both locales)
4. Nav needs a new `dict.nav` key in both dictionaries **and** an edit to `navItems()` in `i18n.ts`

**Copy that lives in two places even though it looks like one**
- Stats band: `en.ts` + `ar.ts` only — `site.ts` is a decoy
- Hours: `en.ts` + `ar.ts` only — `site.ts` is a decoy
- Nav labels: `en.ts` + `ar.ts` only — `site.ts` is a decoy
- Contact email: `site.ts` **plus** the hardcoded `cta.secondary` in both dictionaries (itself dead)

**Brand asset swap**
- Update `icons` in both layouts and bump `?v=`
- Regenerate `og.png` — three references
- Fix the JSON-LD `logo` path in both layouts

**Wiring the contact form means touching both layers**
- Implement delivery in `src/app/api/contact/route.ts` (ready-made TODOs at lines 18-32), **and** make `ContactForm` check `res.ok` and surface failure — today the UI cannot represent anything except success.

---

**Secrets:** none — no credentials, API keys, or tokens exist anywhere in this project. The contact API route deliberately has no key baked in; delivery wiring is a documented TODO and env-var driven.