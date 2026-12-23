import { readEnquiry, validateEnquiry } from "@/lib/enquiry";

const MAX_BYTES = 10_000;
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;

// Per-instance limiter. On multi-instance hosting, add a shared limit at the CDN or firewall as well.
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) for (const [key, times] of hits) if (now - times[times.length - 1] > WINDOW_MS) hits.delete(key);
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

const fail = (error: string, status: number, extra: object = {}) => Response.json({ ok: false, error, ...extra }, { status });

/** Validates a booking enquiry and forwards it to ENQUIRY_WEBHOOK_URL. Success means the webhook accepted it. */
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && URL.canParse(origin) && new URL(origin).host !== request.headers.get("host")) return fail("forbidden", 403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return fail("unsupported_type", 415);

  const raw = await request.text();
  if (raw.length > MAX_BYTES) return fail("too_large", 413);
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail("invalid_json", 400);
  }

  const enquiry = readEnquiry(body);
  const fields = validateEnquiry(enquiry);
  if (Object.keys(fields).length) return fail("invalid", 422, { fields });
  // Bots that fill the hidden field get a normal-looking reply and nothing is sent.
  if ((body as { website?: unknown }).website) return Response.json({ ok: true });

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook) return fail("not_configured", 503);
  if (isRateLimited(request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown")) return fail("rate_limited", 429);

  try {
    const secret = process.env.ENQUIRY_WEBHOOK_SECRET;
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(secret ? { Authorization: `Bearer ${secret}` } : {}) },
      body: JSON.stringify({ ...enquiry, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Enquiry delivery failed:", error instanceof Error ? error.message : "unknown error");
    return fail("delivery_failed", 502);
  }
}
