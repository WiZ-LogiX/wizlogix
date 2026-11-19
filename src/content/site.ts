/**
 * ============================================================
 * WIZ LOGIX — SITE CONFIG
 * ============================================================
 * ✏️  EDIT THIS FILE to update contact details, stats and nav.
 *     No code changes needed anywhere else.
 * ============================================================
 */

export const site = {
  name: "Wiz Logix",
  domain: "wizlogix.tech",
  url: "https://www.wizlogix.tech",
  tagline: "Strategic Thinking. Systematic Execution.",
  description:
    "Wiz Logix builds intelligent automation and growth systems for ambitious businesses — AI systems & custom software, marketing & growth engineering, and data & workflow automation under one roof.",

  /* ------------------------------------------------------------
      CONTACT — the single source of truth for every direct line.
      ------------------------------------------------------------ */
  contact: {
    /** Primary inbox */
    email: "me@wizlogix.tech",
    /** WhatsApp number in full international format, no "+" or spaces */
    whatsappNumber: "201119854494",
    /** Short prefilled WhatsApp message (URL-encoded automatically) */
    whatsappMessage:
      "Hi Wiz Logix, I'd like to discuss a project. Here's what we need:",
    /** Business hours label shown on the contact page and footer */
    hours: "Sun–Thu, 10:00 AM – 8:00 PM EET",
    /** Link hub — every profile and booking link in one place */
    linkHub: "https://linktr.ee/wiz.lgx",
  },

  /* ------------------------------------------------------------
      STATS — displayed in the credibility band on the home page.
      ------------------------------------------------------------ */
  stats: [
    { value: "5 Days", label: "Average Deployment" },
    { value: "< 20 Sec", label: "AI Lead Response" },
    { value: "60 Sec", label: "Quote Turnaround" },
    { value: "100%", label: "Private Cloud Control" },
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