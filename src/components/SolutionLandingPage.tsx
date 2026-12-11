import Image from "next/image";
import Link from "next/link";
import { leadLinks } from "@/lib/site";
import type { IconType } from "react-icons";
import {
  FaArrowRight,
  FaBuilding,
  FaBullhorn,
  FaChartLine,
  FaCheck,
  FaCubes,
  FaLayerGroup,
  FaMagic,
  FaProjectDiagram,
  FaRegCompass,
  FaShieldAlt,
  FaUsers,
} from "react-icons/fa";

type Capability = { icon: IconType; title: string; text: string };
type SolutionPageData = {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  signal: string;
  anchorLabel: string;
  challenges: { title: string; text: string }[];
  sectionTitle: string;
  sectionIntro: string;
  capabilities: Capability[];
  process: { title: string; text: string }[];
  finalTitle: string;
  finalText: string;
  relatedHref: string;
  relatedLabel: string;
  /** Main call to action: a demo for software-led solutions, an order or quote for service-led ones. */
  cta: { label: string; href: string };
};

const solutionPages: Record<string, SolutionPageData> = {
  "/solutions/brokerage-operations/": {
    cta: { label: "Book a Demo", href: leadLinks.demo("Agent Hub") },
    eyebrow: "Brokerage Operations",
    title: "Run the brokerage from one connected workspace.",
    intro: "Bring agents, listings, leads, marketing requests and team oversight into a clearer operating rhythm—so people know what needs attention and leaders can see how work is moving.",
    image: "/solution-graphics/brokerage-operations.webp",
    imageAlt: "Conceptual brokerage operations workspace in a modern real estate office",
    signal: "Built for agents, team leaders and brokerage operations",
    anchorLabel: "See the operating model",
    challenges: [
      { title: "Too many disconnected tools", text: "Daily work gets spread across apps, inboxes, documents and individual follow-up habits." },
      { title: "Unclear ownership", text: "Leads, listings and internal requests lose momentum when responsibility is not visible." },
      { title: "Limited operational visibility", text: "Brokerage leaders need a practical view of adoption and activity without creating more reporting work." },
    ],
    sectionTitle: "Give every role a clearer way to work.",
    sectionIntro: "A connected workspace reduces switching, standardizes repeatable processes and keeps the information behind each handoff accessible.",
    capabilities: [
      { icon: FaUsers, title: "Lead and appointment coordination", text: "Organize incoming opportunities, ownership, follow-up and appointments in a shared workflow." },
      { icon: FaBuilding, title: "Listings and seller experience", text: "Coordinate listing records, launch activities, seller reporting and recurring updates." },
      { icon: FaBullhorn, title: "Marketing operations", text: "Centralize requests, campaigns, resources and repeatable marketing workflows for agents." },
      { icon: FaChartLine, title: "Team administration", text: "Support accounts, adoption, announcements and operational visibility across the brokerage." },
    ],
    process: [
      { title: "Map the operation", text: "Identify the workflows, roles and existing tools that matter most." },
      { title: "Configure the workspace", text: "Shape access, resources and operating paths around the brokerage." },
      { title: "Enable the team", text: "Introduce a clear starting point for agents, leaders and administrators." },
      { title: "Improve with use", text: "Review adoption and refine the workflows that create the most value." },
    ],
    finalTitle: "Bring the business of real estate into focus.",
    finalText: "See how Agent Hub can support a more connected brokerage operating model.",
    relatedHref: "/products/agent-hub/",
    relatedLabel: "Explore Agent Hub",
  },
  "/solutions/property-marketing/": {
    cta: { label: "Place an Order", href: leadLinks.order },
    eyebrow: "Property Marketing",
    title: "Turn property presentation into buyer attention.",
    intro: "Build a more compelling property story with virtual staging, visualization, video and digital experiences designed to help people understand the space and imagine its potential.",
    image: "/solution-graphics/property-marketing.webp",
    imageAlt: "Premium property marketing presentation with staged interior, floor plan, video and immersive tour",
    signal: "Visual storytelling for listings, developments and campaigns",
    anchorLabel: "Explore the approach",
    challenges: [
      { title: "The space is hard to imagine", text: "Empty, dated or unfinished properties can make it difficult for buyers to understand scale and possibility." },
      { title: "Marketing feels fragmented", text: "Photography, video, design and digital touchpoints often look disconnected instead of telling one story." },
      { title: "The first impression is weak", text: "A listing needs a clear visual hierarchy that earns attention without misrepresenting the property." },
    ],
    sectionTitle: "Create one coherent property story.",
    sectionIntro: "Choose the right combination of visual services for the property, audience and stage of the marketing journey.",
    capabilities: [
      { icon: FaMagic, title: "Virtual staging and decluttering", text: "Help buyers see how rooms can function while accurately preserving physical property features." },
      { icon: FaBuilding, title: "Architectural visualization", text: "Communicate unbuilt spaces, renovation ideas and design intent through detailed imagery." },
      { icon: FaBullhorn, title: "Campaign-ready creative", text: "Bring listing graphics, video and supporting assets into a consistent visual direction." },
      { icon: FaRegCompass, title: "Interactive discovery", text: "Use 360° and digital experiences to help audiences explore layouts and spatial relationships." },
    ],
    process: [
      { title: "Define the audience", text: "Clarify the buyer, property story and channels the campaign needs to support." },
      { title: "Choose the visual mix", text: "Select staging, 3D, video or interactive deliverables around the listing." },
      { title: "Create and review", text: "Develop the assets, check visual consistency and preserve truthful property details." },
      { title: "Launch cohesively", text: "Prepare the approved visuals for the relevant listing and campaign touchpoints." },
    ],
    finalTitle: "Give the next property a stronger visual story.",
    finalText: "Tell us what you are marketing and we will help shape the right presentation approach.",
    relatedHref: "/services/",
    relatedLabel: "Explore Marketing Services",
  },
  "/solutions/ai-automation/": {
    cta: { label: "Get a Free Quote", href: leadLinks.quote("Custom Software Development") },
    eyebrow: "AI & Workflow Automation",
    title: "Automate repetitive work without losing human judgment.",
    intro: "Design practical AI-assisted workflows around real estate operations—reducing manual steps while keeping permissions, review and business context in the right hands.",
    image: "/solution-graphics/ai-automation.webp",
    imageAlt: "Human-reviewed real estate automation workflow from lead intake through reporting",
    signal: "Tailored automation for real workflows—not technology for its own sake",
    anchorLabel: "See how we build",
    challenges: [
      { title: "Manual work keeps returning", text: "Teams repeatedly copy information, prepare similar documents and rebuild the same operational reports." },
      { title: "Tools do not work together", text: "Useful data remains trapped between systems, forcing people to bridge workflows by hand." },
      { title: "Automation feels risky", text: "AI needs clear permissions, defined review points and a practical escalation path to people." },
    ],
    sectionTitle: "Start with the workflow, then apply intelligence.",
    sectionIntro: "We focus on repeatable operational friction and build the smallest useful system that can be validated, governed and improved.",
    capabilities: [
      { icon: FaProjectDiagram, title: "Workflow orchestration", text: "Connect selected steps, systems and handoffs around a defined operational outcome." },
      { icon: FaLayerGroup, title: "Document and content support", text: "Assist with structured preparation, extraction and review of recurring business materials." },
      { icon: FaChartLine, title: "Operational reporting", text: "Turn approved data into clearer recurring views without rebuilding every update manually." },
      { icon: FaShieldAlt, title: "Human oversight", text: "Define what automation may do, what requires review and when work returns to a person." },
    ],
    process: [
      { title: "Understand", text: "Map the current workflow, friction and measurable business objective." },
      { title: "Validate", text: "Confirm data access, permissions, feasibility and the required human controls." },
      { title: "Build", text: "Develop and test the agreed workflow against realistic operating scenarios." },
      { title: "Improve", text: "Review results, feedback and changing operational requirements over time." },
    ],
    finalTitle: "Find the right workflow to automate first.",
    finalText: "Bring us one repetitive process and we will explore the practical path from friction to a governed solution.",
    relatedHref: "/custom-software-development/",
    relatedLabel: "Explore Custom Software",
  },
  "/solutions/immersive-experiences/": {
    cta: { label: "Get a Free Quote", href: leadLinks.quote("3D Architectural Visualization") },
    eyebrow: "Immersive Experiences",
    title: "Let people experience the space before it exists.",
    intro: "Translate architecture, environments and complex spatial ideas into realistic 3D and interactive experiences that make design intent easier to understand.",
    image: "/solution-graphics/immersive-experiences.webp",
    imageAlt: "Architectural visualization with an interactive spatial walkthrough path",
    signal: "Architectural visualization, interactive VR and spatial storytelling",
    anchorLabel: "Explore the experience",
    challenges: [
      { title: "Plans feel abstract", text: "Traditional drawings do not always help stakeholders understand volume, movement and atmosphere." },
      { title: "Decisions happen too late", text: "Design questions become more expensive when people only recognize them after construction begins." },
      { title: "Presentations stay passive", text: "Static imagery cannot always communicate how a person moves through or uses the environment." },
    ],
    sectionTitle: "Make spatial ideas easier to understand.",
    sectionIntro: "Use the right level of realism and interaction for design review, marketing, stakeholder communication or training.",
    capabilities: [
      { icon: FaBuilding, title: "Architectural visualization", text: "Present materials, lighting, scale and design intent through detailed exterior and interior imagery." },
      { icon: FaRegCompass, title: "Interactive walkthroughs", text: "Let people explore layouts and relationships at their own pace from meaningful viewpoints." },
      { icon: FaCubes, title: "Development storytelling", text: "Connect individual views into a clearer narrative for properties and unbuilt environments." },
      { icon: FaProjectDiagram, title: "Purpose-built simulations", text: "Create interactive environments for selected demonstrations, training or spatial scenarios." },
    ],
    process: [
      { title: "Define the experience", text: "Clarify the audience, decisions and spatial story the project needs to support." },
      { title: "Build the environment", text: "Translate approved plans and references into an accurate visual foundation." },
      { title: "Add interaction", text: "Shape viewpoints, movement and controls around the intended experience." },
      { title: "Review and deliver", text: "Test the presentation, refine key moments and prepare the final format." },
    ],
    finalTitle: "Turn the next spatial idea into an experience.",
    finalText: "Share the project stage, audience and source material, and we will help define the right immersive approach.",
    relatedHref: "/work/3d-immersive-portfolio/",
    relatedLabel: "View Immersive Work",
  },
};

