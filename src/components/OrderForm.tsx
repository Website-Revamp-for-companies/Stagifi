"use client";

import { useState } from "react";

const field = "h-[38px] w-full rounded-[3px] border border-black bg-[#fcfcfc] px-3 text-[15px] outline-none focus:border-primary";
const label = "mb-[6px] block text-[15px] font-bold text-[#112337]";
const req = <span className="ml-1 text-[12px] font-normal italic text-[#c02b0a]">(Required)</span>;
const services = ["Virtual Staging", "Virtual Decluttering", "3D Architectural Visualization"];

/** Rebuild of the Gravity Forms "Place an Order" form (Name, Phone, Email, Select Services). */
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

  if (state === "ok") return <p className="text-[16px] text-[#333]">Thanks! Your order request has been received. We will get in touch with you shortly.</p>;

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div>
        <label className={label} htmlFor="of-name">Name{req}</label>
        <input id="of-name" name="name" required className={field} autoComplete="name" />
      </div>
      <div>
        <label className={label} htmlFor="of-phone">Phone{req}</label>
        <input id="of-phone" name="phone" type="tel" required className={field} autoComplete="tel" />
      </div>
      <div>
        <label className={label} htmlFor="of-email">Email{req}</label>
        <input id="of-email" name="email" type="email" required className={field} autoComplete="email" />
      </div>
      <fieldset>
        <legend className={label}>Select Services{req}</legend>
        <div className="space-y-2">
          {services.map((s) => (
            <label key={s} className="flex items-center gap-2 text-[15px] text-[#333]">
              <input type="checkbox" name="services" value={s} className="h-4 w-4 accent-primary" />
              {s}
            </label>
          ))}
        </div>
        {svcError && <p className="mt-2 text-[13px] text-[#c02b0a]">This field is required.</p>}
      </fieldset>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {state === "error" && (
        <p className="text-[14px] text-[#c02b0a]">
          Sorry, your order couldn&apos;t be sent. Please email us at <a className="underline" href="mailto:contact@stagifi.com">contact@stagifi.com</a>.
        </p>
      )}
      <button
        type="submit"
        disabled={state === "sending"}
        className="h-[38px] min-w-[100px] rounded-[3px] bg-[#204ce5] px-4 text-[14px] text-white transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : "Submit"}
      </button>
    </form>
  );
}
