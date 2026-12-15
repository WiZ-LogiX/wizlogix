# WIZLOGIX — Agency Website

**Strategic Thinking. Systematic Execution.**

Dark-first agency site built around the Wiz Logix winged-wolf emblem, with warm bronze-gold accents on primary CTAs, active form steps and hover borders. Next.js 16 + TypeScript + Tailwind v4.

---

## Quick start

```bash
npm run dev     # dev server → http://localhost:3000
npm run build   # production build
npm run start   # serve production build
npm run lint    # eslint
```

> **Note:** this machine already uses port 3000 for another service, so `npm run dev` will pick port 3001 automatically.

---

## Diagnostic delivery

A diagnostic submit is written to `.data/diagnostics.jsonl` and then queued in `.data/delivery/outbox.json`. Each lead gets two jobs, `owner-email` (Resend) and `crm-lead` (webhook), each with a stable idempotency key so a retry can never deliver twice. Set these environment variables to turn delivery on:

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Resend key; the owner email is sent through `https://api.resend.com` |
| `RESEND_FROM` | Verified sender, default `WIZNUX <hello@wiznux.xyz>` |
| `OWNER_EMAIL` | Inbox that receives the lead and the `.ics` invite |
| `CRM_WEBHOOK_URL` | POST target for the lead (Zapier/Make/HubSpot workflow, any CRM) |
| `DELIVERY_RETRY_SECRET` | Bearer token for the replay endpoint; unset disables it |
| `DIAGNOSTIC_TIME_ZONE` | Zone of the proposed slot, default `Africa/Cairo` |
| `DIAGNOSTIC_SLOT_MINUTES` | Slot length, default `30` |
| `RESEND_BASE_URL` | Only for a local stand-in; defaults to the real Resend API |

Jobs whose destination is unconfigured are parked as `blocked` and the visitor still sees the confirmation. Replay them once the keys exist:

```bash
curl -X POST -H "authorization: Bearer $DELIVERY_RETRY_SECRET" https://wiznux.xyz/api/delivery/retry
```

The outbox is a local file; on a serverless host it needs a database-backed store before replay can be trusted in production.

---

## Where to edit what

Everything you'll want to change lives in `src/content/` and `src/dictionaries/` — no component code needed.

| What | File |
|---|---|
| **Email, WhatsApp, Linktree, socials** | `src/content/site.ts` |
| **Stats, business hours, all UI copy (EN + AR)** | `src/dictionaries/en.ts` + `ar.ts` |
| **Case study list (titles, clients, metrics)** | `src/content/case-studies.ts` |
| **Case study long-form stories** | `src/content/case-studies/<slug>.mdx` |
| **All site copy (headings, buttons, form)** | `src/dictionaries/en.ts` |

### 1. Contact details

Live values live in `src/content/site.ts`:

```ts
contact: {
  email: "me@wizlogix.tech",          // your inbox
  whatsappNumber: "201119854494",     // full international format, no "+", no spaces
  hours: "Sun–Thu, 10:00 AM – 8:00 PM EET",
  linkHub: "https://linktr.ee/wiz.lgx",
},
```

If email or WhatsApp are ever cleared, the site gracefully shows "coming soon" and the form still logs briefs.

Then wire real delivery in `src/app/api/contact/route.ts` — the file contains a copy-paste Resend snippet (and a webhook alternative). Submissions are logged to the server console meanwhile.

### 2. Replace the case studies

The three live studies (`planum-erp`, `ai-lead-growth-engine`, `ops-bi-command-center`) live in:

1. `src/content/case-studies.ts` — title, client, sector, metrics…
2. `src/content/case-studies/<slug>.mdx` — the long-form story.
3. `src/content/case-study-bodies.tsx` — one import + branch per slug.

Keep the `slug` identical across all three places.

### 3. The stats band

`src/dictionaries/en.ts` → `stats.items` (Arabic: `src/dictionaries/ar.ts` → `stats.items`). Edit **both** files — `site.ts` also has a `stats` array, but it is not rendered anywhere and editing it does nothing.

---

## Deploy

**Vercel** (recommended, zero-config for Next.js):

```bash
npx vercel          # first deploy
npx vercel --prod   # production
```

Then add the `wizlogix.tech` domain in the Vercel dashboard → Domains. DNS records to add at your registrar:

- `A` → `76.76.21.21` (apex)
- `CNAME` `www` → `cname.vercel-dns.com`

The sitemap (`/sitemap.xml`), robots (`/robots.txt`), OG image and Organization JSON-LD are already wired to `wizlogix.tech`.

---

## Arabic / RTL (planned)

The architecture is translation-ready: all copy flows through `src/dictionaries/en.ts` and direction through `src/lib/i18n.ts`. To ship `ar`:

1. Copy `src/dictionaries/en.ts` → `ar.ts` and translate.
2. Add `"ar"` to `locales` and the `dictionaries` map in `src/lib/i18n.ts` (direction map is already prepared).
3. Introduce locale routing (e.g. `next-intl` middleware or `[locale]` segments).

---

## Design system summary

| Token | Value |
|---|---|
| Canvas | `#0A0A0B` |
| Surface | `#101114` / `#16181D` |
| Graphite (borders) | `#23262C` / `#2E3138` |
| Ink | white `#F4F5F7` → silver `#C6CAD1` → `#9AA0A9` → muted `#6F757E` |
| Display font | Space Grotesk |
| Body font | Inter |
| Mono font (labels/eyebrows) | JetBrains Mono |

No accent color by design — emphasis comes from white-on-black, silver gradients, and the geometric facet/node motifs (`globals.css` houses the tokens and utilities).

### Brand assets

- `public/brand/wolf-logo-transparent.png` — the wolf emblem (transparent version of your logo)
- `public/brand/wolf-wordmark-transparent.png` — wolf + WIZLOGIX wordmark (header/footer)
- `public/favicon.png`, `public/og.png` — generated favicon + social share card

The original logo files (with the constellation network baked in) live at `public/brand/wolf-logo.png` and `wolf-wordmark.png`. If you ever supply an updated logo, run:

```bash
python3 scripts/clean-wolf.py   # re-derives the transparent, ring-free assets
```

(then regenerate `favicon.png` / `og.png` with the snippets in the commit history or `scripts/`)

---

## Project structure

```
src/
├── app/
│   ├── page.tsx                 # Home
│   ├── work/                    # Work index + [slug] case studies
│   ├── services/  about/  contact/
│   ├── api/contact/route.ts     # form intake (wire email here)
│   ├── sitemap.ts  robots.ts    # SEO
│   └── globals.css              # design tokens + utilities
├── components/
│   ├── layout/                  # Header, Footer
│   ├── sections/                # Hero, WolfMark (signature animation), Services…
│   ├── contact/ContactForm.tsx  # 4-step qualifying form
│   └── ui/                      # Button, Reveal, CaseStudyCard…
├── content/
│   ├── site.ts                  # contact details + socials (only live fields)
│   ├── case-studies.ts          # case study registry
│   └── case-studies/*.mdx       # long-form stories
├── dictionaries/en.ts           # all UI copy
└── lib/i18n.ts                  # locale plumbing (ar-ready)
```