export function hasSolutionLandingPage(route: string) {
  return route in solutionPages;
}

export default function SolutionLandingPage({ route }: { route: string }) {
  const page = solutionPages[route];
  if (!page) return null;

  return (
    <div className="sl-page">
      <section className="sl-hero">
        <div className="sl-wrap sl-hero-grid">
          <div className="sl-hero-copy sl-reveal">
            <p className="sl-eyebrow">Solutions / {page.eyebrow}</p>
            <h1>{page.title}</h1>
            <p className="sl-lead">{page.intro}</p>
            <div className="sl-actions">
              <Link href={page.cta.href} className="v2-button">{page.cta.label} <FaArrowRight aria-hidden /></Link>
              <a href="#solution-model" className="v2-button v2-button-secondary">{page.anchorLabel}</a>
            </div>
            <p className="sl-signal"><FaCheck aria-hidden /> {page.signal}</p>
          </div>
          <figure className="sl-hero-visual sl-reveal">
            <Image src={page.image} alt={page.imageAlt} width={1536} height={1024} priority sizes="(max-width: 900px) 92vw, 52vw" />
          </figure>
        </div>
      </section>

      <section className="sl-challenges" aria-labelledby="sl-challenges-title">
        <div className="sl-wrap">
          <div className="sl-section-heading sl-reveal"><p className="sl-eyebrow">What gets in the way</p><h2 id="sl-challenges-title">Remove friction before it costs momentum.</h2></div>
          <div className="sl-challenge-grid">
            {page.challenges.map((challenge, index) => <article key={challenge.title} className="sl-challenge-card sl-reveal"><span>0{index + 1}</span><h3>{challenge.title}</h3><p>{challenge.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="sl-capabilities" id="solution-model">
        <div className="sl-wrap">
          <div className="sl-section-heading sl-reveal"><p className="sl-eyebrow">The solution</p><h2>{page.sectionTitle}</h2><p>{page.sectionIntro}</p></div>
          <div className="sl-capability-grid">
            {page.capabilities.map(({ icon: Icon, title, text }) => <article key={title} className="sl-capability-card sl-reveal"><Icon aria-hidden /><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="sl-process">
        <div className="sl-wrap">
          <div className="sl-section-heading sl-reveal"><p className="sl-eyebrow">A practical path forward</p><h2>From business challenge to working solution.</h2></div>
          <div className="sl-process-grid">
            {page.process.map((step, index) => <article key={step.title} className="sl-reveal"><span>0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="sl-final">
        <div className="sl-wrap sl-final-grid sl-reveal">
          <div><p className="sl-eyebrow">Ready to explore?</p><h2>{page.finalTitle}</h2><p>{page.finalText}</p></div>
          <div className="sl-final-actions"><Link href={page.cta.href} className="v2-button">{page.cta.label} <FaArrowRight aria-hidden /></Link><Link href={page.relatedHref} className="v2-button v2-button-secondary">{page.relatedLabel}</Link></div>
        </div>
      </section>
    </div>
  );
}
