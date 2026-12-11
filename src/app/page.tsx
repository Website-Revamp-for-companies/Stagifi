/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import ProofStrip from "@/components/ProofStrip";
import ClientStoryFeature from "@/components/ClientStoryFeature";
import type { CSSProperties } from "react";
import Link from "next/link";
import StagingStudio from "@/components/StagingStudio";
import HeroShowcase from "@/components/HeroShowcase";
import V2Testimonials from "@/components/V2Testimonials";
import { HeroMotion } from "@/components/Intro";
import HeroVideo from "@/components/HeroVideo";
import { HERO_AERIAL } from "@/lib/media";
import { PhraseMarquee } from "@/components/PhraseMarquee";
import { clientLogos } from "@/lib/site";
import { cases, pictures, rooms } from "@/lib/experience";
import SReveal from "@/components/SReveal";
import Img from "@/components/Img";

export const metadata: Metadata = {
  title: "Stagifi | AI-Powered PropTech Products & Real Estate Solutions",
  description: "Discover ListingIQ, Agent Hub, virtual staging, AI automation and immersive real estate technology from Stagifi.",
};

const U = "/images/home";
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const pillars = ["AI-Powered Intelligence", "Proprietary Products", "Connected Workflows", "Immersive Experiences"];

const products = [
  { index: "01 / AI-powered seller lead generation", name: "ListingIQ", tagline: "Turn dormant leads into new opportunities.", body: "Rediscover overlooked contacts, identify potential sellers and nurture meaningful conversations with AI-assisted lead generation and engagement.", href: "/products/listingiq/", cta: "Explore ListingIQ", img: "/product-graphics/listingiq.webp", alt: "ListingIQ lead intelligence dashboard: new leads, pipeline, automated follow-ups and analytics" },
  { index: "02 / Unified real estate operations", name: "Agent Hub", tagline: "Your entire business. One intelligent workspace.", body: "Bring leads, listings, marketing, valuations, client workflows and team operations together in a centralized workspace built for real estate professionals.", href: "/products/agent-hub/", cta: "Explore Agent Hub", img: "/home-cards/agent-hub.webp", alt: "Agent Hub unified real estate workspace" },
];

const workflow = [
  { step: "01 / Discover", title: "Find opportunity.", body: "Find and re-engage seller opportunities with ListingIQ.", img: "/home-cards/discover.webp", alt: "Sketched ideas connecting around a light bulb" },
  { step: "02 / Operate", title: "Work connected.", body: "Organize daily workflows and gain business visibility with Agent Hub.", img: "/home-cards/operate.webp", alt: "Brokerage operations workspace" },
  { step: "03 / Market", title: "Make property stand out.", body: "Bring properties to life through staging, creative services and immersive visualization.", img: rooms[0].after, alt: "Virtually staged living room" },
  { step: "04 / Grow", title: "Learn and improve.", body: "Build better-informed decisions around engagement, marketing and operations.", img: "/home-cards/learn-improve.webp", alt: "Hand erasing and reworking notes with a pencil" },
];

const capabilities = [
  { title: "AI & Automation", body: "Intelligent workflows and tailored process automation.", href: "/solutions/ai-automation/", img: "/home-cards/ai-automation.webp", alt: "AI workflow automation interface" },
  { title: "3D Architectural Visualization", body: "Detailed visual experiences for properties and developments.", href: "/3d-architectural-visualization/", img: `${U}/3D_architectural_visualization_hero.webp`, alt: "3D architectural rendering of a residence" },
  { title: "Interactive VR Simulations", body: "Immersive spatial experiences and simulations.", href: "/interactive-vr-simulations/", img: "/home-cards/immersive.webp", alt: "Immersive VR property experience" },
  { title: "Custom Software Development", body: "Purpose-built applications and operational tools.", href: "/custom-software-development/", img: `${U}/sft1.webp`, alt: "Developer building custom real estate software" },
  { title: "IDX Website", body: "Property-focused websites and listing discovery experiences.", href: "/idx/", img: "/home-cards/idx-website.webp", alt: "IDX real estate website with property search" },
  { title: "Digital Marketing", body: "Property campaigns, visual content and brand experiences.", href: "/digital-marketing/", img: "/home-cards/digital-marketing.webp", alt: "Real estate digital marketing channels around a property" },
];

