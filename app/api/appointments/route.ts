import { BOOKING, SLOTS, validateDate } from "@/lib/booking";

export const runtime = "nodejs";

const hits = new Map<string, { n: number; t: number }>();
/** Best-effort limit per server instance: 5 requests per 10 minutes per IP. */
function limited(ip: string): boolean {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 600_000) { hits.set(ip, { n: 1, t: now }); return false; }
  h.n += 1;
  return h.n > 5;
}

const json = (body: Record<string, unknown>, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return json({ ok: false, reason: "rate_limited" }, 429);

  let b: Record<string, unknown>;
  try { b = (await req.json()) as Record<string, unknown>; } catch { return json({ ok: false, reason: "invalid_json" }, 400); }

  const str = (k: string, max: number) => (typeof b[k] === "string" ? (b[k] as string).trim().slice(0, max) : "");

  if (str("website", 100)) return json({ ok: true }); // honeypot: pretend success

  const ref = str("ref", 20);
  const name = str("name", 80);
  const phone = str("phone", 20).replace(/\D/g, "");
  const service = str("service", 60);
  const date = str("date", 10);
  const slot = str("slot", 20);
  const note = str("note", 500);

  const valid =
    /^VED-[A-Z0-9]{4,8}$/.test(ref) && name.length >= 2 && phone.length >= 10 && phone.length <= 13 &&
    (BOOKING.services as readonly string[]).includes(service) && SLOTS.some((s) => s.id === slot) &&
    validateDate(date, new Date(), 1) === "" && b.consent === true;
  if (!valid) return json({ ok: false, reason: "invalid" }, 400);

  const url = process.env.BOOKING_WEBHOOK_URL;
  if (!url) return json({ ok: false, reason: "not_configured" }, 501);

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ref, name, phone, service, date, slot, note, createdAt: new Date().toISOString(), source: "website" }),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok ? json({ ok: true }) : json({ ok: false, reason: "upstream_error" }, 502);
  } catch {
    return json({ ok: false, reason: "upstream_unreachable" }, 502);
  }
}
