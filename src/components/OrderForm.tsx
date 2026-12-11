"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";
import InterestPicker from "@/components/InterestPicker";


/** "Place an Order" form: Name, Phone, Email and the services or products wanted, posted to /api/contact. */
export default function OrderForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [svcError, setSvcError] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const chosen = fd.getAll("services");
    if (!chosen.length) return setSvcError(true);
    setSvcError(false);
    setState("sending");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "order", name: fd.get("name"), phone: fd.get("phone"), email: fd.get("email"), services: chosen, website: fd.get("website") }),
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
        <h3>Order request received</h3>
        <p>Thank you. Our team will get in touch with you shortly to collect your photos and confirm the brief.</p>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="of-form" noValidate={false}>
      <InterestPicker first="services" error={svcError ? "Please choose at least one service or product." : undefined} onPick={() => setSvcError(false)} />
      <div className="of-fields">
        <div className="of-field of-field-wide">
          <label htmlFor="of-name">Full name</label>
          <input id="of-name" name="name" required autoComplete="name" placeholder="Jane Smith" />
        </div>
        <div className="of-field">
          <label htmlFor="of-phone">Phone</label>
          <input id="of-phone" name="phone" type="tel" required autoComplete="tel" placeholder="(555) 000-0000" />
        </div>
        <div className="of-field">
          <label htmlFor="of-email">Email</label>
          <input id="of-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
        </div>
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {state === "error" && (
        <p className="of-err">
          Sorry, your order couldn&apos;t be sent. Please email us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>, call <a href={SITE.phoneHref}>{SITE.phone}</a> or <a href={SITE.whatsapp} target="_blank" rel="noopener">message us on WhatsApp</a>.
        </p>
      )}
      <button type="submit" disabled={state === "sending"} className="of-submit">
        {state === "sending" ? "Sending…" : "Place My Order"}
        <span aria-hidden>→</span>
      </button>
      <p className="of-note">No payment is taken here. Our team gets in touch to confirm the details.</p>
    </form>
  );
}
