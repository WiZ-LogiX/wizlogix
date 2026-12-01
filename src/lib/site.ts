const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/[^\d]/g, "");

export const site = {
  url: "https://wiznux.xyz",
  name: "WIZNUX",
  legalName: "WIZNUX Digital Services",
  email: "hello@wiznux.xyz",
  whatsapp: whatsappNumber || "201119854494",
} as const;

export function waHref(prefill: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(prefill)}`;
}

export function waPrefill(
  template: string,
  values: { company?: string; focus?: string } = {},
): string {
  return template
    .replace("{company}", values.company?.trim() || "—")
    .replace("{focus}", values.focus?.trim() || "—");
}
