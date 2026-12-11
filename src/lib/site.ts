import { cases, pictures, rooms, workCategories } from "./experience";
import { insightHref, insights } from "./insights";
/** Shared Stagifi identity and navigation. */

export const SITE = {
  name: "Stagifi",
  url: "https://stagifi.com",
  logo: "/stagifi-logo.png",
  /** Plays once: the mark draws itself, then holds on the full logo. Transparent WebP made from stagifi-logo-animation.gif. */
  logoAnimated: "/stagifi-logo-animated.webp",
  email: "contact@stagifi.com",
  phone: "+1 312 584 8528",
  phoneHref: "tel:+13125848528",
  address: "676 N Michigan Ave ste 3010 Chicago IL 60611",
  mapUrl: "https://maps.app.goo.gl/3LRCzTWeHF27F7waA",
  youtube: "https://www.youtube.com/@stagifi",
  whatsapp: "https://api.whatsapp.com/send?phone=13472487902",
  // third-party scripts already on the live site
  gaId: "G-QK1NN4BCQR",
  clarityId: "wg4k1ggjej",
  tawk: "https://embed.tawk.to/6a0216dfd261d91c336d48b6/1joc2imtj",
};

/**
 * Published prices, keyed by service page href. The one place prices are set: the service pages
 * and the Services overview cards both read from here, so they cannot disagree. Units are only
 * stated where the live site states them (360 staging is priced per image).
 */
export const servicePrices: Record<string, { label: string; short: string; note?: string }> = {
  "/virtual-staging/": { label: "US$19.00", short: "$19" },
  "/decluttering/": { label: "From US$9.00", short: "From $9", note: "The final price depends on how much needs to be removed from the room." },
  "/virtual-renovation/": { label: "US$19.00", short: "$19" },
  "/virtual-staging-decluttering/": { label: "US$30.00", short: "$30" },
  "/360-virtual-staging/": { label: "From US$35.00 per image", short: "From $35" },
};

/**
 * Proof points published on the live stagifi.com homepage. Only figures the live site states;
 * add new ones here when they are confirmed, and every page that shows proof picks them up.
 */
export const proof = {
  photos: { value: "10,000+", label: "Photos staged" },
  clients: { value: "100+", label: "Happy clients" },
  regions: { value: "15+", label: "U.S. regions served" },
  delivery: { value: "1–2 days", label: "Typical delivery" },
} as const;
export type ProofKey = keyof typeof proof;

/** Lead routes. Every call to action on the site should end in one of these. */
export const leadLinks = {
  order: "/place-an-order/",
  /** Contact form with the service or topic already selected. */
  quote: (interest: string) => `/contact/?interest=${encodeURIComponent(interest)}#enquiry`,
  /** Demo request form with the product already selected. */
  demo: (product?: "ListingIQ" | "Agent Hub") => (product ? `/book-a-demo/?product=${encodeURIComponent(product)}#demo-form` : "/book-a-demo/#demo-form"),
};

export const services = [
  { label: "3D Architectural Visualization", href: "/3d-architectural-visualization/", description: "Exterior renders, interior renders and 3D floor plans." },
  { label: "Interactive VR Simulations", href: "/interactive-vr-simulations/", description: "Interactive virtual environments for training and hands-on simulations." },
  { label: "360 Virtual Staging", href: "/360-virtual-staging/", description: "Immersive 360-degree property visualization and virtual tours." },
  { label: "Virtual Staging", href: "/virtual-staging/", description: "Digitally furnish property photos to help buyers imagine the space." },
  { label: "Decluttering", href: "/decluttering/", description: "Remove distracting items and bring the property into focus." },
  { label: "Virtual Renovation", href: "/virtual-renovation/", description: "Visualize updated interiors and finishes before renovating." },
  { label: "Virtual Staging & Decluttering", href: "/virtual-staging-decluttering/", description: "Clear the clutter and virtually furnish the space in one transformation." },
  { label: "Digital Marketing", href: "/digital-marketing/", description: "SEO, PPC, social media, content and email marketing." },
  { label: "Graphic Design", href: "/graphic-design/", description: "Logos, marketing materials, website layouts and social graphics." },
  { label: "Idx Website", href: "/idx/", description: "Real estate websites with MLS listings, search and lead capture." },
  { label: "Custom Software Development", href: "/custom-software-development/", description: "Tailored web, mobile and enterprise software solutions." },
  { label: "Video Editing", href: "/video-editing/", description: "Polished videos for businesses, products and social media." },
];

