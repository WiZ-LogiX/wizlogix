# HANDOFF — Wizlogix Agency Website

**Created:** 2026-11-11 · **Project:** `/home/wiz/wizlogix` · **Status:** Feature-complete, verified, awaiting user content + deploy

---

## 1. Project Goal

Build the agency website for **Wizlogix** — a dark-first, pure-monochrome site built around the client's low-poly wolf emblem.

- **Positioning (client-approved):** *"Strategic Thinking. Systematic Execution."* — doubles as the site's two-phase process narrative.
- **Services:** Automation & AI Solutions ∥ Business Development (co-leads), then Web & App Development.
- **Audience:** startups, SMBs/local businesses, SaaS/tech, e-commerce.
- **Site priorities (client-set, in order):** showcase work → build authority → present services → generate leads.
- **Constraints chosen by client:** premium/dark (option 3), Next.js stack, pure monochrome (no accent color), balanced motion, English now with Arabic/RTL later, **no public pricing**, **domain: wizlogix.tech**.
- **Lead capture:** 4-step qualifying form routed to email + WhatsApp.

## 2. Tech Stack

| Layer | Choice |
|---|---|
| Framework | **Next.js 16.4.5** (App Router, Turbopack, `cacheComponents`, `partialPrefetching`) |
| UI | React 19.3, TypeScript 5, **Tailwind CSS v4** (CSS-first `@theme` tokens in `globals.css`) |
| Animation | framer-motion (scroll reveals, hero constellation, mobile menu, header progress bar; `MotionConfig reducedMotion="user"`) |
| Forms | react-hook-form + zod (`zodResolver`), `useWatch` |
| Content | **MDX** via `@next/mdx` (curried `withMDX()(config)` plugin — NOT `createMDX`) |
| Fonts | next/font/google: Space Grotesk (display), Inter (body), JetBrains Mono (labels) |
| Deploy target | Vercel + domain `wizlogix.tech` |
| Node | v22.22.3 / npm 11.17 |

## 3. Important Folder Structure

```
/home/wiz/wizlogix/
├── src/
│   ├── app/
│   │   ├── globals.css              # DESIGN SYSTEM — tokens, utilities (facet-cut, dot-grid, keyframes)
│   │   ├── layout.tsx               # fonts, metadata, JSON-LD, Header/Footer shell
│   │   ├── page.tsx                 # Home (composes 6 sections)
│   │   ├── work/page.tsx            # Work index (ledger list)
│   │   ├── work/[slug]/page.tsx     # case study detail + generateStaticParams/Metadata
│   │   ├── services/ about/ contact/
│   │   ├── api/contact/route.ts     # form intake — STUB, email delivery TODO inside
│   │   ├── sitemap.ts, robots.ts, not-found.tsx
│   │   └── mdx-components.tsx (at src/ root)
│   ├── components/
│   │   ├── layout/                  # Header (scroll state, progress bar, mobile overlay), Footer
│   │   ├── sections/                # Hero, WolfMark (signature hero animation), Services,
│   │   │                            #   FeaturedWork, Process, Stats, CtaBand
│   │   ├── contact/ContactForm.tsx  # 4-step qualifying form
│   │   └── ui/                      # Button/ButtonLink, Reveal, SectionLabel, CaseStudyCard
│   ├── content/
│   │   ├── site.ts                  # ★ EDIT ME: email, WhatsApp, hours, stats, socials
│   │   ├── case-studies.ts          # ★ EDIT ME: case study registry (PLACEHOLDER data)
│   │   ├── case-study-bodies.tsx    # MDX slug→component map (static branches — keep in sync!)
│   │   └── case-studies/*.mdx       # ★ EDIT ME: long-form stories (PLACEHOLDER)
│   ├── dictionaries/en.ts           # ★ EDIT ME: all UI copy
│   └── lib/i18n.ts                  # locale plumbing (ar-ready, dirs map prepared)
├── public/
│   ├── brand/wolf-logo-transparent.png      # wolf emblem (transparent, 464×503)
│   ├── brand/wolf-wordmark-transparent.png  # wolf + WIZLOGIX (600×600, header/footer)
│   └── favicon.png, og.png (1200×630, PIL-generated)
├── README.md                        # user-facing: edit guide, deploy + DNS steps
└── next.config.ts                   # withMDX, turbopack root + tailwind loader rule
```

