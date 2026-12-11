import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { HeroMotion } from "@/components/Intro";
import { PhraseMarquee } from "@/components/PhraseMarquee";
import SReveal from "@/components/SReveal";
import Img from "@/components/Img";

export const metadata: Metadata = {
  title: "Real Estate Technology Products | Stagifi",
  description: "Explore ListingIQ for AI-assisted seller lead generation and Agent Hub for centralized real estate operations.",
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const products = [
  {
    index: "01", name: "ListingIQ", kicker: "AI-powered seller lead generation", headline: "Discover and nurture seller opportunities.",
    body: "For agents and brokerages seeking a more structured approach to lead discovery, dormant lead reactivation, engagement and follow-up.",
    points: ["Rediscover overlooked and dormant contacts", "Identify potential sellers with AI-assisted signals", "Engage, nurture and follow up with structure"],
    href: "/products/listingiq/", cta: "Explore ListingIQ", img: "/product-graphics/listingiq.webp", alt: "ListingIQ lead intelligence dashboard: new leads, pipeline, automated follow-ups and analytics",
  },
  {
    index: "02", name: "Agent Hub", kicker: "Unified real estate operations", headline: "Centralize your real estate operations.",
    body: "For agents and brokerage leaders seeking one workspace for leads, listings, marketing, resources and team workflows.",
    points: ["Leads and appointments in one place", "Listings, valuations and CMA workflows", "Marketing, resources and team operations"],
    href: "/products/agent-hub/", cta: "Explore Agent Hub", img: "/home-cards/agent-hub.webp", alt: "Agent Hub unified real estate workspace",
  },
];

const screens = [
  { title: "Lead map", body: "See where seller opportunities sit across your market.", img: "/home-cards/lead-map.webp" },
  { title: "Lead pool", body: "Organize contacts and prioritize who to engage next.", img: "/home-cards/lead-pool.webp" },
  { title: "Campaigns", body: "Run structured outreach to re-engage dormant leads.", img: "/home-cards/campaigns.webp" },
  { title: "Follow-ups", body: "Keep conversations moving with clear next steps.", img: "/home-cards/followups.webp" },
];

const startingPoints = [
  { need: "Need more seller conversations?", answer: "Start with ListingIQ.", href: "/products/listingiq/", img: "/listingiq-banners/listingiq-3.webp", alt: "ListingIQ seller lead generation" },
  { need: "Need a clearer picture of your daily business?", answer: "Explore Agent Hub.", href: "/products/agent-hub/", img: "/home-cards/operate.webp", alt: "Brokerage operations workspace" },
  { need: "Looking for a tailored workflow?", answer: "Talk to our team.", href: "/contact/", img: "/home-cards/ai-automation.webp", alt: "Tailored AI workflow automation" },
];

export default function ProductsPage() {
  return (
    <div className="v2-home">
      <HeroMotion className="v2-home-hero lux-hero-sub"><div className="lux-bg" aria-hidden><span className="lux-orb lux-orb-a" /><span className="lux-orb lux-orb-b" /><span className="lux-grid" /></div>
        <div className="v2-wrap lux-inner">
          <p className="lux-kicker lux-a"><span />Proprietary PropTech Products<span /></p>
          <h1 className="lux-title"><span className="lux-line"><span>Built for the business</span></span><span className="lux-line"><span>of <em>real estate.</em></span></span></h1>
          <p className="lux-lead lux-a">Explore intelligent platforms that help real estate professionals uncover opportunities, manage daily operations and make better-informed decisions.</p>
          <div className="v2-button-row lux-actions lux-a"><Link className="v2-button" href="/book-a-demo/">Book a Product Demo <span aria-hidden>↗</span></Link><a className="v2-button v2-button-secondary" href="#compare">Compare Products <span aria-hidden>↓</span></a></div>
          <div className="lux-stage lux-a"><div className="lux-visual lux-duo">
            <figure><Img src="/home-cards/agent-hub.webp" alt="Agent Hub workspace" sizes="(max-width: 900px) 50vw, 34vw" loading="eager" /><figcaption>Agent Hub</figcaption></figure>
            <figure style={{ aspectRatio: "1672 / 941" }}><Img src="/product-graphics/listingiq.webp" alt="ListingIQ lead intelligence dashboard: new leads, pipeline, automated follow-ups and analytics" sizes="(max-width: 900px) 50vw, 34vw" loading="eager" style={{ objectPosition: "center" }} /><figcaption>ListingIQ</figcaption></figure>
          </div></div>
        </div>
      </HeroMotion>

      <PhraseMarquee label="Product capabilities" items={["Seller Intelligence", "Lead Reactivation", "Unified Operations", "Listings & CMA", "Team Visibility"]} />

      <SReveal className="v2-home-section" id="compare"><div className="v2-wrap">
        <div className="v2-section-head" data-reveal="up"><p className="v2-eyebrow">Product comparison</p><h2 className="v2-heading">Two platforms. <span className="v2-grad">One technology vision.</span></h2><p className="v2-section-intro">Each product solves a different challenge, and both are built around the way real estate teams actually work.</p></div>
        <div className="pp-rows">
          {products.map((p, i) => (
            <article key={p.name} className={`pp-row ${i % 2 ? "is-flip" : ""}`}>
              <Link href={p.href} className="pp-media" data-reveal={i % 2 ? "right" : "left"} aria-label={p.cta}><Img src={p.img} alt={p.alt} sizes="(max-width: 900px) 94vw, 50vw" /><span className="pp-badge">{p.index}</span></Link>
              <div className="pp-copy" data-reveal={i % 2 ? "left" : "right"} style={d(120)}>
                <p className="v2-card-index">{p.index} / {p.kicker}</p>
                <h3>{p.name}</h3>
                <h4>{p.headline}</h4>
                <p>{p.body}</p>
                <ul className="pp-points">{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                <div className="v2-button-row"><Link className="v2-button" href={p.href}>{p.cta} <span aria-hidden>↗</span></Link><Link className="v2-button v2-button-secondary" href="/book-a-demo/">Book a Demo <span aria-hidden>→</span></Link></div>
              </div>
            </article>
          ))}
        </div>
      </div></SReveal>

      <section className="v2-home-section v2-section-tight"><div className="v2-wrap">
        <div className="v2-section-head" data-reveal="up"><p className="v2-eyebrow">Inside ListingIQ</p><h2 className="v2-heading">From signal to <span className="v2-grad">conversation.</span></h2><p className="v2-section-intro">A closer look at the workflows that help agents find, engage and follow up with potential sellers.</p></div>
        <div className="v2-workflow">
          {screens.map((s, i) => (
            <article key={s.title} data-reveal="up" style={d(i * 110)}>
              <div className="v2-card-media"><Img src={s.img} alt={`ListingIQ ${s.title.toLowerCase()} screen`} sizes="(max-width: 700px) 94vw, (max-width: 1100px) 50vw, 34vw" /></div>
              <div><b>{String(i + 1).padStart(2, "0")} / ListingIQ</b><h3>{s.title}</h3><p>{s.body}</p></div>
            </article>
          ))}
        </div>
      </div></section>

      <section className="v2-home-section"><div className="v2-wrap">
        <div className="v2-section-head" data-reveal="up"><p className="v2-eyebrow">Choose your starting point</p><h2 className="v2-heading">Start where the <span className="v2-grad">need is greatest.</span></h2></div>
        <div className="v2-capability-grid">
          {startingPoints.map((s, i) => (
            <Link key={s.need} href={s.href} className="v2-capability-card" data-reveal="up" style={d(i * 110)}>
              <div className="v2-card-media"><Img src={s.img} alt={s.alt} sizes="(max-width: 700px) 94vw, (max-width: 1100px) 50vw, 34vw" /><span>{String(i + 1).padStart(2, "0")}</span></div>
              <div className="v2-capability-body"><p>{s.need}</p><h3>{s.answer}</h3><b aria-hidden>↗</b></div>
            </Link>
          ))}
        </div>
      </div></section>

      <section className="v2-final-cta"><div className="v2-wrap">
        <div className="v2-cta-panel" data-reveal="zoom">
          <p className="v2-eyebrow">See it in action</p>
          <h2>Find the platform that fits <span className="v2-grad-light">your business.</span></h2>
          <p>Walk through ListingIQ and Agent Hub with our team and explore the right starting point for your agents, teams or brokerage.</p>
          <div className="v2-button-row"><Link className="v2-button v2-button-light" href="/book-a-demo/">Request a Demo <span aria-hidden>↗</span></Link><Link className="v2-button v2-button-ghost" href="/contact/">Talk to Our Team <span aria-hidden>→</span></Link></div>
        </div>
      </div></section>
    </div>
  );
}