export type MegaItem = { label: string; href: string; description: string; image: string | null; price?: string };
export type MegaGroup = { title: string; subtitle: string; accent: string; items: MegaItem[]; cta: { label: string; href: string } };

const svc = (href: string, image: string, description: string): MegaItem => ({
  label: services.find((s) => s.href === href)?.label ?? href, href, image, description, price: servicePrices[href]?.short,
});

/** The "Products" mega menu: Stagifi software and the solutions built on it. */
export const productsMenu: MegaGroup[] = [
  {
    title: "Stagifi Software", subtitle: "AI tools for agents & brokerages", accent: "#236cc8",
    items: [
      { label: "ListingIQ", href: "/products/listingiq/", description: "Flagship · seller intelligence & lead maps", image: "/product-graphics/listingiq.webp" },
      { label: "Agent Hub", href: "/products/agent-hub/", description: "One workspace for your whole team", image: "/home-cards/agent-hub.webp" },
    ],
    cta: { label: "Compare products", href: "/products/" },
  },
  {
    title: "Solutions", subtitle: "Outcomes for real estate teams", accent: "#1b9fd1",
    items: [
      { label: "Lead Generation", href: "/solutions/lead-generation/", description: "Seller intelligence & prospecting", image: "/home-cards/lead-generation.webp" },
      { label: "Brokerage Operations", href: "/solutions/brokerage-operations/", description: "Run the office with less admin", image: "/solution-graphics/brokerage-operations.webp" },
      { label: "Property Marketing", href: "/solutions/property-marketing/", description: "Listings that stand out everywhere", image: "/home-cards/property-marketing.webp" },
      { label: "AI & Workflow Automation", href: "/solutions/ai-automation/", description: "Automate follow-ups and busywork", image: "/home-cards/ai-automation.webp" },
      { label: "Immersive Experiences", href: "/solutions/immersive-experiences/", description: "3D, VR and virtual tours", image: "/home-cards/immersive.webp" },
    ],
    cta: { label: "View all solutions", href: "/solutions/" },
  },
];

/** The "Services" mega menu: every service page, grouped. */
export const servicesMenu: MegaGroup[] = [
  {
    title: "Staging & Decluttering", subtitle: "Listing photos, made move-in ready", accent: "#2f9e6f",
    items: [
      { label: "AI Virtual Staging", href: "/ai-virtual-staging/", description: "Stage a room yourself, instantly", image: rooms[3].after },
      svc("/virtual-staging/", rooms[0].after, "Furnish empty rooms digitally"),
      svc("/decluttering/", rooms[2].after, "Clean, focused property photos"),
      svc("/virtual-renovation/", pictures.interior, "Preview new finishes first"),
      svc("/virtual-staging-decluttering/", rooms[1].after, "Clear and furnish in one step"),
      svc("/360-virtual-staging/", pictures.render, "Immersive 360° tours"),
    ],
    cta: { label: "Place an order", href: "/place-an-order/" },
  },
  {
    title: "3D & Immersive", subtitle: "Spaces before they exist", accent: "#1b9fd1",
    items: [
      svc("/3d-architectural-visualization/", pictures.architecture, "Exteriors, interiors, floor plans"),
      svc("/interactive-vr-simulations/", "/home-cards/immersive.webp", "VR walkthroughs and training"),
    ],
    cta: { label: "View 3D portfolio", href: "/work/3d-immersive-portfolio/" },
  },
  {
    title: "Marketing & Tech", subtitle: "Build, brand and grow", accent: "#b7832f",
    items: [
      svc("/digital-marketing/", "/home-cards/digital-marketing.webp", "SEO, PPC and social media"),
      svc("/graphic-design/", "/home-cards/property-marketing.webp", "Brand, print and social graphics"),
      svc("/idx/", "/home-cards/idx-website.webp", "MLS search & lead capture"),
      svc("/custom-software-development/", "/home-cards/ai-automation.webp", "Web, mobile and enterprise"),
      svc("/video-editing/", pictures.architecture2, "Property & brand video"),
    ],
    cta: { label: "View all services", href: "/services/" },
  },
];

const work = (href: string) => workCategories.find((w) => w.href === href)!;
const insightCovers: Record<string, string> = {
  "Virtual staging": rooms[2].after,
  "Seller intelligence": "/listingiq-banners/listingiq-1.webp",
  "Brokerage operations": "/home-cards/operate.webp",
  "AI in real estate": "/home-cards/ai-automation.webp",
};