export default function Home() {
  return (
    <div className="v2-home">
      <HeroMotion className="v2-home-hero lux-has-video"><HeroVideo {...HERO_AERIAL} /><div className="lux-bg" aria-hidden><span className="lux-orb lux-orb-a" /><span className="lux-orb lux-orb-b" /><span className="lux-grid" /></div>
        <div className="v2-wrap lux-inner" id="home">
          <p className="lux-kicker lux-a"><span />PropTech · AI · Proprietary Platforms<span /></p>
          <h1 className="lux-title"><span className="lux-line"><span>Intelligence</span></span><span className="lux-line"><span>Behind <em>Real Estate.</em></span></span></h1>
          <p className="lux-lead lux-a">We build AI-powered products, connected real estate platforms and immersive digital solutions that help real estate businesses discover opportunities, operate smarter and grow.</p>
          <div className="v2-button-row lux-actions lux-a"><Link className="v2-button" href="/products/">Explore Our Products <span aria-hidden>↗</span></Link><Link className="v2-button v2-button-secondary" href="/solutions/">Discover Solutions <span aria-hidden>→</span></Link></div>
          <p className="v2-micro lux-a">Purpose-built for agents, teams, brokerages and real estate enterprises.</p>
          <div className="lux-stage lux-a"><div className="lux-visual"><HeroShowcase /></div></div>
        </div>
      </HeroMotion>

      <PhraseMarquee label="What Stagifi delivers" items={pillars} />

      <SReveal className="v2-service-about v2-screen" id="about"><div className="v2-wrap">
        <div className="v2-img-frame" data-reveal="left"><Img src={pictures.team} alt="Stagifi team at work" sizes="(max-width: 900px) 94vw, 50vw" style={{ width: "100%" }} /></div>
        <div data-reveal="right" style={d(120)}>
          <p className="v2-eyebrow">About Stagifi</p>
          <h2 className="v2-heading">Real estate expertise. <span className="v2-grad">Technology-driven</span> thinking.</h2>
          <p>Stagifi brings together software engineering, AI, visualization and creative expertise to solve practical real estate challenges. We develop proprietary products alongside tailored digital services, with a focus on useful technology and meaningful experiences.</p>
          <div className="v2-button-row"><Link href="/about/" className="v2-button">About Stagifi <span aria-hidden>↗</span></Link><Link href="/contact/" className="v2-button v2-button-secondary">Discuss a Project <span aria-hidden>→</span></Link></div>
        </div>
      </div>
        <div className="v2-wrap home-proof" data-reveal="up"><ProofStrip /></div>
      </SReveal>

      <SReveal className="v2-home-section v2-screen" id="products"><div className="v2-wrap">
        <div className="v2-section-head" data-reveal="up"><p className="v2-eyebrow">Our proprietary products</p><h2 className="v2-heading">Purpose-built for <span className="v2-grad">real estate.</span></h2><p className="v2-section-intro">Two platforms. Different challenges. One technology vision.</p></div>
        <div className="v2-product-grid">
          {products.map((p, i) => (
            <article key={p.name} className="v2-product-card" data-reveal="up" style={d(i * 140)}>
              <div className="v2-card-media"><Img src={p.img} alt={p.alt} sizes="(max-width: 900px) 94vw, 50vw" /></div>
              <div className="v2-product-body">
                <p className="v2-card-index">{p.index}</p><h3>{p.name}</h3><h4>{p.tagline}</h4><p>{p.body}</p>
                <Link className="v2-card-link" href={p.href}>{p.cta} <span aria-hidden>↗</span></Link>
              </div>
            </article>
          ))}
        </div>
      </div></SReveal>

      <SReveal as="div" className="v2-screen v2-screen-flush" id="studio"><StagingStudio /></SReveal>

      <SReveal className="v2-home-section v2-screen" id="capabilities"><div className="v2-wrap">
        <div className="v2-section-head" data-reveal="up"><p className="v2-eyebrow">Enterprise capabilities</p><h2 className="v2-heading">Technology for <span className="v2-grad">what&apos;s next.</span></h2><p className="v2-section-intro">From intelligent automation to immersive digital experiences, we develop solutions around the way real estate businesses actually work.</p></div>
        <div className="v2-capability-grid">
          {capabilities.map((c, i) => (
            <Link key={c.title} href={c.href} className="v2-capability-card" data-reveal="up" style={d((i % 3) * 110)}>
              <div className="v2-card-media"><Img src={c.img} alt={c.alt} sizes="(max-width: 700px) 94vw, (max-width: 1100px) 50vw, 34vw" /><span>{String(i + 1).padStart(2, "0")}</span></div>
              <div className="v2-capability-body"><h3>{c.title}</h3><p>{c.body}</p><b aria-hidden>↗</b></div>
            </Link>
          ))}
        </div>
        <div className="v2-button-row v2-center" data-reveal="up"><Link className="v2-button v2-button-secondary" href="/services/">Explore All Services <span aria-hidden>→</span></Link></div>
      </div></SReveal>

      <SReveal className="v2-home-section v2-home-story v2-screen" id="explore"><div className="v2-wrap">
        <div className="v2-section-head" data-reveal="up"><p className="v2-eyebrow">Explore further</p><h2 className="v2-heading">See the work. <span className="v2-grad">Learn the thinking.</span></h2><p className="v2-section-intro">Real projects that show what our technology delivers, and practical guides on the ideas behind it.</p></div>
        <div className="v2-story-grid">
        <Link href="/work/" className="v2-story-card" data-reveal="left">
          <Img src={cases[0].image} alt="Virtually staged Sunnyside Avenue property" sizes="(max-width: 900px) 94vw, 50vw" />
          <div><p className="v2-eyebrow">Our work</p><h3>See technology in action.</h3><p>Explore property transformations, architectural visualization and the digital platforms we develop for real estate workflows.</p><span className="v2-card-link">View Our Work <span aria-hidden>↗</span></span></div>
        </Link>
        <Link href="/resources/" className="v2-story-card" data-reveal="right" style={d(120)}>
          <Img src={pictures.interior} alt="Visualized modern living space" sizes="(max-width: 900px) 94vw, 50vw" />
          <div><p className="v2-eyebrow">Resources</p><h3>Ideas for a smarter real estate business.</h3><p>Explore practical perspectives on property marketing, intelligent workflows, visualization and the technology shaping real estate.</p><span className="v2-card-link">Explore Insights <span aria-hidden>↗</span></span></div>
        </Link>
      </div>
      </div></SReveal>

      <SReveal className="v2-home-section v2-screen" id="ecosystem"><div className="v2-wrap">
        <div className="v2-section-head" data-reveal="up"><p className="v2-eyebrow">The Stagifi ecosystem</p><h2 className="v2-heading">From opportunity to <span className="v2-grad">impact.</span></h2><p className="v2-section-intro">Discover the right technology for every stage of your real estate business.</p></div>
        <div className="v2-workflow">
          {workflow.map((w, i) => (
            <article key={w.step} data-reveal="up" style={d(i * 110)}>
              <div className="v2-card-media"><Img src={w.img} alt={w.alt} sizes="(max-width: 700px) 94vw, (max-width: 1100px) 50vw, 25vw" /></div>
              <div><b>{w.step}</b><h3>{w.title}</h3><p>{w.body}</p></div>
            </article>
          ))}
        </div>
      </div></SReveal>

      <SReveal className="v2-trusted v2-screen" id="clients"><div className="v2-wrap">
        <div data-reveal="up"><p className="v2-eyebrow">Trusted clients</p><h2 className="v2-heading">Built for teams that care about <span className="v2-grad">presentation and execution.</span></h2></div>
        <div className="v2-logo-marquee" data-reveal="fade"><div className="v2-logo-track">{[...clientLogos, ...clientLogos].map((logo, index) => <div key={index}><img src={logo.src} alt={index < clientLogos.length ? `Stagifi client logo ${index + 1}` : ""} aria-hidden={index >= clientLogos.length} loading="lazy" /></div>)}</div></div>
        <div className="v2-trusted-story" id="client-story" data-reveal="up"><ClientStoryFeature /></div>
      </div></SReveal>

      <SReveal as="div" className="v2-screen v2-screen-flush" id="testimonials"><V2Testimonials /></SReveal>

      <SReveal className="v2-final-cta v2-screen" id="get-started"><div className="v2-wrap">
        <div className="v2-cta-panel" data-reveal="zoom">
          <p className="v2-eyebrow">Let&apos;s build what&apos;s next</p>
          <h2>Find your next <span className="v2-grad-light">advantage.</span></h2>
          <p>Whether you&apos;re looking to uncover seller opportunities, simplify brokerage operations or transform how properties are presented, discover the right Stagifi solution for your business.</p>
          <div className="v2-button-row"><Link className="v2-button v2-button-light" href="/book-a-demo/">Request a Product Demo <span aria-hidden>↗</span></Link><Link className="v2-button v2-button-ghost" href="/virtual-staging/">Start Staging <span aria-hidden>→</span></Link><Link className="v2-button v2-button-ghost" href="/contact/">Discuss a Project <span aria-hidden>→</span></Link></div>
        </div>
      </div></SReveal>
    </div>
  );
}
