"use client";

import { useState } from "react";

const field = "min-h-[46px] w-full rounded-[8px] border border-[#cbd9e5] bg-white px-3 text-[15px] text-[#101d30] outline-none focus:border-[#236cc8] focus:ring-2 focus:ring-[#236cc8]/15";
const label = "mb-2 block text-[13px] font-bold text-[#101d30]";

export default function SupportForm({defaultCategory="Product access"}:{defaultCategory?:string}) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setState("sending");
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, type: "support" }) });
      setState(response.ok ? "ok" : "error");
    } catch { setState("error"); }
  }
  if (state === "ok") return <p role="status" className="text-[#101d30]">Thank you. We have received your support request.</p>;
  return <form onSubmit={onSubmit} className="grid gap-5 md:grid-cols-2">
    <div><label className={label} htmlFor="support-name">Name</label><input id="support-name" name="name" required className={field} autoComplete="name" /></div>
    <div><label className={label} htmlFor="support-email">Email</label><input id="support-email" name="email" type="email" required className={field} autoComplete="email" /></div>
    <div><label className={label} htmlFor="support-reference">Order or account reference (optional)</label><input id="support-reference" name="reference" className={field} /></div>
    <div><label className={label} htmlFor="support-category">Support category</label><select id="support-category" name="subject" defaultValue={defaultCategory} className={field}><option>Product access</option><option>Virtual staging order</option><option>Project requirements</option><option>Files and deliverables</option><option>Billing question</option><option>Technical support</option><option>Other</option></select></div>
    <div className="md:col-span-2"><label className={label} htmlFor="support-description">Description</label><textarea id="support-description" name="comments" required rows={6} className={`${field} py-3`} /></div>
    <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
    {state === "error" && <p role="alert" className="text-sm text-red-700 md:col-span-2">We couldn&apos;t submit your request. Please try again.</p>}
    <div className="md:col-span-2"><button type="submit" disabled={state === "sending"} className="v2-button disabled:opacity-60">{state === "sending" ? "Sending…" : "Submit Support Request"}</button></div>
  </form>;
}
