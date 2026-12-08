/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import BeforeAfter from "@/components/BeforeAfter";
import ProductPreview from "@/components/ProductPreview";
import V2Testimonials from "@/components/V2Testimonials";
import { clientLogos } from "@/lib/site";

export const metadata: Metadata = {
  title: "Stagifi | AI-Powered PropTech Products & Real Estate Solutions",
  description: "Discover ListingIQ, Agent Hub, virtual staging, AI automation and immersive real estate technology from Stagifi.",
};

const CL = "https://res.cloudinary.com/dqy1khwtp/images/f_auto,q_auto";
const capabilities = [
  ["AI & Automation", "Intelligent workflows and tailored process automation.", "/solutions/ai-automation/"],
  ["3D Architectural Visualization", "Detailed visual experiences for properties and developments.", "/services/architectural-visualization/"],
  ["Interactive VR", "Immersive spatial experiences and simulations.", "/services/vr-simulations/"],
  ["Custom Software", "Purpose-built applications and operational tools.", "/services/software-development/"],
  ["IDX Websites", "Property-focused websites and listing discovery experiences.", "/services/idx-websites/"],
  ["Digital Marketing & Creative", "Property campaigns, visual content and brand experiences.", "/services/digital-marketing/"],
];

export default function Home() {
  return (
    <div className="v2-home">
      <section className="v2-home-hero" id="home"><div className="v2-wrap v2-hero-grid">
        <div><p className="v2-eyebrow">PropTech / AI / Proprietary platforms</p><h1>Intelligence<br />Behind <em>Real Estate.</em></h1><p className="v2-lead">We build AI-powered products, connected real estate platforms and immersive digital solutions that help real estate businesses discover opportunities, operate smarter and grow.</p><div className="v2-button-row"><Link className="v2-button" href="/products/">Explore Our Products <span aria-hidden>↗</span></Link><Link className="v2-button v2-button-secondary" href="/solutions/">Discover Solutions</Link></div><p className="v2-micro">Purpose-built for agents, teams, brokerages and real estate enterprises.</p></div>
        <ProductPreview />
      </div></section>

      <div className="v2-pillar-strip"><div className="v2-wrap"><span>AI-Powered Intelligence</span><span>Proprietary Products</span><span>Connected Workflows</span><span>Immersive Experiences</span></div></div>

      <section className="v2-service-about"><div className="v2-wrap"><div><img src="https://res.cloudinary.com/dqy1khwtp/images/w_2048,h_1264,c_scale/f_auto,q_auto/v1777411015/about3/about3.webp" alt="Stagifi team at work" loading="lazy" /></div><div><p className="v2-eyebrow">About Stagifi</p><h2>Real estate expertise. Technology-driven thinking.</h2><p>Stagifi brings together software engineering, AI, visualization and creative expertise to solve practical real estate challenges. We develop proprietary products alongside tailored digital services, with a focus on useful technology and meaningful experiences.</p><div className="v2-button-row"><Link href="/about/" className="v2-button">About Stagifi <span aria-hidden>↗</span></Link><Link href="/contact/" className="v2-button v2-button-secondary">Discuss a Project</Link></div></div></div></section>

      <section className="v2-home-section" id="products"><div className="v2-wrap">
        <p className="v2-eyebrow">Our proprietary products</p><h2>Purpose-built for real estate.</h2><p className="v2-section-intro">Two platforms. Different challenges. One technology vision.</p>
        <div className="v2-product-grid">
          <article className="v2-product-card"><p className="v2-card-index">01 / AI-powered seller lead generation</p><h3>ListingIQ</h3><h4>Turn dormant leads into new opportunities.</h4><p>Rediscover overlooked contacts, identify potential sellers and nurture meaningful conversations with AI-assisted lead generation and engagement.</p><div className="v2-mini-list"><span>Discover opportunities <b>01</b></span><span>Engage and nurture <b>02</b></span><span>Qualify and follow up <b>03</b></span></div><Link href="/products/listingiq/">Explore ListingIQ ↗</Link></article>
          <article className="v2-product-card"><p className="v2-card-index">02 / Unified real estate operations</p><h3>Agent Hub</h3><h4>Your entire business. One intelligent workspace.</h4><p>Bring leads, listings, marketing, valuations, client workflows and team operations together in a centralized workspace built for real estate professionals.</p><div className="v2-mini-list"><span>Leads and appointments <b>01</b></span><span>Listings and CMA <b>02</b></span><span>Marketing and operations <b>03</b></span></div><Link href="/products/agent-hub/">Explore Agent Hub ↗</Link></article>
        </div>
      </div></section>

      <section className="v2-home-section v2-section-tight"><div className="v2-wrap"><p className="v2-eyebrow">The Stagifi ecosystem</p><h2>From opportunity to impact.</h2><p className="v2-section-intro">Discover the right technology for every stage of your real estate business.</p><div className="v2-workflow">
        <article><b>01 / Discover</b><h3>Find opportunity.</h3><p>Find and re-engage seller opportunities with ListingIQ.</p></article><article><b>02 / Operate</b><h3>Work connected.</h3><p>Organize daily workflows and gain business visibility with Agent Hub.</p></article><article><b>03 / Market</b><h3>Make property stand out.</h3><p>Bring properties to life through staging, creative services and immersive visualization.</p></article><article><b>04 / Grow</b><h3>Learn and improve.</h3><p>Build better-informed decisions around engagement, marketing and operations.</p></article>
      </div></div></section>

      <section className="v2-home-section v2-staging" id="staging"><div className="v2-wrap v2-staging-grid"><div><p className="v2-eyebrow">Property marketing, reimagined</p><h2>Every space. Extraordinary potential.</h2><p className="v2-section-intro">Choose AI-assisted efficiency or human-directed creative precision. Help buyers visualize what a property can become, while keeping its physical features accurately represented.</p><div className="v2-staging-options"><article><span>AI-assisted</span><h3>AI Virtual Staging</h3><p>A streamlined, AI-assisted approach to furnishing property photographs for digital marketing.</p><Link href="/services/virtual-staging/ai/">Register Interest ↗</Link></article><article><span>Human-directed</span><h3>Custom Virtual Staging</h3><p>Human-directed furnishing, detailed creative direction and tailored visual presentation.</p><Link href="/services/virtual-staging/custom/">Explore Custom Staging ↗</Link></article></div></div><div><BeforeAfter before={`${CL}/v1779107979/heroHomeImg-sm/heroHomeImg-sm.webp`} after={`${CL}/v1779107974/heroHomeAfter-sm/heroHomeAfter-sm.webp`} altBefore="Original property photograph" altAfter="Virtually staged property image" className="v2-comparison" /><p className="v2-micro">Digitally staged imagery. Property features and furnishings should be accurately disclosed when used in marketing.</p></div></div></section>

      <section className="v2-home-section" id="capabilities"><div className="v2-wrap"><p className="v2-eyebrow">Enterprise capabilities</p><h2>Technology for what&apos;s next.</h2><p className="v2-section-intro">From intelligent automation to immersive digital experiences, we develop solutions around the way real estate businesses actually work.</p><div className="v2-capability-grid">{capabilities.map(([title, description, href], index) => <Link key={title} href={href} className="v2-capability-card"><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{description}</p><b aria-hidden>↗</b></Link>)}</div><div className="v2-button-row"><Link className="v2-button v2-button-secondary" href="/services/">Explore All Services</Link></div></div></section>


      <section className="v2-home-section v2-home-story"><div className="v2-wrap v2-story-grid"><article><p className="v2-eyebrow">Our work</p><h2>See technology in action.</h2><p>Explore property transformations, architectural visualization and the digital platforms we develop for real estate workflows.</p><Link href="/work/">View Our Work ↗</Link></article><article><p className="v2-eyebrow">Resources</p><h2>Ideas for a smarter real estate business.</h2><p>Explore practical perspectives on property marketing, intelligent workflows, visualization and the technology shaping real estate.</p><Link href="/resources/">Explore Insights ↗</Link></article></div></section>


      <section className="v2-trusted"><div className="v2-wrap"><p className="v2-eyebrow">Trusted clients</p><h2>Built for teams that care about presentation and execution.</h2><div className="v2-logo-marquee"><div className="v2-logo-track">{[...clientLogos, ...clientLogos].map((logo, index) => <div key={index}><img src={logo.src} alt={index < clientLogos.length ? `Stagifi client logo ${index + 1}` : ""} aria-hidden={index >= clientLogos.length} loading="lazy" /></div>)}</div></div></div></section>

      <V2Testimonials />

      <section className="v2-final-cta"><div className="v2-wrap"><p className="v2-eyebrow">Let&apos;s build what&apos;s next</p><h2>Find your next advantage.</h2><p>Whether you&apos;re looking to uncover seller opportunities, simplify brokerage operations or transform how properties are presented, discover the right Stagifi solution for your business.</p><div className="v2-button-row"><Link className="v2-button" href="/book-a-demo/">Request a Product Demo ↗</Link><Link className="v2-button v2-button-secondary" href="/services/virtual-staging/">Start Staging</Link><Link className="v2-button v2-button-secondary" href="/contact/">Discuss a Project</Link></div></div></section>
    </div>
  );
}
