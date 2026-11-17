/**
 * ============================================================
 * WIZ LOGIX — ENGLISH DICTIONARY
 * ============================================================
 * All UI copy lives here (i18n-ready).
 * To add Arabic later: copy this file to `ar.ts`, translate,
 * wire the locale in `src/lib/i18n.ts` — no component changes.
 * ============================================================
 */

const en = {
  common: {
    skipToContent: "Skip to content",
    backToTop: "Back to top",
    year: "2026",
    minutesRead: "min read",
  },

  nav: {
    work: "Work",
    services: "Services",
    about: "About",
    contact: "Contact",
    cta: "Start a project",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },

  hero: {
    eyebrow: "// AI · AUTOMATION · BUSINESS DEVELOPMENT",
    line1: "Strategic Thinking.",
    line2: "Systematic Execution.",
    sub: "Wiz Logix engineers intelligent systems for ambitious businesses — AI systems, marketing & growth engineering, and data & workflow automation, under one roof.",
    ctaPrimary: "Start a project",
    ctaSecondary: "View our work",
    scroll: "Scroll to explore",
    badge1: "Automation & AI",
    badge2: "Business Development",
    badge3: "Web & App Dev",
  },

  services: {
    label: "// 01 — SERVICES",
    title: "Intelligence, engineered into operations",
    sub: "Three pillars that compound each other — AI systems, growth engineering, and workflow automation — under one roof.",
    items: [
      {
        num: "01",
        title: "AI Systems & Custom Software",
        desc: "We map how your business actually runs, then remove the drag — AI agents, custom software and internal tools that work while you sleep.",
        points: [
          "AI agents & assistants",
          "Custom software & ERP systems",
          "Systems integration",
          "Internal tools & dashboards",
        ],
      },
      {
        num: "02",
        title: "Marketing & Growth Engineering",
        desc: "Strategy that compounds: positioning, paid acquisition and funnel engineering — built to be measured, not guessed.",
        points: [
          "Meta Ads & paid acquisition",
          "Conversion landing systems",
          "Growth strategy & positioning",
          "Pipeline & CRM systems",
        ],
      },
      {
        num: "03",
        title: "Data & Workflow Automation",
        desc: "The automation layer — data pipelines, workflow orchestration and BI dashboards that keep operations running without manual chasing.",
        points: [
          "Workflow automation (n8n)",
          "Data pipelines & ETL",
          "BI dashboards & reporting",
          "Document & quote automation",
        ],
      },
    ],
    cta: "Explore services",
    ctaNote: "Scopes, deliverables and engagement models — no pricing games.",
  },

  featuredWork: {
    label: "// 02 — SELECTED WORK",
    title: "Systems that pay for themselves",
    sub: "A sample of engagements. Full case studies include the challenge, the approach and the numbers.",
    viewCase: "Read case study",
    viewAll: "All work",
    metricsLabel: "Outcome",
  },

  process: {
    label: "// 03 — METHOD",
    title: "Two phases. Zero guesswork.",
    sub: "Our name is the process. We think strategically, then execute systematically — in that order, every time.",
    phase1: {
      name: "Strategic Thinking",
      desc: "Before a line of code, we diagnose. We map your operations, find the leverage, and design the system on paper.",
      steps: [
        {
          name: "Diagnose",
          desc: "Deep-dive into your workflows, bottlenecks and data. We quantify the problem before solving it.",
        },
        {
          name: "Design",
          desc: "Architecture, scope and success metrics — a blueprint you approve before anything gets built.",
        },
      ],
    },
    phase2: {
      name: "Systematic Execution",
      desc: "Then we build. Fast, transparent iteration against the blueprint — measured against the metrics we set together.",
      steps: [
        {
          name: "Build",
          desc: "Engineering in tight cycles with weekly demos. You see progress, not promises.",
        },
        {
          name: "Deploy & Optimize",
          desc: "Launch, measure, refine. Systems are tuned until the numbers move the way we planned.",
        },
      ],
    },
  },

  stats: {
    label: "// BY THE NUMBERS",
  },

  cta: {
    label: "// NEXT STEP",
    title: "Ready to systematize",
    titleAccent: "your edge?",
    sub: "Tell us what's slowing you down. We'll tell you — straight — whether we can fix it, and what it takes.",
    primary: "Start a project",
    secondary: "me@wizlogix.tech",
  },

  work: {
    label: "// WORK",
    title: "Proof over promises",
    sub: "Every engagement ends the same way: a system that runs, and numbers that moved.",
    empty: "Case studies are being documented — check back shortly.",
    back: "All work",
    clientLabel: "Client",
    sectorLabel: "Sector",
    yearLabel: "Year",
    scopeLabel: "Scope",
    challengeLabel: "The challenge",
    approachLabel: "The approach",
    outcomeLabel: "The outcome",
    nextLabel: "Next case study",
    ctaLabel: "Have a similar challenge?",
    ctaButton: "Let's talk",
  },

  servicesPage: {
    label: "// SERVICES",
    title: "What we build",
    sub: "Three disciplines, one system. Engage one, or let them compound.",
    engagementLabel: "How engagements work",
    engagements: [
      {
        name: "Sprint",
        desc: "2–4 weeks. One sharp problem — an automation, an integration, a funnel. Fast, fixed-scope, shipped.",
      },
      {
        name: "System Build",
        desc: "6–12 weeks. A full system designed, built and deployed — from diagnostic to live in production.",
      },
      {
        name: "Growth Partner",
        desc: "Ongoing. We run and evolve your automation and growth systems as your embedded technical team.",
      },
    ],
    ctaTitle: "Not sure which fits?",
    ctaDesc: "Describe the problem. We'll tell you the smallest engagement that fixes it.",
    ctaButton: "Start a project",
  },

  about: {
    label: "// ABOUT",
    title: "The wolf operates differently",
    philosophyLabel: "Why the wolf",
    philosophy1:
      "The wolf isn't the biggest predator in the forest. It's the most intelligent one — it hunts in systems: patience, positioning, precision, and an absolute refusal to waste energy.",
    philosophy2:
      "That's how we work. No bloated retainers, no motion without leverage, no decks instead of delivery. Strategic thinking, systematic execution — and systems that keep running long after launch.",
    valuesLabel: "Operating principles",
    values: [
      {
        name: "Leverage over effort",
        desc: "We automate the repetitive so human talent goes where it actually matters.",
      },
      {
        name: "Numbers, not adjectives",
        desc: "Every engagement is scoped against measurable outcomes. If it didn't move a metric, it didn't work.",
      },
      {
        name: "Radical clarity",
        desc: "Straight answers on feasibility, timelines and cost — even when the answer is \"don't build this\".",
      },
      {
        name: "Build to hand over",
        desc: "Documented, owned by you. No hostage systems, no dependency by design.",
      },
    ],
    ctaTitle: "Want to work with us?",
    ctaButton: "Start a project",
  },

  contact: {
    label: "// CONTACT",
    title: "Start a project",
    sub: "Four quick questions. The more we know, the sharper our first reply.",
    sidebarTitle: "Direct lines",
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    hoursLabel: "Hours",
    linkHubLabel: "All links",
    pendingNote:
      "Contact details are being set up — submissions are still captured and the team is notified.",
    stepOf: "Step",
    of: "of",
    next: "Continue",
    back: "Back",
    submit: "Send it",
    submitting: "Sending…",
    successTitle: "Received.",
    successDesc:
      "Your brief is in. We reply to qualified briefs within one business day.",
    successAgain: "Send another",
    whatsappCta: "Or ping us on WhatsApp",
    errRequired: "This field is required",
    errEmail: "Enter a valid email address",
    errSelect: "Pick at least one",
    steps: {
      services: {
        q: "What do you need?",
        hint: "Select all that apply.",
      },
      business: {
        q: "Who am I talking to?",
        hint: "So we know who we're replying to.",
      },
      context: {
        q: "A bit of context",
        hint: "Budget and timing help us scope honestly.",
      },
      brief: {
        q: "The brief",
        hint: "One paragraph. What's slow, broken, or missing?",
      },
    },
    fields: {
      name: "Your name",
      company: "Company",
      email: "Email",
      phone: "Phone / WhatsApp (optional)",
      budget: "Budget range",
      timeline: "Timeline",
      message: "Your brief",
      messagePh: "e.g. Our support team spends 30+ hours a week on repetitive tickets. We want AI to handle tier-1 and escalate the rest…",
    },
    budgets: {
      label: "Select a range",
      options: [
        "Under $2k",
        "$2k – $5k",
        "$5k – $15k",
        "$15k – $50k",
        "$50k+",
        "Not sure yet",
      ],
    },
    timelines: {
      label: "Select timing",
      options: ["ASAP", "This month", "This quarter", "Exploring"],
    },
    serviceOptions: [
      "AI Systems & Custom Software",
      "Marketing & Growth Engineering",
      "Data & Workflow Automation",
      "Not sure yet",
    ],
  },

  footer: {
    tagline: "Strategic Thinking. Systematic Execution.",
    navTitle: "Navigate",
    contactTitle: "Contact",
    linkHubLabel: "All links",
    langNote: "English",
    langNoteSoon: "العربية — soon",
    rights: "All rights reserved.",
    colophon: "Designed & built in-house. Systems running.",
  },

  notFound: {
    title: "Signal lost",
    desc: "This page doesn't exist — or moved. The pack is back at base.",
    cta: "Back to home",
  },
} as const;

export default en;
export type Dictionary = typeof en;