**Source assets (originals):** `/home/wiz/Downloads/Untitled design.png` (wolf on #1A1A1A, 1920×1080) and `/home/wiz/Downloads/Your paragraph text.png` (wolf+wordmark, 600×600). Transparent versions were derived via Python (PIL + scipy connected-component floodfill; python env had `--break-system-packages` installs of numpy/scipy).

## 4. Completed Features (all verified in production build + browser)

- **Home:** animated wolf/constellation hero (SVG hexagon draws itself in, node pulses, orbit ring, scanline, pointer-parallax tilt; coordinates rounded to 3dp to fix a hydration mismatch), services pillars, featured work cards with metrics, 2-phase process with ghost wolf watermark, stats band, CTA band.
- **Work index + 3 case-study detail pages** (MDX bodies, metric bands, sticky sidebar, next-study flow).
- **Services page** with 3 engagement models; **About** with wolf philosophy + 4 principles.
- **Contact:** 4-step qualifying form — validation per step (incl. manual services guard), email/WhatsApp pending-state UI, success panel. **Fully tested via Playwright: all steps, back-nav, validation, submission — zero console errors.**
- **Chrome:** Header (scroll blur, progress bar, full-screen mobile menu — tested), Footer with contact-ready conditional rendering.
- **SEO/ops:** metadata + OG + twitter cards, `sitemap.xml`, `robots.txt`, Organization JSON-LD, favicon/OG assets — all pointing at `wizlogix.tech`.
- **i18n-ready:** all copy in `dictionaries/en.ts`; `locales`/`dirs` maps prepared for `ar` (RTL).
- **Repo:** git initialized (branch `main`), initial commit, clean tree. ESLint `--max-warnings=0` clean; `next build` clean (15 routes, all static).

## 5. Latest Changes

- **Stripped the constellation baked into the logo assets** (latest work): the wolf PNG arrived with a hexagon node-network rendered into the art itself, which conflicted with the hero's animated SVG constellation. Rebuilt `wolf-logo-transparent.png` (wolf head only, 366×469) and `wolf-wordmark-transparent.png` (wolf head + WIZLOGIX letters) via `scripts/clean-wolf.py`, which removes outer + enclosed background pockets, then removes the ring by isolating the wolf's thick core (erosion), rebuilding the silhouette (dilation), and dropping ring fragments over the fur. Also removed an enclosed-background fill (#1A1A1A) that the *original* transparency extraction had left opaque — invisible on dark bg but it connected everything and blocked separation. Regenerated `favicon.png`/`og.png`; wolf display size in the hero reduced 86% → 74% for ring breathing room.
- Fixed form step-1 validation: `register("services")` side-effect call doesn't register the field in RHF → added explicit `servicesError` state guard (validated by re-running `form-test.js`).
- Fixed hydration mismatch in `WolfMark` (SSR/client float precision) by rounding constellation coordinates.
- Fixed lint errors: static-component rule → rewrote `case-study-bodies.tsx` as `<CaseStudyBody slug>` with static branches; `not-found.tsx` `// ERROR 404` text → `{"// ERROR 404"}`; removed unused imports; `<img>` → `next/image` in About/Contact/Process; `watch()` → `useWatch()`.
- Added: Organization JSON-LD, README.md (edit/deploy guide), HANDOFF.md (this file).

## 6. Current Bugs

**None known.** All pages render; form, mobile menu, SEO endpoints verified; no console/page errors in the production build.

Environmental quirks to remember (not bugs):
- **Port 3000 is occupied** on this machine by another service → dev server runs on **3001** (`next dev` auto-selects).
- **npm install in this project requires** `--ignore-scripts --userconfig /dev/null` — the user's global `~/.npmrc` has a bad `allow-scripts=9router` entry that aborts project-scoped installs (error `EALLOWSCRIPTS`). Do not edit the user's global `.npmrc`.
- Don't run `next build` while `next start` is serving the same dir — it clobbered `.next` under a running server once and caused spurious 500s. Kill the server first (`fuser -k 3002/tcp`).

## 7. Run / Test Commands

```bash
cd /home/wiz/wizlogix
npm run dev      # → http://localhost:3001 (3000 is taken on this machine)
npm run build    # production build (clean)
npm run start    # PORT=3002 npm run start   # serve build for verification
npm run lint     # eslint (must stay warning-free)
```

Browser verification tooling used this session (lives in **/tmp/opencode**, not in the repo — may be wiped): `shoot.js` (Playwright screenshots via cached Chromium at `~/.cache/ms-playwright/chromium-1234`), `form-test.js` (4-step form walkthrough), `menu-test.js` (mobile menu). Note Playwright `fullPage` screenshots are unreliable with scroll-reveal animations — use a tall viewport instead.

## 8. Next Steps (for the next agent / the client)

**Client action items (blockers for launch):**
1. Replace 3 placeholder case studies in `case-studies.ts` + `.mdx` files (keep slugs in sync with `case-study-bodies.tsx`). README has the exact 3-step process.
2. Fill `site.contact.email` + `whatsappNumber` (+ `hours`), then wire real delivery in `api/contact/route.ts` (Resend snippet is already in the file).
3. Replace `—` stat placeholders in `site.ts`.
4. Deploy: `npx vercel --prod` + add domain (`A` → `76.76.21.21`, `CNAME www` → `cname.vercel-dns.com`).

**Possible follow-ups (not requested yet):** Arabic/RTL rollout via the prepared i18n layer; blog/Insights section for authority (was scoped as optional Phase 4).

---

**Secrets:** none — no credentials, API keys, or tokens exist anywhere in this project. The API route deliberately has no key baked in; Resend/webhook wiring is a documented TODO.
