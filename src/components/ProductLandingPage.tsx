import Image from "next/image";
import Link from "next/link";
import { leadLinks } from "@/lib/site";
import type { IconType } from "react-icons";
import {
  FaArrowRight,
  FaBolt,
  FaBullhorn,
  FaChartLine,
  FaCheck,
  FaCommentDots,
  FaLayerGroup,
  FaProjectDiagram,
  FaSignal,
  FaTasks,
  FaUsers,
} from "react-icons/fa";

type ProductCapability = { icon: IconType; title: string; text: string };
type ProductData = {
  name: string;
  eyebrow: string;
  title: string;
  intro: string;
  heroImage: string;
  heroAlt: string;
  heroClass?: string;
  signal: string;
  challenges: { title: string; text: string }[];
  capabilityTitle: string;
  capabilityIntro: string;
  capabilities: ProductCapability[];
  steps: { title: string; text: string }[];
  gallery: { src: string; alt: string; label: string }[];
  galleryTitle: string;
  galleryText: string;
  audience: { title: string; text: string }[];
  finalTitle: string;
  finalText: string;
};

const products: Record<string, ProductData> = {
  "/products/listingiq/": {
    name: "ListingIQ",
    eyebrow: "ListingIQ / Seller Intelligence",
    title: "Turn overlooked leads into conversations worth taking.",
    intro: "ListingIQ helps real estate teams detect seller signals, revive leads that may have gone quiet years ago, nurture them in your voice and hand qualified opportunities back to your team with context.",
    heroImage: "/product-graphics/listingiq.webp",
    heroAlt: "ListingIQ lead intelligence dashboard: new leads, pipeline, automated follow-ups and analytics",
    heroClass: "pl-hero-wide",
    signal: "Seller signals, long-term nurture, experimentation and qualified handoff",
    challenges: [
      { title: "The database keeps growing", text: "Potential sellers disappear inside old lists when timing changes and no one is watching for renewed intent." },
      { title: "Follow-up loses context", text: "Generic messages and scattered history make it difficult to maintain a relevant long-term conversation." },
      { title: "Warm opportunities arrive late", text: "Without clear qualification and ownership, promising replies can lose momentum before an agent takes over." },
    ],
    capabilityTitle: "Nurture the relationship from signal to handoff.",
    capabilityIntro: "ListingIQ keeps discovery, outreach, learning, conversation history and team ownership connected around the seller journey.",
    capabilities: [
      { icon: FaSignal, title: "Seller signals", text: "Use property, engagement, reply and timing signals to bring changing opportunities back into focus." },
      { icon: FaBolt, title: "Long-term lead nurturing", text: "Continue eligible conversations across months or years instead of treating silence as a permanent no." },
      { icon: FaCommentDots, title: "Your AI Persona", text: "Prepare and continue conversations in a tone aligned with the way you communicate and answer." },
      { icon: FaChartLine, title: "A/B/n testing", text: "Compare message variants, audiences and response patterns to learn what earns meaningful engagement." },
      { icon: FaBullhorn, title: "Campaign management", text: "Keep audiences, messaging, schedules and experiment context together in one workflow." },
      { icon: FaUsers, title: "Qualified team handoff", text: "Route promising conversations to the right agent with lead history, status and next-step context." },
    ],
    steps: [
      { title: "Discover", text: "Organize lead pools and watch for seller signals across eligible opportunities." },
      { title: "Nurture", text: "Use relevant, Persona-aligned outreach to maintain the relationship over time." },
      { title: "Learn", text: "Test variants and use campaign evidence to improve future engagement." },
      { title: "Handoff", text: "Bring a qualified lead to your team with the conversation and context intact." },
    ],
    gallery: [
      { src: "/listingiq-screens/lead-pool-private.webp", alt: "Anonymized ListingIQ lead pool", label: "Lead signals" },
      { src: "/listingiq-screens/campaigns-private.webp", alt: "Anonymized ListingIQ campaign testing workspace", label: "A/B testing" },
      { src: "/listingiq-screens/followups-private.webp", alt: "Anonymized ListingIQ nurture conversation", label: "Nurture and handoff" },
    ],
    galleryTitle: "One continuous seller journey.",
    galleryText: "Move from discovery to experimentation and conversation without losing the history behind the opportunity.",
    audience: [
      { title: "For agents", text: "Spend more time on seller conversations that show genuine momentum." },
      { title: "For teams", text: "Coordinate campaigns, replies, ownership and handoff in one shared view." },
      { title: "For brokerages", text: "Create a more structured approach to lead pools, outreach and oversight." },
    ],
    finalTitle: "Your next opportunity may already know your name.",
    finalText: "See how ListingIQ can help your team rediscover, nurture and qualify seller opportunities more intentionally.",
  },
  "/products/agent-hub/": {
    name: "Agent Hub",
    eyebrow: "Agent Hub / Unified Real Estate Operations",
    title: "All your real estate work. One simple Agent Hub.",
    intro: "Centralize the tools, apps and workflows your team uses every day. Automate repetitive, time-consuming tasks and manage leads, listings, marketing, clients and team operations from one clear dashboard.",
    heroImage: "/product-graphics/agent-hub.webp",
    heroAlt: "Conceptual Agent Hub dashboard connecting real estate apps and automated workflows",
    signal: "One connected starting point for agents, teams and brokerage leaders",
    challenges: [
      { title: "Work is spread across apps", text: "Agents lose time switching between tools, searching for information and rebuilding the context behind each task." },
      { title: "Repetitive tasks consume the day", text: "Manual entry, recurring requests, document preparation and routine updates pull attention away from clients." },
      { title: "The team sees different pictures", text: "Leads, listings, marketing and operations become harder to manage when every role works from a separate view." },
    ],
    capabilityTitle: "Connect the work. Simplify the day.",
    capabilityIntro: "Agent Hub gives your team one manageable dashboard for supported apps, essential workflows, shared resources and selected automation.",
    capabilities: [
      { icon: FaProjectDiagram, title: "Connected app workspace", text: "Bring supported tools, links and workflows into one organized starting point instead of another disconnected tab." },
      { icon: FaBolt, title: "Repetitive task automation", text: "Reduce manual steps in recurring processes while keeping appropriate review and ownership with your team." },
      { icon: FaUsers, title: "Leads and appointments", text: "Coordinate incoming leads, lead-desk activity, follow-up and appointments from a shared workspace." },
      { icon: FaLayerGroup, title: "Listings, CMA and sellers", text: "Organize listing records, pricing workflows, launch activity, seller portals and recurring reporting." },
      { icon: FaBullhorn, title: "Marketing and content", text: "Manage requests, mailers, advertising, reviews, video resources and agent marketing activity." },
      { icon: FaTasks, title: "Team operations", text: "Centralize training, forms, announcements, resources, accounts and visibility into how the Hub is being used." },
    ],
    steps: [
      { title: "Connect", text: "Identify the supported apps, resources and workflows your team needs in one place." },
      { title: "Centralize", text: "Create a simple role-aware dashboard for agents, leaders and administrators." },
      { title: "Automate", text: "Reduce repetitive steps in selected, well-defined processes with human oversight." },
      { title: "Operate", text: "Give the team one clear place to start, act and understand what needs attention." },
    ],
    gallery: [
      { src: "/product-graphics/agent-hub.webp", alt: "Agent Hub unified dashboard concept", label: "Unified dashboard" },
    ],
    galleryTitle: "A simpler front door to the whole business.",
    galleryText: "The Hub does not ask your team to remember where everything lives. It brings the relevant apps, resources and workflows into one clear operating layer. Connection depth and automation depend on the systems and permissions available.",
    audience: [
      { title: "For agents", text: "Find daily priorities, leads, listings, marketing tools and resources faster." },
      { title: "For team leaders", text: "Create clearer workflows, handoffs and shared operating standards." },
      { title: "For brokerages", text: "Support administration, adoption and operational visibility across the organization." },
    ],
    finalTitle: "Give your team one place to get work moving.",
    finalText: "Book a walkthrough to explore how Agent Hub can connect your current tools and simplify the repetitive work around them.",
  },
};

