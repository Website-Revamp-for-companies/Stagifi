import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { leadLinks } from "@/lib/site";
import { FaArrowRight, FaBolt, FaBullhorn, FaBullseye, FaCheck, FaCommentDots, FaLayerGroup, FaPlayCircle, FaSignal } from "react-icons/fa";

export const metadata: Metadata = {
  title: "ListingIQ Lead Generation | Stagifi",
  description: "Find, engage and convert motivated property owners with ListingIQ.",
};

function ProductShot({ src, alt, label, className = "" }: { src: string; alt: string; label: string; className?: string }) {
  return (
    <figure className={`liq-product-shot liq-on-scroll ${className}`}>
      <Image src={src} alt={alt} width={1760} height={900} sizes="(max-width: 900px) 92vw, 64vw" />
      <figcaption>{label}</figcaption>
    </figure>
  );
}

function Checks({ items }: { items: string[] }) {
  return <ul className="liq-checks">{items.map((item) => <li key={item}><FaCheck aria-hidden />{item}</li>)}</ul>;
}

export default function LeadGenerationPage() {
  return (
    <div className="liq-page">
      <section className="liq-hero">
        <Image src="/listingiq-hero-home.webp" alt="White luxury suburban home" fill priority sizes="(max-width: 767px) 200vw, 100vw" className="liq-hero-photo" />
        <div className="liq-hero-wash" />
        <div className="liq-shell liq-hero-inner">
          <div className="liq-hero-copy">
            <p className="liq-kicker">Lead Generation</p>
            <h1>Your next<br/>listing starts here.</h1>
            <p>ListingIQ by Stagifi is an AI-powered lead nurturing platform for real estate teams. Detect new intent, revive older opportunities, and build seller relationships until they are ready for you.</p>
            <div className="liq-actions"><Link href={leadLinks.demo("ListingIQ")} className="liq-primary">Book a Demo <FaArrowRight /></Link><a href="#product-overview" className="liq-secondary"><FaPlayCircle /> See How It Works</a></div>
            <div className="liq-benefits"><span><FaSignal />Detect seller<br/>signals</span><span><FaBolt />Nurture leads<br/>for the long term</span><span><FaBullseye />Receive qualified<br/>handoffs</span></div>
          </div>
        </div>
      </section>

      <main className="liq-content" id="product-overview">
        <section className="liq-problems" aria-labelledby="liq-problems-title">
          <div className="liq-problems-intro liq-on-scroll"><p className="liq-kicker">Problems being solved</p><h2 id="liq-problems-title">Seller timing changes. Your pipeline should remember.</h2><p>ListingIQ connects signals, long-term nurturing, conversations, and team ownership so promising leads do not disappear when they are not ready today.</p></div>
          <div className="liq-problem-grid">
            <article className="liq-problem-card liq-on-scroll"><span>01</span><FaLayerGroup aria-hidden/><h3>Old leads go quiet</h3><p>Leads written off months or years ago are easily forgotten, even when their circumstances and motivation later change.</p><b>Always-on lead nurturing</b></article>
            <article className="liq-problem-card liq-on-scroll"><span>02</span><FaBullhorn aria-hidden/><h3>Generic outreach stalls</h3><p>Repeated, one-size-fits-all messages miss the signals and personal context that make a conversation relevant.</p><b>Persona-led conversations</b></article>
            <article className="liq-problem-card liq-on-scroll"><span>03</span><FaCommentDots aria-hidden/><h3>Warm leads lose momentum</h3><p>Without a clear qualification and ownership path, interested sellers can be handed over late or without context.</p><b>Qualified, contextual handoff</b></article>
          </div>
        </section>

        <section className="liq-section liq-overview-section">
          <div className="liq-copy liq-on-scroll"><p className="liq-kicker">Product Overview</p><h2>One workspace for the complete nurturing journey.</h2><p>See signals, outreach, replies, qualification, and team ownership in one place, without losing the history behind each relationship.</p><p className="liq-detail">ListingIQ keeps the full journey connected—from the first lead signal and ongoing nurture to the moment a qualified seller is handed to your team.</p><Checks items={["Track signals, conversations, and outcomes","See lead history across months or years","Know what is ready for human follow-up"]}/></div>
          <ProductShot src="/listingiq-screens/overview-private.webp" alt="Privacy-safe ListingIQ overview dashboard" label="Overview and performance" className="liq-shot-crop-dashboard" />
        </section>

        <section id="lead-pool" className="liq-section liq-pool-section">
          <div className="liq-shot-pair"><ProductShot src="/listingiq-screens/lead-pool-private.webp" alt="Anonymized ListingIQ lead pool" label="Lead list"/><ProductShot src="/listingiq-screens/lead-map-private.webp" alt="Anonymized ListingIQ lead map" label="Map view"/></div>
          <div className="liq-copy liq-on-scroll"><p className="liq-kicker">Lead Nurturing & Signals</p><h2>Bring older leads back to life.</h2><p>Keep nurturing leads over time—even owners you considered cold or dead multiple years ago. When new intent appears, ListingIQ helps you respond at the right moment.</p><p className="liq-detail">Property, engagement, reply, and timing signals help the system recognize when circumstances have changed, prioritize renewed interest, and continue the relationship with full historical context.</p><Checks items={["Monitor intent and engagement signals over time","Re-engage leads from months or years ago","Prioritize owners whose timing has changed"]}/></div>
        </section>

        <section id="campaigns" className="liq-section liq-campaign-section">
          <div className="liq-copy liq-on-scroll"><p className="liq-kicker">A/B Testing</p><h2>Learn which conversations create momentum.</h2><p>Test message variants across comparable audiences, measure genuine replies, and improve each stage of your nurturing strategy.</p><p className="liq-detail">Every experiment keeps its audience, message, replies, and performance history together, so your team can learn what works and carry those insights into future outreach.</p><Checks items={["Test different message variants side by side","Compare reply and positive-response rates","Scale the language that earns engagement"]}/></div>
          <ProductShot src="/listingiq-screens/campaigns-private.webp" alt="Anonymized ListingIQ campaigns dashboard" label="Campaign testing" className="liq-shot-crop-dashboard" />
        </section>

        <section id="followups" className="liq-section liq-followup-section">
          <div className="liq-shot-pair"><ProductShot src="/listingiq-screens/followups-private.webp" alt="Anonymized ListingIQ follow-up conversation workspace" label="Nurture conversation" /><ProductShot src="/listingiq-screens/persona-private.webp" alt="Privacy-safe ListingIQ AI Persona workflow" label="Your AI Persona" /></div>
          <div className="liq-copy liq-on-scroll"><p className="liq-kicker">AI Persona & Handoff</p><h2>Your voice at scale, until the lead is ready.</h2><p>Your Persona uses your communication style to answer naturally, continue the conversation, and nurture interest without sounding disconnected from your brand.</p><p className="liq-detail">It remembers the lead history, responds in a way that sounds like you, and hands the opportunity to you with the relevant context once the seller is properly nurtured and ready for a human conversation.</p><Checks items={["Talk in your tone and communication style","Answer seller questions with relevant context","Hand qualified leads to you at the right time"]}/></div>
        </section>

        <section id="team-persona" className="liq-section liq-team-section">
          <div className="liq-copy liq-on-scroll"><p className="liq-kicker">Team Management</p><h2>Clear ownership from nurture to close.</h2><p>Bring brokers and agents into one workspace, define responsibilities, and make sure every qualified opportunity reaches the right person.</p><p className="liq-detail">Team roles, conversation history, and lead status stay connected, so handoffs arrive with context and no one has to reconstruct what happened before the seller became ready.</p><Checks items={["Invite brokers and agents to the workspace","Assign roles and ownership clearly","Preserve full context through every handoff"]}/></div>
          <div className="liq-team-shots"><ProductShot src="/listingiq-screens/team-private.webp" alt="Anonymized ListingIQ team management workspace" label="Team management" className="liq-shot-crop-dashboard"/></div>
        </section>

        <section className="liq-final-cta"><div className="liq-final-image"><Image src="/listingiq-cta-home.webp" alt="Modern suburban home in warm sunlight" fill sizes="(max-width: 900px) 94vw, 45vw" /></div><div><h2>See ListingIQ in action.</h2><p>Book a personalized demo and discover how AI-powered lead generation can help you win more listings, with less manual work.</p></div><Link href={leadLinks.demo("ListingIQ")} className="liq-primary">Book a Demo <FaArrowRight /></Link></section>
      </main>
    </div>
  );
}
