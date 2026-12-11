import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { HeroMotion } from "@/components/Intro";
import { PhraseMarquee } from "@/components/PhraseMarquee";
import StagingShowcase from "@/components/StagingShowcase";
import SReveal from "@/components/SReveal";
import { servicePrices, services } from "@/lib/site";
import { pictures, rooms } from "@/lib/experience";
import Img from "@/components/Img";

export const metadata: Metadata = {
  title: "Real Estate Technology & Digital Services | Stagifi",
  description: "Explore Stagifi's virtual staging, architectural visualization, VR, software, IDX, marketing and creative services.",
  alternates: { canonical: "/services/" },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Visual + tag for each service, keyed by href from `services` in lib/site. */
const visuals: Record<string, { img: string; tag: string }> = {
  "/virtual-staging/": { img: rooms[0].after, tag: "Furnish empty rooms" },
  "/decluttering/": { img: rooms[2].after, tag: "Clean, focused photos" },
  "/virtual-renovation/": { img: pictures.interior, tag: "Preview new finishes" },
  "/virtual-staging-decluttering/": { img: rooms[1].after, tag: "Clear + furnish" },
  "/360-virtual-staging/": { img: pictures.render, tag: "360° tours" },
  "/3d-architectural-visualization/": { img: pictures.architecture, tag: "Exteriors · Interiors · Floor plans" },
  "/interactive-vr-simulations/": { img: "/home-cards/immersive.webp", tag: "VR · Training · Simulation" },
  "/custom-software-development/": { img: "/home-cards/ai-automation.webp", tag: "Web · Mobile · Enterprise" },
  "/idx/": { img: "/home-cards/idx-website.webp", tag: "MLS search · Lead capture" },
  "/digital-marketing/": { img: "/home-cards/digital-marketing.webp", tag: "SEO · PPC · Social" },
  "/graphic-design/": { img: "/home-cards/property-marketing.webp", tag: "Brand · Print · Social" },
  "/video-editing/": { img: pictures.architecture2, tag: "Property & brand video" },
};

const groups = [
  {
    id: "visualization", eyebrow: "Property visualization", title: <>Help buyers see <span className="v2-grad">what&apos;s possible.</span></>,
    intro: "Photo-based staging, cleanup and renovation previews that make listings easier to understand and more inviting to explore.",
    hrefs: ["/virtual-staging/", "/decluttering/", "/virtual-renovation/", "/virtual-staging-decluttering/", "/360-virtual-staging/"],
  },
  {
    id: "immersive", eyebrow: "3D & immersive", title: <>Present spaces <span className="v2-grad">before they exist.</span></>,
    intro: "Architectural renders and interactive environments for projects still on paper, or experiences that need to be explored rather than viewed.",
    hrefs: ["/3d-architectural-visualization/", "/interactive-vr-simulations/"],
  },
  {
    id: "digital", eyebrow: "Digital, software & creative", title: <>Build the tools and content <span className="v2-grad">your brand runs on.</span></>,
    intro: "Websites, software, marketing and creative production shaped around the way your real estate business works.",
    hrefs: ["/custom-software-development/", "/idx/", "/digital-marketing/", "/graphic-design/", "/video-editing/"],
  },
];

const process = [
  { title: "Share the brief", body: "Tell us about the property, project or goal, and send any photos, plans or references." },
  { title: "Agree the scope", body: "We confirm deliverables, style direction, timing and the format you need." },
  { title: "Create and review", body: "Our team produces the work and shares it with you for feedback and revisions." },
  { title: "Deliver and launch", body: "Receive final files ready for listings, presentations, campaigns or deployment." },
];

const byHref = new Map(services.map((s) => [s.href, s]));

export default function ServicesPage() {
  return (
    <div className="v2-home">
      <HeroMotion className="v2-home-hero lux-hero-sub"><div className="lux-bg" aria-hidden><span className="lux-orb lux-orb-a" /><span className="lux-orb lux-orb-b" /><span className="lux-grid" /></div>
        <div className="v2-wrap lux-inner">
          <p className="lux-kicker lux-a"><span />Specialized Services<span /></p>
          <h1 className="lux-title"><span className="lux-line"><span>Specialized services.</span></span><span className="lux-line"><span><em>Technology-driven results.</em></span></span></h1>
          <p className="lux-lead lux-a">From property visuals to custom real estate software, we combine digital expertise and creative precision to deliver work shaped around your objectives.</p>
          <div className="v2-button-row lux-actions lux-a"><a className="v2-button" href="#services">Find Your Service <span aria-hidden>↓</span></a><Link className="v2-button v2-button-secondary" href="/contact/">Discuss a Project <span aria-hidden>↗</span></Link></div>
          <div className="lux-stage lux-a"><div className="lux-visual lux-mosaic">
            {["/virtual-staging/", "/3d-architectural-visualization/", "/custom-software-development/", "/virtual-renovation/", "/digital-marketing/"].map((href) => (
              <figure key={href}><Img src={visuals[href].img} alt="" sizes="(max-width: 900px) 50vw, 40vw" loading="eager" /><figcaption>{byHref.get(href)?.label}</figcaption></figure>
            ))}
          </div></div>
        </div>
      </HeroMotion>

      <PhraseMarquee label="Service areas" items={["Virtual Staging", "3D Visualization", "Immersive VR", "IDX Websites", "Custom Software", "Digital Marketing"]} />

      <div id="services">
        {groups.map((g, gi) => {
          const inner = <div className="v2-wrap">
            <div className="v2-section-head" data-reveal="up"><p className="v2-eyebrow">{String(gi + 1).padStart(2, "0")} / {g.eyebrow}</p><h2 className="v2-heading">{g.title}</h2><p className="v2-section-intro">{g.intro}</p></div>
            <div className="sl-bento">
              {g.hrefs.map((href, i) => {
                const s = byHref.get(href);
                if (!s) return null;
                return (
                  <Link key={href} href={href} className={`sl-tile ${i === 0 ? "is-feature" : ""}`} data-reveal="up" style={d((i % 3) * 110)}>
                    <Img src={visuals[href].img} alt={`${s.label} example`} sizes="(max-width: 700px) 94vw, (max-width: 1100px) 50vw, 60vw" />
                    <div className="sl-tile-copy">
                      <span className="sl-tile-tag">{visuals[href].tag}</span>
                      {servicePrices[href] && <span className="sl-tile-tag sl-tile-price">{servicePrices[href].short}</span>}
                      <h3>{s.label}</h3>
                      <p>{s.description}</p>
                      <span className="sl-tile-link">Explore service <b aria-hidden>↗</b></span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>;
          return gi === 0
            ? <SReveal key={g.id} className="v2-home-section" id={g.id}>{inner}</SReveal>
            : <section key={g.id} className="v2-home-section v2-section-tight" id={g.id}>{inner}</section>;
        })}
      </div>

      <section className="v2-home-section"><div className="v2-wrap">
        <div className="pp-row">
          <div className="sv-showcase" data-reveal="left"><StagingShowcase /></div>
          <div className="pp-copy" data-reveal="right" style={d(120)}>
            <p className="v2-card-index">Before / after</p>
            <h3>See the difference.</h3>
            <h4>Same room. A completely different first impression.</h4>
            <p>Switch rooms and compare the original photo with the virtually staged result, taken from real Stagifi projects.</p>
            <ul className="pp-points"><li>Realistic furniture, lighting and scale</li><li>Styles matched to the property and buyer</li><li>Fast turnaround with revisions included</li></ul>
            <div className="v2-button-row"><Link className="v2-button" href="/virtual-staging/">Start Staging <span aria-hidden>↗</span></Link><Link className="v2-button v2-button-secondary" href="/work/virtual-staging-portfolio/">View Portfolio <span aria-hidden>→</span></Link></div>
          </div>
        </div>
      </div></section>

      <section className="v2-home-section v2-section-tight"><div className="v2-wrap">
        <div className="v2-section-head" data-reveal="up"><p className="v2-eyebrow">How it works</p><h2 className="v2-heading">From brief to <span className="v2-grad">finished result.</span></h2></div>
        <ol className="sl-steps">
          {process.map((p, i) => (
            <li key={p.title} data-reveal="up" style={d(i * 120)}><span>{String(i + 1).padStart(2, "0")}</span><h3>{p.title}</h3><p>{p.body}</p></li>
          ))}
        </ol>
      </div></section>

      <section className="v2-final-cta"><div className="v2-wrap">
        <div className="v2-cta-panel" data-reveal="zoom">
          <p className="v2-eyebrow">Not sure where to begin?</p>
          <h2>Tell us what you&apos;re working on. <span className="v2-grad-light">We&apos;ll find the right approach.</span></h2>
          <p>Share your property, project or business goal and our team will recommend the services that fit.</p>
          <div className="v2-button-row"><Link className="v2-button v2-button-light" href="/contact/">Get in Touch <span aria-hidden>↗</span></Link><Link className="v2-button v2-button-ghost" href="/place-an-order/">Place an Order <span aria-hidden>→</span></Link></div>
        </div>
      </div></section>
    </div>
  );
}
