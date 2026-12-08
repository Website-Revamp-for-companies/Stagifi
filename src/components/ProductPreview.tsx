"use client";

import { useState } from "react";

const products = {
  listingiq: { tab: "ListingIQ", title: "Seller Intelligence", subtitle: "Discover, engage and nurture opportunities.", nav: ["Overview", "Lead Pool", "Campaigns", "Follow-ups", "Experiments", "Analytics"], metrics: [["Discover", "Lead signals"], ["Engage", "Campaigns"], ["Qualify", "Conversations"]], bars: [28, 45, 37, 60, 50, 69, 63, 80, 75, 94, 85, 100] },
  agenthub: { tab: "Agent Hub", title: "Your Business at a Glance", subtitle: "One workspace for agents and brokerage teams.", nav: ["Today", "Leads", "Listings", "CMA", "Marketing", "Operations"], metrics: [["Today", "Daily workflow"], ["Manage", "Listing tools"], ["Grow", "Team visibility"]], bars: [40, 60, 49, 74, 65, 79, 85, 72, 95, 89, 100, 93] },
};

type ProductKey = keyof typeof products;

export default function ProductPreview() {
  const [active, setActive] = useState<ProductKey>("listingiq");
  const product = products[active];
  return (
    <div className="v2-product-frame" aria-label="Illustrative product interface">
      <div className="v2-product-tabs" role="tablist" aria-label="Product preview">
        {(Object.keys(products) as ProductKey[]).map((key) => (
          <button key={key} role="tab" aria-selected={active === key} onClick={() => setActive(key)}>
            <span aria-hidden>{key === "listingiq" ? "✳" : "▦"}</span> {products[key].tab}
          </button>
        ))}
      </div>
      <div className="v2-dashboard">
        <div className="v2-dashboard-nav">{product.nav.map((item, index) => <span key={item} className={index === 0 ? "active" : ""}>{item}</span>)}</div>
        <div className="v2-dashboard-main">
          <h2>{product.title}</h2><p>{product.subtitle}</p>
          <div className="v2-metrics">{product.metrics.map(([title, label]) => <div key={title}><strong>{title}</strong><small>{label}</small></div>)}</div>
          <div className="v2-chart" aria-hidden>{product.bars.map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}</div>
          <small>Illustrative activity visualization</small>
        </div>
      </div>
      <p className="v2-frame-note">Conceptual interface · not a live product screenshot</p>
    </div>
  );
}
