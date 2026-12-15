import { timingSafeEqual } from "node:crypto";
import { retryPendingDeliveries } from "@/lib/delivery";

function authorized(request: Request, secret: string): boolean {
  const header = request.headers.get("authorization") ?? "";
  const expected = `Bearer ${secret}`;
  const given = Buffer.from(header);
  const wanted = Buffer.from(expected);
  return given.length === wanted.length && timingSafeEqual(given, wanted);
}

export async function POST(request: Request) {
  const secret = process.env.DELIVERY_RETRY_SECRET;
  if (!secret) {
    return Response.json(
      { error: "DELIVERY_RETRY_SECRET is not set, retry endpoint disabled" },
      { status: 503 },
    );
  }
  if (!authorized(request, secret)) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }

  const report = await retryPendingDeliveries();
  return Response.json(
    { ok: true, ...report },
    { headers: { "cache-control": "no-store" } },
  );
}