/** The "Resources" mega menu: everything that is not a product, service, About or Contact. */
export const resourcesMenu: MegaGroup[] = [
  {
    title: "Our Work", subtitle: "Browse what we have delivered", accent: "#236cc8",
    items: [
      { ...work("/work/virtual-staging-portfolio/"), description: "Before & after, room by room" },
      { ...work("/work/3d-immersive-portfolio/"), description: "Architecture, renders and tours" },
      { ...work("/work/product-demonstrations/"), image: "/listingiq-banners/listingiq-2.webp", description: "ListingIQ & Agent Hub workflows" },
    ],
    cta: { label: "View all work", href: "/work/" },
  },
  {
    title: "Case Studies", subtitle: "Real Chicago transformations", accent: "#2f9e6f",
    items: cases.map((c) => ({ label: c.name, href: c.href, description: c.address, image: c.image })),
    cta: { label: "All case studies", href: "/work/case-studies/" },
  },
  {
    title: "Insights", subtitle: "Guides for modern real estate teams", accent: "#1b9fd1",
    items: insights.filter((i) => insightCovers[i.category]).map((i) => ({ label: i.title, href: insightHref(i.slug), description: i.category, image: insightCovers[i.category] })),
    cta: { label: "Browse the library", href: "/resources/#library" },
  },
  {
    title: "Help & Support", subtitle: "Orders, accounts and answers", accent: "#b7832f",
    items: [
      { label: "Help Center", href: "/help_support/", description: "FAQs, onboarding and support requests", image: "/home-cards/operate.webp" },
      { label: "Place an Order", href: "/place-an-order/", description: "Start a new staging project", image: rooms[1].after },
      { label: "Book a Demo", href: "/book-a-demo/", description: "A walkthrough of our products", image: "/product-graphics/listingiq.webp" },
    ],
    cta: { label: "Get support", href: "/help_support/" },
  },
];

type NavItem = { label: string; href: string; mega?: MegaGroup[]; children?: { label: string; href: string }[] };

export const mainNav: NavItem[] = [
  { label: "Products", href: "/products/", mega: productsMenu },
  { label: "Services", href: "/services/", mega: servicesMenu },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
  { label: "Resources", href: "/resources/", mega: resourcesMenu },
];

export const footerExplore = [
  { label: "ListingIQ", href: "/products/listingiq/" },
  { label: "Agent Hub", href: "/products/agent-hub/" },
];

export const footerServicesA = [
  { label: "AI Virtual Staging", href: "/ai-virtual-staging/" },
  ...services,
  { label: "All Services", href: "/services/" },
];

export const footerServicesB = [
  { label: "About", href: "/about/" },
  { label: "Our Work", href: "/work/" },
  ...workCategories.map(({ label, href }) => ({ label, href })),
  { label: "Insights", href: "/resources/" },
  { label: "Contact", href: "/contact/" },
  { label: "Help & Support", href: "/help_support/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms & Conditions", href: "/terms-conditions/" },
];

const noAvatar = "/images/clients/none.webp";

export const testimonials = [
  {
    quote: "The level of realism in the 3D visuals made all the difference our project sold pre-construction faster than we imagined!",
    name: "Aaron Vanderbilt",
    title: "The Vanderbilt Group, LLC",
    img: "/images/clients/arron.webp",
  },
  {
    quote: "The ability to present a fully realized design through 3D renders helped us close a sale before the foundation was even poured!",
    name: "Edward Mcbrearty",
    title: "Evolving Homes Chicago",
    img: noAvatar,
  },
  {
    quote: "We turned concepts into sales thanks to high-quality 3D visuals—our property was sold long before construction even started!",
    name: "Michael Kang",
    title: "Spacematch Inc.",
    img: "/images/clients/michael.webp",
  },
  {
    quote: "The 3D visualizations made it effortless to showcase our project before construction, leading to a quick and profitable sale!",
    name: "Janusz Luterek",
    title: "Negotiable Realty Services",
    img: noAvatar,
  },
  {
    quote: "Buyers were convinced the moment they saw the 3D visuals—our project sold pre-construction without hesitation!",
    name: "Errol Kirsch",
    title: "Proprietor | Errol Kirsch Architects",
    img: "/images/clients/errol.webp",
  },
];

export const clientLogos = [18, 17, 16, 15, 14, 13, 25, 24, 22, 21, 19].map((n) => ({
  src: `/images/clients/clinet-logo-image-${n}.webp`,
  alt: "Client logo",
}));
