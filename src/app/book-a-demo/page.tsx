import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import DemoForm from "@/components/DemoForm";
import HeroVideo from "@/components/HeroVideo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a Stagifi Product Demo | ListingIQ & Agent Hub",
  description: "Request a demonstration of ListingIQ or Agent Hub to explore workflows relevant to your real estate business.",
};

/** Real ListingIQ screens (sample workspace, anonymized data) for the moving reel. */
const screens = [
  { src: "/listingiq-screens/overview-private.png", label: "Overview" },
  { src: "/listingiq-screens/lead-pool-private.png", label: "Lead Pool" },
  { src: "/listingiq-screens/lead-map-private.png", label: "Lead Map" },
  { src: "/listingiq-screens/persona-private.png", label: "AI Persona" },
  { src: "/listingiq-screens/campaigns-private.png", label: "Campaigns" },
  { src: "/listingiq-screens/followups-private.png", label: "Follow-ups" },
];

const expect = [
  { t: "Your business, first", d: "A conversation about your team, your market and the requirements that matter to you." },
  { t: "A focused walkthrough", d: "We show the available features most relevant to your workflow, not a generic tour." },
  { t: "Clear next steps", d: "We discuss whether the platform fits and what getting started would look like." },
];

export default async function Page({ searchParams }: { searchParams: Promise<{ product?: string | string[] }> }) {
  const { product } = await searchParams;
  const selected = product === "ListingIQ" || product === "Agent Hub" ? product : "";
  return (
    <>
      <section className="po-hero df-hero">
        <HeroVideo src="/hero/chicago-aerial" poster="/hero/chicago-aerial-poster.jpg" />
        <span className="po-hero-shade" aria-hidden />
        <div className="v2-wrap po-hero-grid">
          <div className="po-copy">
            <p className="po-eyebrow">Book a demo</p>
            <h1>See what intelligent real estate technology can do for you.</h1>
            <p className="po-lede">Tell us about your team and objectives so we can walk you through the platform and workflows most relevant to your business.</p>
            <ol className="po-steps">
              {expect.map((s, i) => (
                <li key={s.t} style={{ animationDelay: `${0.45 + i * 0.12}s` }}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <div><strong>{s.t}</strong><p>{s.d}</p></div>
                </li>
              ))}
            </ol>
            <p className="po-contact">Prefer to talk? <a href={SITE.phoneHref}>{SITE.phone}</a> · <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          </div>
          <div className="po-form-card" id="demo-form">
            <DemoForm key={selected} defaultProduct={selected} />
          </div>
        </div>
      </section>

      <section className="po-reel" aria-label="Inside ListingIQ">
        <div className="v2-wrap po-reel-head df-reel-head">
          <Reveal anim="fadeInUp"><p className="v2-eyebrow">Inside ListingIQ</p><h2>The screens you will see in your demo.</h2></Reveal>
          <Reveal anim="fadeInUp" delay={150}><Link className="df-tour-link" href="/work/product-demonstrations/#listingiq-tour">Take the full product tour <span aria-hidden>→</span></Link></Reveal>
        </div>
        <div className="po-marquee">
          <ul className="po-track df-track">
            {[...screens, ...screens].map((s, i) => (
              <li key={i} aria-hidden={i >= screens.length || undefined}>
                <span className="df-chrome" aria-hidden><i /><i /><i /></span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt={i < screens.length ? `ListingIQ ${s.label} screen` : ""} loading="lazy" />
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="v2-wrap df-reel-note">Screens show a sample workspace with anonymized data.</p>
      </section>

      <section className="po-show">
        <div className="v2-wrap po-show-grid">
          <Reveal anim="fadeInLeft" className="po-show-media df-hub-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/home-cards/agent-hub.webp" alt="Agent Hub concept: agent and brokerage apps connected in one workspace" loading="lazy" />
          </Reveal>
          <Reveal anim="fadeInRight" className="po-show-copy">
            <p className="v2-eyebrow">Agent Hub</p>
            <h2>One place for every agent workflow.</h2>
            <p>Centralize the apps, documents and tasks your agents and brokerage rely on. In the demo we map it to the tools your team already uses.</p>
            <a className="v2-button" href="#demo-form">Request My Demo <span aria-hidden>↑</span></a>
            <p className="df-hub-note">Concept visual. Your live demo shows your own workflows.</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
