/* eslint-disable @next/next/no-img-element */
import BeforeAfter from "./BeforeAfter";
import LivePreview from "./LivePreview";
import V2Testimonials from "./V2Testimonials";

const U = "https://stagifi.com/wp-content/uploads/2026/01";
const C = "https://res.cloudinary.com/dqy1khwtp/images/f_auto,q_auto";
const SG = (name: string) => `${U}/${name}`;

type Step = { title: string; text: string };
type ServiceMedia = {
  title: string;
  gallery: { src: string; alt: string }[];
  comparison?: { before: string; after: string; beforeAlt: string; afterAlt: string };
  tour?: string;
  video?: string;
  process: Step[];
};

const process = (items: [string, string][]): Step[] => items.map(([title, text]) => ({ title, text }));

const serviceMedia: Record<string, ServiceMedia> = {
  "/services/virtual-staging/": {
    title: "Virtual staging created for real property marketing",
    gallery: [{ src: SG("VS-hero.webp"), alt: "Virtually staged living room" }, { src: SG("swipe2After.webp"), alt: "Virtually staged children's room" }, { src: SG("swipe5After.webp"), alt: "Virtually staged bedroom" }],
    comparison: { before: SG("swipe1before.webp"), after: SG("swipe1after.webp"), beforeAlt: "Empty living room before virtual staging", afterAlt: "Living room after virtual staging" },
    process: process([["Share the photographs", "Upload clear property images and tell us how the listing will be marketed."], ["Choose the direction", "Confirm room use, visual style and any property features that must remain unchanged."], ["Create and quality-check", "The room is furnished digitally and checked for perspective, lighting and physical accuracy."], ["Review and receive", "Review the presentation, request agreed refinements and receive marketing-ready files."]]),
  },
  "/services/virtual-staging/ai/": {
    title: "AI-assisted staging for efficient visual preparation",
    gallery: [{ src: `${C}/v1779107974/heroHomeAfter-sm/heroHomeAfter-sm.webp`, alt: "AI-assisted staged bedroom" }, { src: SG("swipe3After.webp"), alt: "AI-assisted open-plan staging" }, { src: SG("swipe4After.webp"), alt: "AI-assisted living room staging" }],
    comparison: { before: `${C}/v1779107979/heroHomeImg-sm/heroHomeImg-sm.webp`, after: `${C}/v1779107974/heroHomeAfter-sm/heroHomeAfter-sm.webp`, beforeAlt: "Bedroom before digital staging", afterAlt: "Bedroom after AI-assisted digital staging" },
    process: process([["Submit eligible images", "Provide well-lit photographs and identify each room's intended use."], ["Set the staging brief", "Select the preferred furnishing direction and note fixed architectural features."], ["Generate and curate", "AI-assisted concepts are prepared and reviewed for visual consistency and usability."], ["Quality review", "We check the selected imagery before preparing the final marketing files."], ["Receive and disclose", "Download the approved files and disclose digital staging wherever required."]]),
  },
  "/services/virtual-staging/custom/": {
    title: "Human-directed staging for distinctive spaces",
    gallery: [{ src: SG("swipe1after.webp"), alt: "Custom staged living room" }, { src: SG("swipe3After.webp"), alt: "Custom staged open-plan room" }, { src: SG("swipe5After.webp"), alt: "Custom staged bedroom" }],
    comparison: { before: SG("swipe4Before.webp"), after: SG("swipe4After.webp"), beforeAlt: "Open-plan room before custom staging", afterAlt: "Open-plan room after custom staging" },
    process: process([["Creative consultation", "Discuss the property, target audience, listing context and desired visual direction."], ["Detailed art direction", "Define furniture, finishes, composition and the details that make the property distinctive."], ["Custom production", "Artists build the presentation around the supplied room and approved direction."], ["Collaborative refinement", "Review the work and provide consolidated feedback for the agreed revision round."], ["Final delivery", "Receive high-resolution files prepared for the intended property-marketing channels."]]),
  },
  "/services/decluttering/": {
    title: "Cleaner property photographs without a physical clear-out",
    gallery: [{ src: SG("decluttering1-after.webp"), alt: "Garage after virtual decluttering" }, { src: SG("decluttering2-after.webp"), alt: "Living room after virtual decluttering" }, { src: SG("decluttering4-after.webp"), alt: "Bedroom after virtual decluttering" }],
    comparison: { before: SG("decluttering1-before.webp"), after: SG("decluttering1-after.webp"), beforeAlt: "Garage before virtual decluttering", afterAlt: "Garage after virtual decluttering" },
    process: process([["Upload the room", "Send clear photographs and identify the image's intended listing use."], ["Mark what should change", "Tell us which movable items should be removed and which features must remain."], ["Remove and reconstruct", "Selected clutter is removed while visible surfaces and room geometry are carefully reconstructed."], ["Review and deliver", "Approve the cleaned presentation and receive the final high-resolution image."]]),
  },
  "/services/virtual-renovation/": {
    title: "Visualize renovation potential before construction",
    gallery: [{ src: "https://stagifi.com/wp-content/uploads/2025/12/download-4.png", alt: "Virtual renovation concept" }, { src: "https://stagifi.com/wp-content/uploads/2025/12/download-6.png", alt: "Renovated interior visualization" }, { src: SG("vsm3-after.webp"), alt: "Property after virtual renovation" }],
    comparison: { before: SG("vsm1-before.webp"), after: SG("vsm1-after.webp"), beforeAlt: "Room before virtual renovation", afterAlt: "Room after virtual renovation" },
    process: process([["Capture the existing space", "Provide photographs, plans and the physical details that must remain accurate."], ["Define the renovation", "Choose the surfaces, fixtures, colors and spatial changes to visualize."], ["Build the concept", "The proposed improvements are applied with coordinated materials, lighting and perspective."], ["Review the design", "Check the concept and consolidate any agreed visual refinements."], ["Present the potential", "Receive finished imagery suitable for planning and property marketing."]]),
  },
  "/services/virtual-staging-decluttering/": {
    title: "From occupied and cluttered to clean and staged",
    gallery: [{ src: `${C}/v1777409185/download-4/download-4.jpg`, alt: "Living room staging and decluttering" }, { src: `${C}/v1777409175/download-6/download-6.jpg`, alt: "Dining room staging and decluttering" }, { src: SG("vsm4-after.webp"), alt: "Decluttered and staged room" }],
    comparison: { before: SG("dcm1-before.webp"), after: SG("dcm1-after.webp"), beforeAlt: "Room before decluttering and staging", afterAlt: "Room after decluttering and staging" },
    process: process([["Send occupied-room photos", "Upload the listing photographs and identify the room purpose."], ["Confirm removals", "Mark personal items and movable objects that should be digitally removed."], ["Rebuild and stage", "Surfaces are reconstructed before coordinated furniture and decor are added."], ["Review the complete scene", "Check both the cleanup and staging direction in one consolidated review."], ["Receive listing imagery", "Download the approved, presentation-ready files with appropriate staging disclosure."]]),
  },
  "/services/360-virtual-staging/": {
    title: "Explore a property experience from every angle",
    gallery: [{ src: `${C}/v1777436773/photo-1600607687939-ce8a6c25118c-1/photo-1600607687939-ce8a6c25118c-1.webp`, alt: "360-degree property experience" }, { src: SG("bring-After-0.webp"), alt: "Staged 360 living space" }, { src: SG("bring-After-2-990x1024.webp"), alt: "Staged 360 property interior" }],
    tour: "https://virtualtour.stagifi.com/3882-s-martin-luther-king-drive/",
    process: process([["Define the experience", "Confirm the property, audience, platform and scenes the tour needs to communicate."], ["Prepare panoramic assets", "Provide compatible 360-degree imagery or coordinate the required visual source files."], ["Stage and assemble", "Spaces are visually prepared and connected into a navigable experience."], ["Test the journey", "Navigation, scene quality and device behavior are reviewed before release."], ["Publish and share", "Receive the approved tour link or agreed deployment package."]]),
  },
  "/services/architectural-visualization/": {
    title: "Architecture presented before it is built",
    gallery: [{ src: `${C}/v1777414091/er1/er1.png`, alt: "Exterior architectural rendering" }, { src: `${C}/v1777409194/LivingRoomCam21/LivingRoomCam21.jpg`, alt: "Interior architectural rendering" }, { src: SG("fp2.webp"), alt: "Rendered 3D floor plan" }],
    tour: "https://virtualtour.stagifi.com/3882-s-martin-luther-king-drive/",
    process: process([["Share the project brief", "Provide plans, references, intended audience, output requirements and timeline."], ["Model the architecture", "Build the approved geometry and camera views from the supplied source information."], ["Apply materials and lighting", "Develop surfaces, landscaping, furnishings and lighting around the design intent."], ["Render and review", "Prepare review imagery, gather consolidated feedback and make agreed refinements."], ["Deliver final assets", "Export the approved stills, floor plans or interactive experience in the required formats."]]),
  },
  "/services/vr-simulations/": {
    title: "Interactive simulations designed around real workflows",
    gallery: [{ src: `${C}/v1777436773/photo-1600607687939-ce8a6c25118c-1/photo-1600607687939-ce8a6c25118c-1.webp`, alt: "Immersive simulated environment" }, { src: SG("3D_architectural_visualization_hero.webp"), alt: "Detailed virtual environment" }, { src: `${C}/v1777414064/ir1_21501adbe/ir1_21501adbe.png`, alt: "Interactive interior environment" }],
    video: "https://res.cloudinary.com/dqy1khwtp/video/upload/v1778667185/Pharma_Demo_Stagifi_2_c3enmu.mp4",
    process: process([["Define the learning objective", "Identify the real-world task, decisions, users and measurable training outcome."], ["Map the experience", "Translate the workflow into scenes, interactions, feedback and completion logic."], ["Build the simulation", "Create the environment, interface and interactive behaviors for the target hardware."], ["Test with users", "Validate usability, sequence accuracy, performance and the reporting experience."], ["Deploy and support", "Package the approved experience and provide agreed deployment guidance."]]),
  },
  "/services/software-development/": {
    title: "Purpose-built software for practical operations",
    gallery: [{ src: SG("soft-dev-info.webp"), alt: "Custom software interface design" }, { src: SG("sft1-263x300.webp"), alt: "Custom application screen" }, { src: SG("idx2-263x300.webp"), alt: "Responsive software interface" }],
    process: process([["Discovery", "Document users, current workflows, constraints and the business outcome the software must support."], ["Prototype", "Map the architecture and validate key journeys with wireframes or an interactive prototype."], ["Develop iteratively", "Build in reviewable increments with clear acceptance criteria and feedback cycles."], ["Test and prepare", "Complete functional, responsive, accessibility and release-readiness checks."], ["Launch and support", "Deploy the approved release and establish the agreed maintenance and improvement plan."]]),
  },
  "/services/idx-websites/": {
    title: "Property discovery experiences built around real buyers",
    gallery: [{ src: SG("idx1-263x300.webp"), alt: "IDX real estate website" }, { src: SG("idx2-263x300.webp"), alt: "IDX property-search interface" }, { src: SG("idx3-263x300.webp"), alt: "Responsive IDX listing website" }],
    process: process([["Business and MLS discovery", "Confirm the audience, service area, brand requirements and supported listing-data arrangement."], ["Structure the buyer journey", "Plan navigation, property search, listing detail and lead-capture paths."], ["Design and integrate", "Build the responsive interface and configure supported IDX or MLS functionality."], ["Validate the experience", "Test search behavior, forms, mobile layouts, accessibility and content."], ["Launch and improve", "Publish the approved website and monitor agreed performance and content needs."]]),
  },
  "/services/digital-marketing/": {
    title: "Campaigns connected to clear real estate objectives",
    gallery: [{ src: SG("digital-marketing-second-sec-995x1024.webp"), alt: "Digital marketing campaign planning" }, { src: SG("graphics-image-5-263x300.webp"), alt: "Digital campaign creative" }, { src: SG("graphics-image-6-263x300.webp"), alt: "Social media marketing asset" }],
    process: process([["Audit and goal setting", "Review the current presence, audience, offer, channels and measurable objective."], ["Build the strategy", "Define the message, content, campaign structure and channel responsibilities."], ["Produce and launch", "Prepare approved creative, configure campaigns and complete pre-launch checks."], ["Measure performance", "Review relevant engagement and conversion signals against the agreed objective."], ["Optimize deliberately", "Refine creative, audience and channel decisions using the available evidence."]]),
  },
  "/services/graphic-design/": {
    title: "Visual communication shaped around the brand",
    gallery: [{ src: SG("graphics-page-second-995x1024.webp"), alt: "Graphic design composition" }, { src: SG("graphics-image-5-263x300.webp"), alt: "Brand marketing design" }, { src: SG("graphics-image-6-263x300.webp"), alt: "Digital graphic design" }],
    process: process([["Discover the brand", "Clarify the audience, communication goal, brand rules, formats and practical constraints."], ["Explore concepts", "Develop visual directions that make the message and hierarchy easy to evaluate."], ["Design the system", "Build the selected direction into consistent, production-ready layouts."], ["Refine together", "Apply consolidated feedback while protecting clarity and visual consistency."], ["Prepare final files", "Deliver the approved assets in the formats required for print or digital use."]]),
  },
  "/services/video-editing/": {
    title: "Video stories edited for attention and clarity",
    gallery: [{ src: SG("vedio-editing-second-sec-995x1024.webp"), alt: "Professional video editing workspace" }, { src: SG("graphics-image-5-263x300.webp"), alt: "Branded video title design" }, { src: SG("download-3.png"), alt: "Real estate visual content" }],
    process: process([["Brief the story", "Define the audience, channel, desired action, duration and reference style."], ["Review the footage", "Organize source material and identify the strongest sequence for the intended message."], ["Build the edit", "Shape pacing, transitions, graphics and narrative into a cohesive first cut."], ["Finish sound and color", "Balance audio, music, color and on-screen elements for consistent presentation."], ["Review and export", "Apply agreed feedback and deliver the approved formats for each destination."]]),
  },
};

