const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/[^\d]/g, "");

export const site = {
  url: "https://wiznux.xyz",
  name: "WIZNUX Business Solutions",
  legalName: "WIZNUX Business Solutions",
  email: "hello@wiznux.xyz",
  whatsapp: whatsappNumber || "201119854494",
} as const;

export function waHref(prefill: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(prefill)}`;
}