export function hasProductLandingPage(route: string) {
  return route in products;
}

export default function ProductLandingPage({ route }: { route: string }) {
  const product = products[route];
  if (!product) return null;

  return (
    <div className="pl-page">
      <section className="pl-hero">
        <div className="sl-wrap pl-hero-grid">
          <div className="pl-hero-copy sl-reveal">
            <p className="sl-eyebrow">Products / {product.eyebrow}</p>
            <h1>{product.title}</h1>
            <p className="pl-lead">{product.intro}</p>
            <div className="sl-actions"><Link href={leadLinks.demo(product.name as "ListingIQ" | "Agent Hub")} className="v2-button">Book a Demo <FaArrowRight aria-hidden /></Link><a href="#product-capabilities" className="v2-button v2-button-secondary">Explore the Product</a></div>
            <p className="sl-signal"><FaCheck aria-hidden /> {product.signal}</p>
          </div>
          <figure className={`pl-hero-visual sl-reveal ${product.heroClass ?? ""}`}><Image src={product.heroImage} alt={product.heroAlt} width={1760} height={920} priority sizes="(max-width: 900px) 92vw, 52vw" unoptimized={product.heroImage.includes("/listingiq-banners/")} /></figure>
        </div>
      </section>

      <section className="sl-challenges">
        <div className="sl-wrap"><div className="sl-section-heading sl-reveal"><p className="sl-eyebrow">Why {product.name}</p><h2>Remove the friction hiding inside everyday work.</h2></div><div className="sl-challenge-grid">{product.challenges.map((item,index)=><article key={item.title} className="sl-challenge-card sl-reveal"><span>0{index+1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div>
      </section>

      <section className="sl-capabilities" id="product-capabilities">
        <div className="sl-wrap"><div className="sl-section-heading sl-reveal"><p className="sl-eyebrow">Product capabilities</p><h2>{product.capabilityTitle}</h2><p>{product.capabilityIntro}</p></div><div className="pl-capability-grid">{product.capabilities.map(({icon:Icon,title,text})=><article key={title} className="sl-capability-card sl-reveal"><Icon aria-hidden/><h3>{title}</h3><p>{text}</p></article>)}</div></div>
      </section>

      <section className="pl-journey">
        <div className="sl-wrap pl-journey-grid">
          <div className="pl-gallery-copy sl-reveal"><p className="sl-eyebrow">See the system</p><h2>{product.galleryTitle}</h2><p>{product.galleryText}</p></div>
          <div className={`pl-gallery ${product.gallery.length===1?"pl-gallery-single":""}`}>{product.gallery.map(item=><figure key={item.label} className="sl-reveal"><Image src={item.src} alt={item.alt} width={1760} height={920} sizes="(max-width: 900px) 92vw, 44vw"/><figcaption>{item.label}</figcaption></figure>)}</div>
        </div>
      </section>

      <section className="sl-process">
        <div className="sl-wrap"><div className="sl-section-heading sl-reveal"><p className="sl-eyebrow">How it works</p><h2>One connected path from activity to action.</h2></div><div className="sl-process-grid">{product.steps.map((step,index)=><article key={step.title} className="sl-reveal"><span>0{index+1}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></div>
      </section>

      <section className="pl-audience">
        <div className="sl-wrap"><div className="sl-section-heading sl-reveal"><p className="sl-eyebrow">Built for the whole team</p><h2>Useful at every level of the business.</h2></div><div className="pl-audience-grid">{product.audience.map(item=><article key={item.title} className="sl-reveal"><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div>
      </section>

      <section className="sl-final"><div className="sl-wrap sl-final-grid sl-reveal"><div><p className="sl-eyebrow">See {product.name} in action</p><h2>{product.finalTitle}</h2><p>{product.finalText}</p></div><div className="sl-final-actions"><Link href={leadLinks.demo(product.name as "ListingIQ" | "Agent Hub")} className="v2-button">Book a Demo <FaArrowRight aria-hidden /></Link><Link href={leadLinks.quote(product.name)} className="v2-button v2-button-secondary">Talk to Our Team</Link></div></div></section>
    </div>
  );
}
