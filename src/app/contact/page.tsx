import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { FaArrowRight, FaCode, FaEnvelope, FaHandshake, FaHome, FaLifeRing, FaMapMarkerAlt, FaPaperPlane, FaPhoneAlt, FaPlayCircle, FaWhatsapp } from "react-icons/fa";
import ContactForm from "@/components/ContactForm";
import { SITE, services } from "@/lib/site";
import { CopyButton, Spotlight } from "./ContactBits";
import "./contact.css";

export const metadata: Metadata = {
  title: "Contact Stagifi | Products, Services & Partnerships",
  description: "Talk to Stagifi about ListingIQ, Agent Hub, virtual staging, 3D visualization, custom software or a partnership. Email, call, WhatsApp or send an enquiry.",
};

const options = ["ListingIQ", "Agent Hub", "AI Virtual Staging", "Custom Virtual Staging", "Partnerships", "Other", ...services.map((s) => s.label)];
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const routes = [
  { icon: <FaPlayCircle />, title: "Product demonstrations", text: "See ListingIQ or Agent Hub in action with a guided walkthrough.", href: "/book-a-demo/", cta: "Book a demo" },
  { icon: <FaHome />, title: "Property services", text: "Start a virtual staging, decluttering or 3D visualization project.", href: "/place-an-order/", cta: "Place an order" },
  { icon: <FaCode />, title: "Custom technology", text: "Discuss software, automation and integrations built around your team.", href: "/contact/?interest=Custom%20Software%20Development#enquiry", cta: "Start the conversation" },
  { icon: <FaHandshake />, title: "Partnerships", text: "Explore referrals, integrations and co-marketing with Stagifi.", href: "/contact/?interest=Partnerships#enquiry", cta: "Talk partnerships" },
];

const next = [
  { title: "We read every message", text: "Your enquiry goes straight to the team that handles your product or service." },
  { title: "A specialist follows up", text: "By email or phone, with answers and any questions we need to scope your request." },
  { title: "We map the next step", text: "A demo, a quote or a project plan: whatever moves your work forward." },
];

