const U = "/images/site";
const C = "/images/site";
export const pictures = {
  team: `${C}/about3.webp`,
  interior: `${C}/about2.webp`,
  vision: `${C}/about1.webp`,
  architecture: `${C}/er1.webp`,
  architecture2: `${C}/er2.webp`,
  render: `${C}/LivingRoomCam21.jpg`,
  floor: `${U}/fp1.webp`,
};
export const rooms = [
  { name: "Living room", before: `${U}/swipe1before.webp`, after: `${U}/swipe1after.webp` },
  { name: "Dining & living", before: `${U}/swipe3before.webp`, after: `${U}/swipe3After.webp` },
  { name: "Bedroom", before: `${U}/swipe5Before.webp`, after: `${U}/swipe5After.webp` },
  { name: "Children’s room", before: `${U}/swipe2before.webp`, after: `${U}/swipe2After.webp` },
];
export const cases = [
  { name: "Sunnyside Avenue", address: "4440 W Sunnyside Ave, Apt 1N · Chicago", description: "A vacant property reimagined as a welcoming home through virtual staging.", image: `${C}/2121.webp`, href: "/work/sunnyside-avenue-chicago/" },
  { name: "Fairfield Avenue", address: "939 N Fairfield Ave, #2 · Chicago", description: "Creative furniture placement to communicate the functionality of a compact space.", result: { value: "1 week", label: "From virtual staging to under contract" }, image: `${U}/main_1741853347_QI0gWBuGpD-1024x976.webp`, href: "/work/fairfield-avenue-chicago/" },
  { name: "Trumbull Avenue", address: "7943 S Trumbull Ave · Chicago", description: "A refreshed visual presentation to help buyers imagine the property’s potential.", image: `${C}/upscale_212892924.webp`, href: "/work/trumbull-avenue-chicago/" },
];
export const workCategories = [
  { label: "Product Demonstrations", href: "/work/product-demonstrations/", description: "Explore the workflows behind ListingIQ and Agent Hub.", image: null },
  { label: "Case Studies", href: "/work/case-studies/", description: "Real Chicago property transformations and their context.", image: cases[0].image },
  { label: "Virtual Staging Portfolio", href: "/work/virtual-staging-portfolio/", description: "Compare original rooms with digitally furnished spaces.", image: rooms[0].after },
  { label: "3D & Immersive Portfolio", href: "/work/3d-immersive-portfolio/", description: "Architecture, spatial storytelling and interactive tours.", image: pictures.architecture },
];
