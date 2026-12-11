"use client";

import { services as allServices } from "@/lib/site";

const U = "/images/interests";

export const pickerProducts: { name: string; text: string; img: string; pos?: string }[] = [
  { name: "ListingIQ", text: "Seller lead discovery and nurturing", img: "/product-graphics/listingiq-640.webp" },
  { name: "Agent Hub", text: "Centralized agent and brokerage workflows", img: "/home-cards/agent-hub.webp" },
];

/** Visual services, each with a picture from that service's own published work. */
export const pickerServices: { name: string; img: string; crop?: boolean }[] = [
  { name: "Virtual Staging", img: `${U}/swipe3After.webp` },
  { name: "Virtual Decluttering", img: `${U}/decluttering2-after.webp` },
  { name: "Virtual Renovation", img: `${U}/VR-hero-1.webp` },
  { name: "Virtual Staging & Decluttering", img: `${U}/dcm2-after.webp` },
  { name: "360 Virtual Staging", img: `${U}/bring-After-1-990x1024.webp`, crop: true },
  { name: "3D Architectural Visualization", img: `${U}/3D_architectural_visualization_hero.webp` },
];

const tiled = new Set(["/3d-architectural-visualization/", "/360-virtual-staging/", "/virtual-staging/", "/decluttering/", "/virtual-renovation/", "/virtual-staging-decluttering/"]);
/** The remaining services (marketing, design, IDX, software, video, VR) as compact chips. */
const otherServices = allServices.filter((s) => !tiled.has(s.href)).map((s) => s.label);

function Tile({ name, img, sub, crop, pos, checked, onPick }: { name: string; img: string; sub?: string; crop?: boolean; pos?: string; checked: boolean; onPick: () => void }) {
  return (
    <label className={`of-tile${sub ? " ip-product" : ""}`}>
      <input type="checkbox" name="services" value={name} defaultChecked={checked} onChange={onPick} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img} alt="" loading="lazy" className={crop ? "of-crop" : undefined} style={pos ? { objectPosition: pos } : undefined} />
      <span className="of-tile-name">{name}{sub && <small>{sub}</small>}</span>
      <span className="of-tile-check" aria-hidden />
    </label>
  );
}

/**
 * Products and services in one multi-select (checkbox name "services").
 * `first` decides which group leads: the order form leads with services, the demo form with products.
 */
export default function InterestPicker({ first, preselect = [], error, onPick }: { first: "services" | "products"; preselect?: string[]; error?: string; onPick: () => void }) {
  const products = (
    <div className="ip-group" key="p">
      <p className="ip-label">Products</p>
      <div className="ip-products">{pickerProducts.map((p) => <Tile key={p.name} name={p.name} img={p.img} sub={p.text} pos={p.pos} checked={preselect.includes(p.name)} onPick={onPick} />)}</div>
    </div>
  );
  const services = (
    <div className="ip-group" key="s">
      <p className="ip-label">Services</p>
      <div className="of-tiles">{pickerServices.map((s) => <Tile key={s.name} name={s.name} img={s.img} crop={s.crop} checked={preselect.includes(s.name)} onPick={onPick} />)}</div>
      <div className="ip-chips">
        {otherServices.map((name) => (
          <label key={name} className="ip-chip">
            <input type="checkbox" name="services" value={name} defaultChecked={preselect.includes(name)} onChange={onPick} />
            <span>{name}</span>
          </label>
        ))}
      </div>
    </div>
  );
  return (
    <fieldset className="of-services">
      <legend>What are you interested in? <em>(choose one or more)</em></legend>
      {first === "products" ? [products, services] : [services, products]}
      {error && <p className="of-err" role="alert">{error}</p>}
    </fieldset>
  );
}
