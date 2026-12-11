"use client";

import { useState } from "react";
import { SITE, services } from "@/lib/site";

const field = "min-h-[46px] w-full rounded-[8px] border border-[#cbd9e5] bg-white px-3 text-[15px] text-[#101d30] outline-none transition focus:border-[#236cc8] focus:ring-2 focus:ring-[#236cc8]/15";
const label = "mb-2 block text-[13px] font-bold text-[#101d30]";

export default function ContactForm({ type = "contact", defaultInterest = "" }: { type?: string; defaultInterest?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, name: `${data.firstName} ${data.lastName}`.trim(), type }) });
      setState(response.ok ? "ok" : "error");
    } catch { setState("error"); }
  }
  if (state === "ok") return <p role="status" className="text-[#101d30]">Thank you. We have received your enquiry.</p>;
  return (
    <form onSubmit={onSubmit} className="grid gap-5 md:grid-cols-2">
      <div><label className={label} htmlFor={`${type}-first`}>First name</label><input id={`${type}-first`} name="firstName" required className={field} autoComplete="given-name" /></div>
      <div><label className={label} htmlFor={`${type}-last`}>Last name</label><input id={`${type}-last`} name="lastName" required className={field} autoComplete="family-name" /></div>
      <div><label className={label} htmlFor={`${type}-email`}>Work email</label><input id={`${type}-email`} name="email" type="email" required className={field} autoComplete="email" /></div>
      <div><label className={label} htmlFor={`${type}-phone`}>Phone (optional)</label><input id={`${type}-phone`} name="phone" type="tel" className={field} autoComplete="tel" /></div>
      <div><label className={label} htmlFor={`${type}-company`}>Company</label><input id={`${type}-company`} name="company" className={field} autoComplete="organization" /></div>
      <div><label className={label} htmlFor={`${type}-role`}>Your role</label><input id={`${type}-role`} name="role" className={field} autoComplete="organization-title" /></div>
      <div className="md:col-span-2"><label className={label} htmlFor={`${type}-interest`}>Product or service of interest</label><select id={`${type}-interest`} name="interest" defaultValue={defaultInterest} required className={field}><option value="" disabled>Select an option</option><option>ListingIQ</option><option>Agent Hub</option><option>AI Virtual Staging</option><option>Custom Virtual Staging</option><option>Partnerships</option>{services.map((service) => <option key={service.href}>{service.label}</option>)}<option>Other</option></select></div>
      <div className="md:col-span-2"><label className={label} htmlFor={`${type}-requirements`}>Tell us about your requirements</label><textarea id={`${type}-requirements`} name="requirements" required rows={6} className={`${field} py-3`} /></div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {state === "error" && <p role="alert" className="text-sm text-red-700 md:col-span-2">We couldn&apos;t submit your enquiry. Please email <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>, call <a className="underline" href={SITE.phoneHref}>{SITE.phone}</a> or <a className="underline" href={SITE.whatsapp} target="_blank" rel="noopener">message us on WhatsApp</a>.</p>}
      <div className="md:col-span-2"><button type="submit" disabled={state === "sending"} className="v2-button disabled:opacity-60">{state === "sending" ? "Sending…" : "Send Enquiry"}</button><p className="mt-3 text-xs text-[#59697d]">We use your information to respond to your enquiry. See our Privacy Policy for details.</p></div>
    </form>
  );
}
