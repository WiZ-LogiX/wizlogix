/**
 * ============================================================
 * WIZLOGIX — SITE CONFIG
 * ============================================================
 * ✏️  EDIT THIS FILE to update contact details, stats and nav.
 *     No code changes needed anywhere else.
 *
 * ⚠️  PLACEHOLDERS — replace the values marked TODO before launch.
 * ============================================================
 */

export const site = {
  name: "Wizlogix",
  domain: "wizlogix.tech",
  url: "https://wizlogix.tech",
  tagline: "Strategic Thinking. Systematic Execution.",
  description:
    "Wizlogix builds intelligent automation and growth systems for ambitious businesses — AI solutions, business development, and web & app engineering under one roof.",

  /* ------------------------------------------------------------
     ✏️  CONTACT — TODO: fill these in when ready.
     Until then, the contact form will show a "setup pending" note.
     ------------------------------------------------------------ */
  contact: {
    /** TODO: set real email, e.g. "hello@wizlogix.tech" */
    email: "",
    /** WhatsApp number in full international format, no "+" or spaces, e.g. "201012345678" */
    whatsappNumber: "",
    /** Short prefilled WhatsApp message (URL-encoded automatically) */
    whatsappMessage:
      "Hi Wizlogix, I'd like to discuss a project. Here's what we need:",
    /** TODO: business hours label shown on the contact page */
    hours: "",
  },

  /* ------------------------------------------------------------
     ✏️  STATS — TODO: replace with your real numbers.
     Displayed in the credibility band on the home page.
     ------------------------------------------------------------ */
  stats: [
    { value: "—", label: "Systems shipped" },
    { value: "—", label: "Clients served" },
    { value: "—", label: "Avg. hours saved / month" },
    { value: "—", label: "Countries" },
  ],

  nav: [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  /** ✏️  Add social/profile links as needed (leave href "" to hide). */
  socials: [
    { label: "LinkedIn", href: "" },
    { label: "GitHub", href: "" },
    { label: "X", href: "" },
  ],
} as const;

export type Site = typeof site;

/** Builds the wa.me deep link. Returns null when number is not configured. */
export function whatsappLink(): string | null {
  const { whatsappNumber, whatsappMessage } = site.contact;
  if (!whatsappNumber) return null;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
}

/** True once the contact details have been filled in. */
export const contactReady =
  site.contact.email.length > 0 && site.contact.whatsappNumber.length > 0;
