import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import OrderForm from "@/components/OrderForm";
import ProofStrip from "@/components/ProofStrip";
import HeroVideo from "@/components/HeroVideo";
import BeforeAfter from "@/components/BeforeAfter";
import { SITE } from "@/lib/site";
import { portfolio } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Place a Virtual Staging Order | Stagifi",
  description: "Submit your property visualization requirements and start a custom staging, decluttering or renovation project with Stagifi.",
};

const U = "/images/order";

/** Finished rooms for the moving reel: the "after" side of published work. */
const reel = portfolio.filter((p) => !p.title.startsWith("Staged room") && !p.title.startsWith("Decluttered room")).slice(0, 10);

const steps = [
  { t: "Choose your services", d: "Pick staging, decluttering, renovation, 360 or 3D: one or several." },
  { t: "We get in touch", d: "Our team contacts you to collect your photos and confirm the brief." },
  { t: "Receive your images", d: "Typical delivery is 1–2 days, ready for your listing." },
];

export default function Page() {
  return (
    <>
      <section className="po-hero">
        <HeroVideo src="/hero/chicago-aerial" poster="/hero/chicago-aerial-poster.jpg" />
        <span className="po-hero-shade" aria-hidden />
        <div className="v2-wrap po-hero-grid">
          <div className="po-copy">
            <p className="po-eyebrow">Place an order</p>
            <h1>Start your property transformation.</h1>
            <p className="po-lede">Tell us what you need and our team will turn your listing photos into rooms buyers remember.</p>
            <ol className="po-steps">
              {steps.map((s, i) => (
                <li key={s.t} style={{ animationDelay: `${0.45 + i * 0.12}s` }}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <div><strong>{s.t}</strong><p>{s.d}</p></div>
                </li>
              ))}
            </ol>
            <p className="po-contact">Prefer to talk? <a href={SITE.phoneHref}>{SITE.phone}</a> · <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          </div>
          <div className="po-form-card" id="order-form">
            <OrderForm />
          </div>
        </div>
      </section>

      <section className="po-reel" aria-label="Recent transformations">
        <div className="v2-wrap po-reel-head">
          <Reveal anim="fadeInUp"><p className="v2-eyebrow">Recent work</p><h2>Rooms we have transformed.</h2></Reveal>
        </div>
        <div className="po-marquee">
          <ul className="po-track">
            {[...reel, ...reel].map((p, i) => (
              <li key={i} aria-hidden={i >= reel.length || undefined}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.after} alt={i < reel.length ? `${p.title}, after Stagifi` : ""} loading="lazy" className={p.service === "/360-virtual-staging/" ? "po-crop" : undefined} />
                <span>{p.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="po-show">
        <div className="v2-wrap po-show-grid">
          <Reveal anim="fadeInLeft" className="po-show-media">
            <BeforeAfter before={`${U}/swipe3before.webp`} after={`${U}/swipe3After.webp`} altBefore="Empty open-plan living room" altAfter="The same room virtually staged" />
          </Reveal>
          <Reveal anim="fadeInRight" className="po-show-copy">
            <p className="v2-eyebrow">See the difference</p>
            <h2>From empty to unforgettable.</h2>
            <p>Drag the slider to compare. Every order is styled to the property and the buyer you want to reach.</p>
            <a className="v2-button" href="#order-form">Start My Order <span aria-hidden>↑</span></a>
          </Reveal>
        </div>
        <div className="v2-wrap">
          <ProofStrip className="po-proof" />
        </div>
      </section>
    </>
  );
}
