"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa";
import { usePathname } from "next/navigation";
import { SITE, leadLinks, servicePrices, services } from "@/lib/site";

/** Pages that are themselves the lead form: no floating call to action there. */
const FORM_PAGES = ["/place-an-order/", "/book-a-demo/", "/contact/", "/contact-us/"];

/** The next step that fits the page the visitor is on. */
function ctaFor(path: string): { label: string; href: string; hint?: string } {
  if (path.startsWith("/products/listingiq") || path.startsWith("/solutions/lead-generation")) return { label: "Book a Demo", href: leadLinks.demo("ListingIQ") };
  if (path.startsWith("/products/agent-hub")) return { label: "Book a Demo", href: leadLinks.demo("Agent Hub") };
  if (path.startsWith("/solutions/brokerage-operations")) return { label: "Book a Demo", href: leadLinks.demo("Agent Hub") };
  if (path.startsWith("/solutions/property-marketing")) return { label: "Place an Order", href: leadLinks.order };
  if (path.startsWith("/solutions/ai-automation")) return { label: "Get a Free Quote", href: leadLinks.quote("Custom Software Development") };
  if (path.startsWith("/solutions/immersive-experiences")) return { label: "Get a Free Quote", href: leadLinks.quote("3D Architectural Visualization") };
  if (path.startsWith("/products") || path.startsWith("/solutions")) return { label: "Book a Demo", href: leadLinks.demo() };
  const price = servicePrices[path];
  if (price) return { label: "Place an Order", href: leadLinks.order, hint: price.short };
  const service = services.find((s) => s.href === path);
  if (service) return { label: "Get a Free Quote", href: leadLinks.quote(service.label) };
  if (path.includes("staging") || path.startsWith("/work")) return { label: "Start Your Order", href: leadLinks.order };
  return { label: "Get a Free Quote", href: "/contact/#enquiry" };
}

/** WhatsApp chat (bottom-right) and, once the visitor scrolls, a call to action for the page (bottom-left). */
export default function FloatingWidgets() {
  const pathname = usePathname() ?? "/";
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  // This landing page carries its own floating controls, as before.
  if (path === "/solutions/lead-generation/") return null;
  const cta = FORM_PAGES.includes(path) ? null : ctaFor(path);

  return (
    <>
      {cta && (
        <Link href={cta.href} className={`lead-float ${shown ? "is-shown" : ""}`} tabIndex={shown ? 0 : -1} aria-hidden={!shown}>
          {cta.hint && <span className="lead-float-hint">{cta.hint}</span>}
          {cta.label} <FaArrowRight aria-hidden />
        </Link>
      )}
      <a
        href={SITE.whatsapp}
        target="_blank"
        rel="noopener"
        className="group fixed bottom-[22px] right-[22px] z-[90] flex items-center gap-2"
        aria-label="Chat with us on WhatsApp"
      >
        <span className="hidden rounded-[3px] bg-[#f5f5f5] px-[10px] py-[6px] text-[11px] text-[#333] shadow-[0_0_10px_rgba(0,0,0,0.15)] transition-transform duration-300 group-hover:-translate-x-1 sm:inline-block">
          Need Help? <strong>Chat with us</strong>
        </span>
        <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#2db742] text-white shadow-[0_4px_10px_rgba(0,0,0,0.2)] transition-transform duration-300 group-hover:scale-105">
          <FaWhatsapp className="h-[26px] w-[26px]" />
        </span>
      </a>
    </>
  );
}
