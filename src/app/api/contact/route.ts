import { NextResponse } from "next/server";

/**
 * Receives contact / order form submissions.
 * On WordPress these went to Gravity Forms. Here they are forwarded as JSON to
 * CONTACT_WEBHOOK_URL (e.g. a Zapier/Make/n8n webhook, Formspree, or your CRM).
 * Set it in .env.local / your host's environment variables.
 */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || body.website) return NextResponse.json({ ok: true }); // honeypot hit: pretend success
  const required = ["name", "email"]; // order form also sends phone + services[]
  if (required.some((k) => !String(body[k] ?? "").trim())) return NextResponse.json({ error: "Missing fields" }, { status: 400 });

  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (!hook) return NextResponse.json({ error: "CONTACT_WEBHOOK_URL is not configured" }, { status: 501 });

  const r = await fetch(hook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...body, submittedAt: new Date().toISOString(), source: "stagifi.com" }),
  });
  return r.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Upstream error" }, { status: 502 });
}
