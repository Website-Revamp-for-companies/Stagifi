import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { HeroMotion } from "@/components/Intro";
import { PhraseMarquee } from "@/components/PhraseMarquee";
import StagingShowcase from "@/components/StagingShowcase";
import { cases, pictures, rooms } from "@/lib/experience";
import SReveal from "@/components/SReveal";
import Img from "@/components/Img";

export const metadata: Metadata = {
  title: "Our Work | Stagifi",
  description: "Explore product demos, Chicago case studies, staging and immersive portfolios.",
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const categories = [
  {
    kicker: "Software & AI", name: "Product Demonstrations", headline: "See ListingIQ and Agent Hub at work.",
    body: "Walk through the workflows behind our proprietary platforms, from seller intelligence and lead nurturing to day-to-day brokerage operations.",
    points: ["Seller signals, lead pool and campaigns", "AI persona conversations and handoffs", "Unified listings, leads and team workspace"],
    href: "/work/product-demonstrations/", cta: "View Demos", img: "/listingiq-banners/listingiq-2.webp", alt: "ListingIQ: leads that are ready to close",
  },
  {
    kicker: "Chicago properties", name: "Case Studies", headline: "Real properties. New perspectives.",
    body: "Three Chicago listings and the presentation decisions behind them, from vacant apartments to compact spaces that needed a clearer story.",
    points: ["Sunnyside Avenue: vacant to welcoming", "Fairfield Avenue: making compact space work", "Trumbull Avenue: a refreshed presentation"],
    href: "/work/case-studies/", cta: "Read Case Studies", img: cases[0].image, alt: "Sunnyside Avenue staged interior",
  },
  {
    kicker: "Before & after", name: "Virtual Staging Portfolio", headline: "Original rooms, digitally furnished.",
    body: "Compare original listing photos with staged results across living rooms, bedrooms, dining areas and children's rooms.",
    points: ["Side-by-side before and after comparisons", "Multiple room types and design styles", "Realistic furniture, lighting and scale"],
    href: "/work/virtual-staging-portfolio/", cta: "Browse Portfolio", img: rooms[0].after, alt: "Virtually staged living room",
  },
  {
    kicker: "Architecture & VR", name: "3D & Immersive Portfolio", headline: "Spaces you can explore before they're built.",
    body: "Exterior and interior renders, 3D floor plans and interactive experiences that communicate scale, material and atmosphere.",
    points: ["Photoreal exterior and interior renders", "3D floor plans for layout clarity", "360° and interactive spatial tours"],
    href: "/work/3d-immersive-portfolio/", cta: "Explore 3D Work", img: pictures.architecture, alt: "Architectural exterior render",
  },
];

export default function WorkPage() {
  return (
    <div className="v2-home">
      <HeroMotion className="v2-home-hero lux-hero-sub"><div className="lux-bg" aria-hidden><span className="lux-orb lux-orb-a" /><span className="lux-orb lux-orb-b" /><span className="lux-grid" /></div>
        <div className="v2-wrap lux-inner">
          <p className="lux-kicker lux-a"><span />Our Work<span /></p>
          <h1 className="lux-title"><span className="lux-line"><span>Ideas made</span></span><span className="lux-line"><span><em>visible.</em></span></span></h1>
          <p className="lux-lead lux-a">From intelligent software to immersive property visualization, explore how our work translates into real estate experiences.</p>
          <div className="v2-button-row lux-actions lux-a"><a className="v2-button" href="#portfolio">Explore the Work <span aria-hidden>↓</span></a><Link className="v2-button v2-button-secondary" href="/contact/">Discuss a Project <span aria-hidden>↗</span></Link></div>
          <div className="lux-stage lux-a"><div className="lux-visual lux-mosaic">
            {categories.map((c) => <figure key={c.href}><Img src={c.img} alt="" sizes="(max-width: 900px) 50vw, 26vw" loading="eager" /><figcaption>{c.name}</figcaption></figure>)}
            <figure><Img src={cases[2].image} alt="" sizes="(max-width: 900px) 50vw, 26vw" loading="eager" /><figcaption>{cases[2].name}</figcaption></figure>
          </div></div>
        </div>
      </HeroMotion>

      <PhraseMarquee label="Portfolio areas" items={categories.map((c) => c.name)} />

      <SReveal className="v2-home-section" id="portfolio"><div className="v2-wrap">
        <div className="v2-section-head" data-reveal="up"><p className="v2-eyebrow">Selected work</p><h2 className="v2-heading">Choose what you want <span className="v2-grad">to explore.</span></h2><p className="v2-section-intro">Four collections spanning the software we build and the visual work we create for properties and projects.</p></div>
        <div className="pp-rows">
          {categories.map((c, i) => (
            <article key={c.href} className={`pp-row ${i % 2 ? "is-flip" : ""}`}>
              <Link href={c.href} className="pp-media" data-reveal={i % 2 ? "right" : "left"} aria-label={c.cta}><Img src={c.img} alt={c.alt} sizes="(max-width: 900px) 94vw, 50vw" /><span className="pp-badge">{String(i + 1).padStart(2, "0")}</span></Link>
              <div className="pp-copy" data-reveal={i % 2 ? "left" : "right"} style={d(120)}>
                <p className="v2-card-index">{String(i + 1).padStart(2, "0")} / {c.kicker}</p>
                <h3>{c.name}</h3>
                <h4>{c.headline}</h4>
                <p>{c.body}</p>
                <ul className="pp-points">{c.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                <div className="v2-button-row"><Link className="v2-button" href={c.href}>{c.cta} <span aria-hidden>↗</span></Link></div>
              </div>
            </article>
          ))}
        </div>
      </div></SReveal>

      <section className="v2-home-section v2-section-tight"><div className="v2-wrap">
        <div className="v2-section-head" data-reveal="up"><p className="v2-eyebrow">Featured case studies</p><h2 className="v2-heading">Stories behind <span className="v2-grad">the transformations.</span></h2></div>
        <div className="v2-capability-grid">
          {cases.map((c, i) => (
            <Link key={c.href} href={c.href} className="v2-capability-card" data-reveal="up" style={d(i * 110)}>
              <div className="v2-card-media"><Img src={c.image} alt={`${c.name}, Chicago`} sizes="(max-width: 700px) 94vw, (max-width: 1100px) 50vw, 34vw" /><span>{String(i + 1).padStart(2, "0")}</span></div>
              <div className="v2-capability-body"><p>{c.address}</p><h3>{c.name}</h3><b aria-hidden>↗</b></div>
            </Link>
          ))}
        </div>
      </div></section>

      <section className="v2-home-section v2-section-tight"><div className="v2-wrap">
        <div className="pp-row is-flip">
          <div className="sv-showcase" data-reveal="right"><StagingShowcase /></div>
          <div className="pp-copy" data-reveal="left" style={d(120)}>
            <p className="v2-card-index">Interactive preview</p>
            <h3>Before. After.</h3>
            <h4>Flip between the original and the staged room.</h4>
            <p>Every image comes from real Stagifi projects. Pick a room and watch it change from empty to move-in ready.</p>
            <div className="v2-button-row"><Link className="v2-button" href="/work/virtual-staging-portfolio/">Full Portfolio <span aria-hidden>↗</span></Link><Link className="v2-button v2-button-secondary" href="/virtual-staging/">Stage a Room <span aria-hidden>→</span></Link></div>
          </div>
        </div>
      </div></section>

      <section className="v2-final-cta"><div className="v2-wrap">
        <div className="v2-cta-panel" data-reveal="zoom">
          <p className="v2-eyebrow">Start a conversation</p>
          <h2>Let&apos;s make your next project <span className="v2-grad-light">happen.</span></h2>
          <p>Tell us what you have in mind, from a single listing to a full platform, and we&apos;ll explore the right approach.</p>
          <div className="v2-button-row"><Link className="v2-button v2-button-light" href="/contact/">Discuss a Project <span aria-hidden>↗</span></Link><Link className="v2-button v2-button-ghost" href="/services/">Explore Services <span aria-hidden>→</span></Link></div>
        </div>
      </div></section>
    </div>
  );
}
