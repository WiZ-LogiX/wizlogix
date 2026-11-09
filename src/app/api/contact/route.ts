import { NextResponse } from "next/server";
import { z } from "zod";

const briefSchema = z.object({
  services: z.array(z.string()).min(1),
  name: z.string().min(1),
  company: z.string().default(""),
  email: z.string().email(),
  phone: z.string().default(""),
  budget: z.string().default(""),
  timeline: z.string().default(""),
  message: z.string().min(1),
});

/**
 * Contact intake endpoint.
 *
 * TODO — when your email is set up, wire delivery here. Two options:
 *
 *  1) Resend (recommended):
 *     npm install resend
 *     const resend = new Resend(process.env.RESEND_API_KEY);
 *     await resend.emails.send({
 *       from: "briefs@wizlogix.tech",
 *       to: process.env.CONTACT_EMAIL!,
 *       subject: `New brief — ${data.name}${data.company ? ` (${data.company})` : ""}`,
 *       text: JSON.stringify(data, null, 2),
 *     });
 *
 *  2) Or forward to your own webhook (n8n, CRM, Slack):
 *     await fetch(process.env.CONTACT_WEBHOOK_URL!, { method: "POST", ... });
 *
 *  Submissions are logged below so nothing is lost meanwhile.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = briefSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid submission" },
      { status: 400 },
    );
  }

  const data = parsed.data;
  console.log("[contact] new brief received:", JSON.stringify(data, null, 2));

  return NextResponse.json({ ok: true });
}