export function isServiceRoute(route: string) {
  return route !== "/services/" && route.startsWith("/services/");
}

export default function ServiceEnhancements({ route }: { route: string }) {
  const data = serviceMedia[route];
  if (!data) return null;
  return (
    <div className="v2-service-extras">
      <section className="v2-service-stats"><div className="v2-wrap"><div><strong>2</strong><span>Proprietary products</span></div><div><strong>5</strong><span>Solution areas</span></div><div><strong>12</strong><span>Specialist services</span></div><div><strong>{data.process.length}</strong><span>Delivery stages</span></div></div></section>

      <section className="v2-service-media"><div className="v2-wrap"><p className="v2-eyebrow">Selected work</p><h2>{data.title}</h2>
        {data.comparison && <div className="v2-service-comparison"><BeforeAfter before={data.comparison.before} after={data.comparison.after} altBefore={data.comparison.beforeAlt} altAfter={data.comparison.afterAlt} className="v2-service-before-after" /><div><span>Interactive comparison</span><h3>Move the divider to explore the transformation.</h3><p>Every altered property image should be accurately disclosed when it is used in marketing.</p></div></div>}
        <div className="v2-service-gallery">{data.gallery.map((image, index) => <figure key={image.src} className={index === 0 ? "featured" : ""}><img src={image.src} alt={image.alt} loading="lazy" /><figcaption>{image.alt}</figcaption></figure>)}</div>
      </div></section>

      {(data.tour || data.video) && <section className="v2-service-experience"><div className="v2-wrap"><p className="v2-eyebrow">Interactive experience</p><h2>{data.video ? "See the work in motion." : "Step inside the experience."}</h2><p>{data.video ? "Watch an approved Stagifi demonstration to understand how detailed environments and sequences come together." : "Open the approved tour and explore how space, navigation and presentation work together."}</p>{data.video ? <video controls preload="metadata" playsInline src={data.video} /> : <LivePreview src={data.tour!} />}</div></section>}

      <section className="v2-service-process"><div className="v2-wrap"><p className="v2-eyebrow">Our process</p><h2>A clear path from brief to delivery.</h2><div className="v2-process-grid">{data.process.map((step, index) => <article key={step.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></div></section>

      <V2Testimonials />
    </div>
  );
}
