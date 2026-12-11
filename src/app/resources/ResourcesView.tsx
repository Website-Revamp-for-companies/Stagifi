import type { CSSProperties } from "react";
import Link from "next/link";
import { HeroMotion } from "@/components/Intro";
import { PhraseMarquee } from "@/components/PhraseMarquee";
import InsightLibrary from "@/components/InsightLibrary";
import { insights } from "@/lib/insights";
import { pictures, rooms } from "@/lib/experience";
import SReveal from "@/components/SReveal";
import Img from "@/components/Img";


const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const more = [
  { need: "Need help with an order or account?", answer: "Visit Help & Support.", href: "/help_support/", img: "/home-cards/operate.webp", alt: "Support workspace" },
  { need: "Want to see the products first?", answer: "Watch product demos.", href: "/work/product-demonstrations/", img: "/listingiq-banners/listingiq-2.webp", alt: "ListingIQ: leads that are ready to close" },
  { need: "Looking for visual inspiration?", answer: "Browse our portfolio.", href: "/work/virtual-staging-portfolio/", img: rooms[1].after, alt: "Staged dining and living room" },
];

/** The Resources page. `focus` is a guide slug: the library scrolls to and highlights that guide. */
export default function ResourcesView({ focus }: { focus?: string }) {
  return (
    <div className="v2-home">
      <HeroMotion className="v2-home-hero lux-hero-sub"><div className="lux-bg" aria-hidden><span className="lux-orb lux-orb-a" /><span className="lux-orb lux-orb-b" /><span className="lux-grid" /></div>
        <div className="v2-wrap lux-inner">
          <p className="lux-kicker lux-a"><span />Resources &amp; Insights<span /></p>
          <h1 className="lux-title"><span className="lux-line"><span>A sharper perspective</span></span><span className="lux-line"><span>on <em>real estate.</em></span></span></h1>
          <p className="lux-lead lux-a">Practical guidance for property marketing, intelligent workflows and the technology shaping the real estate business.</p>
          <div className="v2-button-row lux-actions lux-a"><a className="v2-button" href="#library">Browse the Library <span aria-hidden>↓</span></a><Link className="v2-button v2-button-secondary" href="/help_support/">Get Support <span aria-hidden>↗</span></Link></div>
          <div className="lux-stage lux-a"><div className="lux-visual lux-duo">
            <figure><Img src={pictures.render} alt="Architectural interior visualization" sizes="(max-width: 900px) 50vw, 34vw" loading="eager" /><figcaption>Property marketing</figcaption></figure>
            <figure><Img src="/home-cards/ai-automation.webp" alt="AI workflow interface" sizes="(max-width: 900px) 50vw, 34vw" loading="eager" /><figcaption>AI in real estate</figcaption></figure>
          </div></div>
        </div>
      </HeroMotion>

      <PhraseMarquee label="Topics" items={[...new Set(insights.map((i) => i.category))]} />

      <SReveal className="v2-home-section" id="library"><div className="v2-wrap">
        <div className="v2-section-head" data-reveal="up"><p className="v2-eyebrow">The knowledge library</p><h2 className="v2-heading">Find something <span className="v2-grad">useful today.</span></h2><p className="v2-section-intro">Short, practical guides you can apply to your listings, pipeline and team workflows.</p></div>
        <div data-reveal="up"><InsightLibrary focus={focus} /></div>
      </div></SReveal>

      <section className="v2-home-section v2-section-tight"><div className="v2-wrap">
        <div className="v2-section-head" data-reveal="up"><p className="v2-eyebrow">More resources</p><h2 className="v2-heading">Keep <span className="v2-grad">exploring.</span></h2></div>
        <div className="v2-capability-grid">
          {more.map((s, i) => (
            <Link key={s.href} href={s.href} className="v2-capability-card" data-reveal="up" style={d(i * 110)}>
              <div className="v2-card-media"><Img src={s.img} alt={s.alt} sizes="(max-width: 700px) 94vw, (max-width: 1100px) 50vw, 34vw" /><span>{String(i + 1).padStart(2, "0")}</span></div>
              <div className="v2-capability-body"><p>{s.need}</p><h3>{s.answer}</h3><b aria-hidden>↗</b></div>
            </Link>
          ))}
        </div>
      </div></section>

      <section className="v2-final-cta"><div className="v2-wrap">
        <div className="v2-cta-panel" data-reveal="zoom">
          <p className="v2-eyebrow">Put these ideas to work</p>
          <h2>Turn insight into <span className="v2-grad-light">action.</span></h2>
          <p>Talk to our team about the products, workflows and services that fit your business.</p>
          <div className="v2-button-row"><Link className="v2-button v2-button-light" href="/contact/">Talk to Our Team <span aria-hidden>↗</span></Link><Link className="v2-button v2-button-ghost" href="/book-a-demo/">Book a Demo <span aria-hidden>→</span></Link></div>
        </div>
      </div></section>
    </div>
  );
}