export default async function Page({ searchParams }: { searchParams: Promise<{ interest?: string | string[] }> }) {
  const { interest } = await searchParams;
  const selected = typeof interest === "string" && options.includes(interest) ? interest : "";

  return (
    <div className="ct">
      {/* ---------- Hero ---------- */}
      <section className="ct-hero">
        <div className="ct-aurora" aria-hidden><span /><span /><span /><i /></div>
        <div className="v2-wrap ct-hero-grid">
          <div className="ct-hero-copy">
            <p className="ct-kicker"><span className="ct-live" aria-hidden /> Company / Contact</p>
            <h1>Great projects start with <em>a conversation.</em></h1>
            <p className="ct-lead">Tell us about your business, your next property listing or the technology you want to build. Pick the way that suits you.</p>
            <div className="ct-quick">
              <a href="#enquiry" className="v2-button">Send an Enquiry <FaArrowRight aria-hidden /></a>
              <a href={SITE.phoneHref} className="ct-pill"><FaPhoneAlt aria-hidden /> Call</a>
              <a href={`mailto:${SITE.email}`} className="ct-pill"><FaEnvelope aria-hidden /> Email</a>
              <a href={SITE.whatsapp} className="ct-pill is-wa" target="_blank" rel="noopener"><FaWhatsapp aria-hidden /> WhatsApp</a>
            </div>
          </div>

          {/* Decorative conversation: an enquiry being written and answered. */}
          <div className="ct-chat" aria-hidden>
            <div className="ct-chat-card">
              <div className="ct-chat-head">
                <span className="ct-chat-dots"><i /><i /><i /></span>
                <b>New enquiry</b>
                <span className="ct-chat-status">● Online</span>
              </div>
              <div className="ct-chat-body">
                <p className="ct-bubble is-me" style={d(600)}>Hi Stagifi 👋 We have 12 vacant listings going live next month.</p>
                <p className="ct-bubble is-me" style={d(1500)}>Can you stage them and set up ListingIQ for our team?</p>
                <span className="ct-typing" style={d(2400)}><i /><i /><i /></span>
                <p className="ct-bubble is-them" style={d(3600)}>Absolutely. Let’s plan the staging and book a ListingIQ walkthrough. ✨</p>
              </div>
              <div className="ct-chat-input"><span>Write a message…</span><b><FaArrowRight /></b></div>
            </div>
            <span className="ct-float ct-float-a"><FaEnvelope /> {SITE.email}</span>
            <span className="ct-float ct-float-b"><FaMapMarkerAlt /> Chicago, IL</span>
          </div>
        </div>
      </section>

      {/* ---------- Enquiry ---------- */}
      <section className="ct-enquiry" id="enquiry" aria-labelledby="ct-enquiry-title">
        <div className="v2-wrap">
          <div className="ct-head" data-reveal="up">
            <p className="v2-eyebrow">Send an enquiry</p>
            <h2 id="ct-enquiry-title">Tell us what you need.</h2>
          </div>
          <div className="ct-enquiry-grid">
            <div className="ct-form-card" data-reveal="up" style={d(80)}>
              <div className="ct-form-top">
                <span className="ct-form-badge" aria-hidden><FaPaperPlane /></span>
                <div><strong>Your enquiry</strong><span>All fields except phone are required.</span></div>
              </div>
              <ContactForm key={selected} defaultInterest={selected} />
            </div>

            <aside className="ct-aside" aria-label="Contact details">
              <div className="ct-method" data-reveal="right" style={d(120)}>
                <span className="ct-ico"><FaEnvelope aria-hidden /></span>
                <div><small>Email</small><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
                <CopyButton value={SITE.email} label="email address" />
              </div>
              <div className="ct-method" data-reveal="right" style={d(200)}>
                <span className="ct-ico"><FaPhoneAlt aria-hidden /></span>
                <div><small>Phone</small><a href={SITE.phoneHref}>{SITE.phone}</a></div>
                <CopyButton value={SITE.phone} label="phone number" />
              </div>
              <a className="ct-method is-link is-wa" href={SITE.whatsapp} target="_blank" rel="noopener" data-reveal="right" style={d(280)}>
                <span className="ct-ico"><FaWhatsapp aria-hidden /></span>
                <div><small>WhatsApp</small><b>Message us</b></div>
                <FaArrowRight className="ct-go" aria-hidden />
              </a>
              <a className="ct-method is-link" href={SITE.mapUrl} target="_blank" rel="noopener" data-reveal="right" style={d(360)}>
                <span className="ct-ico"><FaMapMarkerAlt aria-hidden /></span>
                <div><small>Office</small><b>{SITE.address}</b></div>
                <FaArrowRight className="ct-go" aria-hidden />
              </a>
              <Link className="ct-support" href="/help_support/" data-reveal="right" style={d(440)}>
                <FaLifeRing aria-hidden />
                <div><strong>Already working with us?</strong><span>Visit Help & Support for orders, revisions and accounts.</span></div>
                <FaArrowRight className="ct-go" aria-hidden />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* ---------- What happens next ---------- */}
      <section className="ct-next" aria-labelledby="ct-next-title">
        <div className="v2-wrap">
          <div className="ct-head" data-reveal="up">
            <p className="v2-eyebrow">After you hit send</p>
            <h2 id="ct-next-title">What happens next.</h2>
          </div>
          <ol className="ct-steps" data-reveal="up" style={d(80)}>
            {next.map((s, i) => (
              <li key={s.title} style={d(200 + i * 220)}>
                <span className="ct-step-n">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Routes ---------- */}
      <section className="ct-routes" aria-labelledby="ct-routes-title">
        <div className="v2-wrap">
          <div className="ct-head" data-reveal="up">
            <p className="v2-eyebrow">Choose your next step</p>
            <h2 id="ct-routes-title">How can we work together?</h2>
          </div>
          <Spotlight className="ct-route-grid">
            {routes.map((r, i) => (
              <Link key={r.title} href={r.href} className="ct-route" data-spot data-reveal="up" style={d(i * 100)}>
                <span className="ct-route-ico" aria-hidden>{r.icon}</span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                <b>{r.cta} <FaArrowRight aria-hidden /></b>
              </Link>
            ))}
          </Spotlight>
        </div>
      </section>

      {/* ---------- Office ---------- */}
      <section className="ct-office" aria-labelledby="ct-office-title">
        <div className="v2-wrap ct-office-grid">
          <div className="ct-map" data-reveal="zoom" aria-hidden>
            <svg viewBox="0 0 600 380" preserveAspectRatio="xMidYMid slice">
              <rect width="600" height="380" className="ct-map-land" />
              <path d="M430 0 C 440 80, 470 150, 455 230 S 480 340, 470 380 L 600 380 L 600 0 Z" className="ct-map-lake" />
              <path d="M455 0 C 465 80, 495 150, 480 230 S 505 340, 495 380" className="ct-map-shore" />
              <path d="M0 210 C 120 200, 200 232, 330 214 S 420 196, 452 205" className="ct-map-river" />
              {[40, 95, 150, 205, 260, 315, 370].map((x) => <line key={x} x1={x} y1="0" x2={x - 12} y2="380" className="ct-map-st" />)}
              {[45, 100, 150, 255, 305, 355].map((y) => <line key={y} x1="0" y1={y} x2="440" y2={y + 6} className="ct-map-st" />)}
              <line x1="400" y1="0" x2="388" y2="380" className="ct-map-ave" />
              <line x1="0" y1="168" x2="440" y2="176" className="ct-map-ave" />
              <g transform="translate(396 168)">
                <circle r="34" className="ct-pin-ring" />
                <circle r="34" className="ct-pin-ring is-2" />
                <path d="M0 0 C 0 0 -15 -16 -15 -27 A 15 15 0 1 1 15 -27 C 15 -16 0 0 0 0 Z" className="ct-pin" />
                <circle cy="-27" r="5.5" fill="#fff" />
              </g>
              <text x="470" y="60" className="ct-map-label">Lake Michigan</text>
              <text x="22" y="198" className="ct-map-label">Chicago River</text>
              <rect x="414" y="128" width="104" height="30" rx="15" className="ct-map-chip" /><text x="466" y="148" textAnchor="middle" className="ct-map-tag">Stagifi HQ</text>
            </svg>
          </div>
          <div className="ct-office-copy" data-reveal="left">
            <p className="v2-eyebrow">Visit us</p>
            <h2 id="ct-office-title">On the Magnificent Mile, Chicago.</h2>
            <address>{SITE.address}</address>
            <div className="ct-office-actions">
              <a className="v2-button" href={SITE.mapUrl} target="_blank" rel="noopener">Get Directions <FaArrowRight aria-hidden /></a>
              <a className="v2-button v2-button-secondary" href={SITE.phoneHref}>Call {SITE.phone}</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
