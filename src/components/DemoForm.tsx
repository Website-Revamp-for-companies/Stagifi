"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE } from "@/lib/site";
import InterestPicker from "@/components/InterestPicker";

/** "Book a Demo" request form (fields from the site content spec; products listed first, then services), posted to /api/contact as type "demo". */
export default function DemoForm({ defaultProduct = "" }: { defaultProduct?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [pickError, setPickError] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const chosen = fd.getAll("services").map(String);
    if (!chosen.length) return setPickError(true);
    setPickError(false);
    setState("sending");
    const data = { ...Object.fromEntries(fd.entries()), services: chosen };
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, interest: chosen.join(", "), type: "demo" }),
      });
      setState(r.ok ? "ok" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "ok")
    return (
      <div className="of-done" role="status">
        <span aria-hidden>✓</span>
        <h3>Demo request received</h3>
        <p>Thank you. Our team will be in touch to arrange your walkthrough.</p>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="of-form">
      <InterestPicker first="products" preselect={defaultProduct ? [defaultProduct] : []} error={pickError ? "Please choose at least one product or service." : undefined} onPick={() => setPickError(false)} />
      <div className="of-fields">
        <div className="of-field"><label htmlFor="df-name">Full name</label><input id="df-name" name="name" required autoComplete="name" placeholder="Jane Smith" /></div>
        <div className="of-field"><label htmlFor="df-email">Work email</label><input id="df-email" name="email" type="email" required autoComplete="email" placeholder="you@brokerage.com" /></div>
        <div className="of-field"><label htmlFor="df-company">Company</label><input id="df-company" name="company" required autoComplete="organization" /></div>
        <div className="of-field"><label htmlFor="df-role">Your role</label><input id="df-role" name="role" autoComplete="organization-title" placeholder="Broker, team lead, agent…" /></div>
        <div className="of-field">
          <label htmlFor="df-size">Team size <em>(optional)</em></label>
          <select id="df-size" name="teamSize" defaultValue="">
            <option value="">Select</option>
            <option>Just me</option><option>2–10 agents</option><option>11–50 agents</option><option>51–200 agents</option><option>200+ agents</option>
          </select>
        </div>
        <div className="of-field"><label htmlFor="df-market">Market or region</label><input id="df-market" name="market" placeholder="e.g. Chicago, IL" /></div>
        <div className="of-field of-field-wide"><label htmlFor="df-challenge">Your current challenge</label><textarea id="df-challenge" name="requirements" required rows={3} placeholder="What would you like the platform to help with?" /></div>
        <div className="of-field of-field-wide"><label htmlFor="df-time">Preferred meeting time <em>(optional)</em></label><input id="df-time" name="preferredTime" placeholder="e.g. Weekday mornings, Central Time" /></div>
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {state === "error" && (
        <p className="of-err" role="alert">
          We couldn&apos;t submit your request. Please email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>, call <a href={SITE.phoneHref}>{SITE.phone}</a> or <a href={SITE.whatsapp} target="_blank" rel="noopener">message us on WhatsApp</a>.
        </p>
      )}
      <button type="submit" disabled={state === "sending"} className="of-submit">
        {state === "sending" ? "Sending…" : "Request My Demo"}
        <span aria-hidden>→</span>
      </button>
      <p className="of-note">We use your information to respond to your enquiry. See our <Link href="/privacy-policy/">Privacy Policy</Link>.</p>
    </form>
  );
}
