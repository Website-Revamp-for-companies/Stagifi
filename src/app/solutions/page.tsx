import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { HeroMotion } from "@/components/Intro";
import { PhraseMarquee } from "@/components/PhraseMarquee";
import SReveal from "@/components/SReveal";
import Img from "@/components/Img";

export const metadata: Metadata = {
  title: "PropTech Solutions for Real Estate Businesses | Stagifi",
  description: "Explore technology solutions for lead generation, brokerage operations, property marketing, automation and immersive experiences.",
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const solutions = [
  { title: "Lead Generation & Seller Intelligence", body: "Identify and nurture potential sellers with ListingIQ.", tag: "Powered by ListingIQ", href: "/solutions/lead-generation/", img: "/listingiq-banners/listingiq-3.webp", alt: "ListingIQ seller intelligence on a laptop in a modern home" },
  { title: "Brokerage Operations", body: "Centralize daily workflows and team visibility with Agent Hub.", tag: "Powered by Agent Hub", href: "/solutions/brokerage-operations/", img: "/home-cards/operate.webp", alt: "Brokerage operations workspace" },
  { title: "Property Marketing", body: "Present properties through staging, visualization and digital content.", tag: "Staging · 3D · Creative", href: "/solutions/property-marketing/", img: "/home-cards/property-marketing.webp", alt: "Property marketing presentation with staged interior and floor plan" },
  { title: "AI & Workflow Automation", body: "Reduce repetitive work through tailored intelligent workflows.", tag: "Custom AI workflows", href: "/solutions/ai-automation/", img: "/home-cards/ai-automation.webp", alt: "AI workflow automation interface" },
  { title: "Immersive Experiences", body: "Explore properties and environments through interactive 3D and VR.", tag: "3D · VR · 360°", href: "/solutions/immersive-experiences/", img: "/home-cards/immersive.webp", alt: "Immersive 3D property experience" },
];

const approach = [
  { title: "Start with the challenge", body: "We begin with the problem your business needs to solve, not a predefined package." },
  { title: "Match the right mix", body: "Combine proprietary products, AI-enabled workflows and specialized services where they fit." },
  { title: "Configure and create", body: "Shape the platforms, workflows and visual assets around your team and market." },
  { title: "Refine with use", body: "Review what is working and improve the workflows that create the most value." },
];

export default function SolutionsPage() {
  return (
    <div className="v2-home">
      <HeroMotion className="v2-home-hero lux-hero-sub"><div className="lux-bg" aria-hidden><span className="lux-orb lux-orb-a" /><span className="lux-orb lux-orb-b" /><span className="lux-grid" /></div>
        <div className="v2-wrap lux-inner">
          <p className="lux-kicker lux-a"><span />PropTech Solutions<span /></p>
          <h1 className="lux-title"><span className="lux-line"><span>Solve real estate challenges</span></span><span className="lux-line"><span>with <em>intelligent technology.</em></span></span></h1>
          <p className="lux-lead lux-a">Find the right combination of proprietary products, AI-enabled workflows and specialized services for your business.</p>
          <div className="v2-button-row lux-actions lux-a"><Link className="v2-button" href="/contact/">Discuss Your Requirements <span aria-hidden>↗</span></Link><a className="v2-button v2-button-secondary" href="#solutions">Explore Solutions <span aria-hidden>↓</span></a></div>
          <div className="lux-stage lux-a"><div className="lux-visual lux-mosaic">
            {solutions.map((s) => <figure key={s.title}><Img src={s.img} alt="" sizes="(max-width: 900px) 50vw, 40vw" loading="eager" /><figcaption>{s.title}</figcaption></figure>)}
          </div></div>
        </div>
      </HeroMotion>

      <PhraseMarquee label="Solution areas" items={solutions.map((s) => s.title.replace(" & Seller Intelligence", ""))} />

      <SReveal className="v2-home-section" id="solutions"><div className="v2-wrap">
        <div className="v2-section-head" data-reveal="up"><p className="v2-eyebrow">Solution categories</p><h2 className="v2-heading">Technology for every <span className="v2-grad">stage of the business.</span></h2><p className="v2-section-intro">From finding the next seller to presenting the finished property, choose the solution that fits the challenge in front of you.</p></div>
        <div className="sl-bento">
          {solutions.map((s, i) => (
            <Link key={s.title} href={s.href} className={`sl-tile ${i === 0 ? "is-feature" : ""}`} data-reveal="up" style={d((i % 3) * 110)}>
              <Img src={s.img} alt={s.alt} sizes="(max-width: 700px) 94vw, (max-width: 1100px) 50vw, 60vw" />
              <div className="sl-tile-copy">
                <span className="sl-tile-tag">{String(i + 1).padStart(2, "0")} · {s.tag}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <span className="sl-tile-link">Explore solution <b aria-hidden>↗</b></span>
              </div>
            </Link>
          ))}
        </div>
      </div></SReveal>

      <section className="v2-home-section v2-section-tight"><div className="v2-wrap">
        <div className="v2-section-head" data-reveal="up"><p className="v2-eyebrow">How we work</p><h2 className="v2-heading">Start with the challenge. <span className="v2-grad">Build the right fit.</span></h2></div>
        <ol className="sl-steps">
          {approach.map((a, i) => (
            <li key={a.title} data-reveal="up" style={d(i * 120)}><span>{String(i + 1).padStart(2, "0")}</span><h3>{a.title}</h3><p>{a.body}</p></li>
          ))}
        </ol>
      </div></section>

      <section className="v2-final-cta"><div className="v2-wrap">
        <div className="v2-cta-panel" data-reveal="zoom">
          <p className="v2-eyebrow">Let&apos;s talk</p>
          <h2>Start with the challenge. <span className="v2-grad-light">We&apos;ll explore the right solution.</span></h2>
          <p>Tell us what is slowing your business down or where you want to grow, and we&apos;ll help you find the right combination of products and services.</p>
          <div className="v2-button-row"><Link className="v2-button v2-button-light" href="/contact/">Talk to Our Team <span aria-hidden>↗</span></Link><Link className="v2-button v2-button-ghost" href="/products/">Explore Products <span aria-hidden>→</span></Link></div>
        </div>
      </div></section>
    </div>
  );
}
