import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { WorkNav } from "@/components/Experience";
import ProductTour, { type TourStep } from "@/components/ProductTour";
import { SITE, leadLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "Product Demonstrations: ListingIQ & Agent Hub | Stagifi",
  description: "Take a step-by-step tour of ListingIQ, see how Agent Hub brings your tools together, and book a live demo with the Stagifi team.",
};

const S = "/listingiq-screens";
const listingIQTour: TourStep[] = [
  { id: "overview", label: "Overview", title: "See the whole pipeline at a glance.", text: "Campaigns, leads contacted, replies and pipeline outcomes on one dashboard, so you know where seller conversations stand today.", points: ["Campaign and reply performance", "Leads contacted, replied and qualified", "Pipeline outcomes for the workspace"], src: `${S}/overview-private.webp`, alt: "ListingIQ overview dashboard with campaign, reply and pipeline totals" },
  { id: "lead-pool", label: "Lead Pool", title: "Bring every potential seller into one list.", text: "Import your database, filter by stage, owner or score, and pick the leads worth reaching out to now.", points: ["Drag and drop CSV or Excel import", "Filters for stage, owner and score", "Bulk selection for campaigns"], src: `${S}/lead-pool-private.webp`, alt: "ListingIQ lead pool table with sample leads, scores and stages" },
  { id: "lead-map", label: "Lead Map", title: "Find seller opportunities by neighborhood.", text: "Switch the lead pool to a map to see where opportunities cluster and draw an area to focus a campaign.", points: ["Clustered map of your lead pool", "Draw a polygon to select an area", "Apply the map area as a filter"], src: `${S}/lead-map-private.webp`, alt: "ListingIQ lead map with clusters of leads across a city" },
  { id: "persona", label: "AI Persona", title: "Outreach that sounds like you.", text: "Build your AI Persona from a short questionnaire so messages keep your tone, answers and way of talking to sellers.", points: ["Guided Persona template", "Upload the completed document", "Preview and apply before sending"], src: `${S}/persona-private.webp`, alt: "ListingIQ screen for creating an AI Persona document in four steps" },
  { id: "campaigns", label: "Campaigns", title: "Test messages and keep what works.", text: "Run A/B variants side by side and compare sends, replies and reply rate before rolling out the winner.", points: ["A/B/n message variants", "Sends, replies and reply rate per variant", "Drafts and live campaigns in one place"], src: `${S}/campaigns-private.webp`, alt: "ListingIQ campaigns list comparing A and B variants by reply rate" },
  { id: "follow-ups", label: "Follow-ups", title: "Hand qualified sellers to your team with context.", text: "Every conversation keeps its history, status and next step, so the agent who takes over knows exactly where things stand.", points: ["Full conversation history per lead", "Status and suggested next step", "Hand off to the right agent"], src: `${S}/followups-private.webp`, alt: "ListingIQ follow-up inbox with a sample seller conversation" },
];

const agentHubSteps = [
  { title: "Connect", text: "The supported apps, resources and workflows your team needs, in one place." },
  { title: "Centralize", text: "A simple role-aware dashboard for agents, leaders and administrators." },
  { title: "Automate", text: "Fewer repetitive steps in selected, well-defined processes, with human oversight." },
  { title: "Operate", text: "One clear place to start, act and see what needs attention." },
];

export default function Page() {
  return (
    <div className="x-page pd-page">
      <section className="pd-hero">
        <div className="v2-wrap pd-hero-grid">
          <div>
            <p className="v2-eyebrow">Product demonstrations</p>
            <h1>See ListingIQ and Agent Hub <em>in action.</em></h1>
            <p className="pd-lead">Take the ListingIQ tour on this page, see how Agent Hub brings your tools together, then book a live walkthrough built around your own workflow.</p>
            <div className="pd-actions">
              <a className="v2-button" href="#demo-form">Book a Live Demo <span aria-hidden>↗</span></a>
              <a className="v2-button v2-button-secondary" href="#listingiq-tour">Take the ListingIQ Tour</a>
            </div>
          </div>
          <figure className="pd-hero-screen">
            <div className="pt-chrome" aria-hidden><i /><i /><i /><span>ListingIQ · sample workspace</span></div>
            <Image src={`${S}/overview-private.webp`} alt="ListingIQ overview dashboard" width={1760} height={894} priority sizes="(max-width: 900px) 94vw, 56vw" />
          </figure>
        </div>
      </section>

      <WorkNav />

      <section className="pd-section" id="listingiq-tour">
        <div className="v2-wrap">
          <div className="pd-head">
            <div><p className="v2-eyebrow">ListingIQ · Seller intelligence</p><h2>From a cold list to a qualified seller, in six screens.</h2></div>
            <Link className="pd-more" href="/products/listingiq/">About ListingIQ ↗</Link>
          </div>
          <ProductTour product="ListingIQ" steps={listingIQTour} />
          <div className="pd-inline-cta"><Link className="v2-button" href={leadLinks.demo("ListingIQ")}>Book a ListingIQ Demo <span aria-hidden>↗</span></Link></div>
        </div>
      </section>

      <section className="pd-section pd-hub">
        <div className="v2-wrap pd-hub-grid">
          <figure className="pd-hub-visual">
            <Image src="/product-graphics/agent-hub.webp" alt="Concept of the Agent Hub dashboard connecting real estate apps" width={1536} height={1024} sizes="(max-width: 900px) 94vw, 48vw" />
            <figcaption>Concept visual. The live demo shows your own connected apps.</figcaption>
          </figure>
          <div>
            <p className="v2-eyebrow">Agent Hub · Unified operations</p>
            <h2>All your real estate work. One simple hub.</h2>
            <p className="pd-sub">Leads, listings, marketing, clients and team operations from one dashboard, with selected repetitive tasks automated.</p>
            <ol className="pd-steps">{agentHubSteps.map((s, k) => <li key={s.title}><span>{String(k + 1).padStart(2, "0")}</span><div><strong>{s.title}</strong><p>{s.text}</p></div></li>)}</ol>
            <div className="pd-actions">
              <Link className="v2-button" href={leadLinks.demo("Agent Hub")}>Book an Agent Hub Demo <span aria-hidden>↗</span></Link>
              <Link className="v2-button v2-button-secondary" href="/products/agent-hub/">About Agent Hub</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="pd-section pd-how">
        <div className="v2-wrap">
          <p className="v2-eyebrow">What happens next</p>
          <h2>How a live demo works.</h2>
          <ol className="pd-how-grid">
            <li><span>01</span><strong>Tell us about your team</strong><p>Pick the product and share how you work today: your tools, lead sources and goals.</p></li>
            <li><span>02</span><strong>See it with your use case</strong><p>We walk you through the features that match your workflow and answer your questions live.</p></li>
            <li><span>03</span><strong>Plan the next step</strong><p>If it fits, we map out setup, the connections you need and how your team gets started.</p></li>
          </ol>
        </div>
      </section>

      <section className="pd-section pd-form" id="demo-form">
        <div className="v2-wrap pd-form-grid">
          <div>
            <p className="v2-eyebrow">Book a live demo</p>
            <h2>Choose a product. We’ll show you around.</h2>
            <p className="pd-sub">Tell us a little about your team and we’ll get back to you to schedule your walkthrough.</p>
            <p className="pd-direct">Prefer to talk now? <a href={SITE.phoneHref}>{SITE.phone}</a> · <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          </div>
          <div className="pd-form-card"><ContactForm type="demo" /></div>
        </div>
      </section>
    </div>
  );
}
