/**
 * Every before/after pair already published on the Stagifi service pages, in one list for the
 * Virtual Staging Portfolio. `service` is the service page it comes from (and the price shown).
 */
const U = "/images/portfolio";
const CL = "/images/portfolio";

export type PortfolioService = "/virtual-staging/" | "/decluttering/" | "/360-virtual-staging/";
export type PortfolioItem = { service: PortfolioService; title: string; before: string; after: string };

export const portfolioServices: { href: PortfolioService; label: string }[] = [
  { href: "/virtual-staging/", label: "Virtual Staging" },
  { href: "/decluttering/", label: "Decluttering" },
  { href: "/360-virtual-staging/", label: "360 Staging" },
];

const vs = (title: string, before: string, after: string): PortfolioItem => ({ service: "/virtual-staging/", title, before: `${U}/${before}`, after: `${U}/${after}` });
const dc = (title: string, before: string, after: string): PortfolioItem => ({ service: "/decluttering/", title, before: before.startsWith("http") ? before : `${U}/${before}`, after: after.startsWith("http") ? after : `${U}/${after}` });
const v360 = (title: string, before: string, after: string): PortfolioItem => ({ service: "/360-virtual-staging/", title, before: `${U}/${before}`, after: `${U}/${after}` });

export const portfolio: PortfolioItem[] = [
  vs("Living room", "swipe1before.webp", "swipe1after.webp"),
  dc("Garage", "decluttering1-before.webp", "decluttering1-after.webp"),
  v360("Living area", "bring-Before-0-990x1024.webp", "bring-After-0.webp"),
  vs("Children’s room", "swipe2before.webp", "swipe2After.webp"),
  dc("Living room with kitchen", "decluttering2-before.webp", "decluttering2-after.webp"),
  vs("Open-plan living", "swipe3before.webp", "swipe3After.webp"),
  v360("Bedroom", "bring-Before-1.webp", "bring-After-1-990x1024.webp"),
  dc("Laundry room", "decluttering3-before.webp", "decluttering3-after.webp"),
  vs("Living room", "swipe4Before.webp", "swipe4After.webp"),
  vs("Bedroom", "swipe5Before.webp", "swipe5After.webp"),
  dc("Bedroom", "decluttering4-before-Copy.webp", "decluttering4-after.webp"),
  v360("Outdoors", "bring-Before-2.webp", "bring-After-2-990x1024.webp"),
  dc("Kitchen", "decluttering5-before.webp", "decluttering5-after.webp"),
  v360("Kitchen", "bring-Before-3.webp", "bring-After-3-990x1024.webp"),
  v360("Different styles", "bring-Before-4.webp", "bring-After-4-990x1024.webp"),
  ...[1, 2, 3, 4, 5, 6].map((n) => vs(`Staged room ${n}`, `vsm${n}-before.webp`, `vsm${n}-after.webp`)),
  ...[1, 2, 3, 4, 5].map((n) => dc(`Decluttered room ${n}`, `dcm${n}-before.webp`, `dcm${n}-after.webp`)),
  dc("Decluttered room 6", `${CL}/01-2_285389ae4.webp`, `${CL}/02-4_2854571d9.webp`),
];
