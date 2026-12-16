const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TO = "abdalrhman.abdo.alhade@gmail.com";
const LIMITS = { name: 100, email: 200, projectType: 100, budget: 100, message: 4000 } as const;
type Field = keyof typeof LIMITS;

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let raw: Record<string, unknown>;
  try {
    raw = await request.json();
  } catch {
    return json(400, { error: "invalid_json" });
  }

  // honeypot filled: pretend success so bots don't retry
  if (typeof raw.website === "string" && raw.website.length > 0) return json(200, { ok: true });

  const data = {} as Record<Field, string>;
  for (const key of Object.keys(LIMITS) as Field[]) {
    const v = raw[key];
    if (typeof v !== "string") return json(400, { error: `missing_${key}` });
    const trimmed = v.trim();
    if (!trimmed || trimmed.length > LIMITS[key]) return json(400, { error: `invalid_${key}` });
    data[key] = trimmed;
  }
  if (!EMAIL_RE.test(data.email)) return json(400, { error: "invalid_email" });
  if (data.message.length < 20) return json(400, { error: "invalid_message" });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return json(503, { error: "email_not_configured" });

  const rows = (Object.keys(LIMITS) as Field[])
    .map((k) => `<p><strong>${k}</strong><br>${escapeHtml(data[k]).replace(/\n/g, "<br>")}</p>`)
    .join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO ?? TO],
      reply_to: data.email,
      subject: `New project inquiry — ${data.projectType} (${data.budget})`,
      html: rows,
    }),
  });

  if (!res.ok) return json(502, { error: "send_failed" });
  return json(200, { ok: true });
}
