import { workCategories } from "./experience";
/** Shared Stagifi identity and navigation. */

export const SITE = {
  name: "Stagifi",
  url: "https://stagifi.com",
  logo: "/stagifi-logo.png",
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

export const mainNav = [
  { label: "Products", href: "/products/", children: [{ label: "ListingIQ", href: "/products/listingiq/" }, { label: "Agent Hub", href: "/products/agent-hub/" }] },
  { label: "Solutions", href: "/solutions/", children: [
    { label: "Lead Generation & Seller Intelligence", href: "/solutions/lead-generation/" },
    { label: "Brokerage Operations", href: "/solutions/brokerage-operations/" },
    { label: "Property Marketing", href: "/solutions/property-marketing/" },
    { label: "AI & Workflow Automation", href: "/solutions/ai-automation/" },
    { label: "Immersive Experiences", href: "/solutions/immersive-experiences/" },
  ] },
  { label: "Services", href: "/services/", children: services },
  { label: "Our Work", href: "/work/", children: workCategories.map(({ label, href }) => ({ label, href })) },
  { label: "Company", href: "/about/", children: [{ label: "About Stagifi", href: "/about/" }, { label: "Contact", href: "/contact/" }] },
  { label: "Resources", href: "/resources/", children: [{ label: "Insights", href: "/resources/" }, { label: "Help & Support", href: "/help_support/" }] },
];

export const footerExplore = [
  { label: "ListingIQ", href: "/products/listingiq/" },
  { label: "Agent Hub", href: "/products/agent-hub/" },
];

export const footerServicesA = [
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

const noAvatar = "https://res.cloudinary.com/dqy1khwtp/images/w_42,h_42,c_fill,g_auto/f_auto,q_auto/v1777409135/none/none.webp";

export const testimonials = [
  {
    quote: "The level of realism in the 3D visuals made all the difference our project sold pre-construction faster than we imagined!",
    name: "Aaron Vanderbilt",
    title: "The Vanderbilt Group, LLC",
    img: "https://stagifi.com/wp-content/uploads/2026/01/arron.webp",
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
    img: "https://stagifi.com/wp-content/uploads/2026/01/michael.webp",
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
    img: "https://stagifi.com/wp-content/uploads/2026/01/errol.webp",
  },
];

export const clientLogos = [18, 17, 16, 15, 14, 13, 25, 24, 22, 21, 19].map((n) => ({
  src: `https://stagifi.com/wp-content/uploads/2026/01/clinet-logo-image-${n}.webp`,
  alt: "Client logo",
}));
