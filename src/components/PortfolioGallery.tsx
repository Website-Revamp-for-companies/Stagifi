"use client";

import Link from "next/link";
import { useState } from "react";
import BeforeAfter from "./BeforeAfter";
import { portfolio, portfolioServices, type PortfolioService } from "@/lib/portfolio";
import { leadLinks, servicePrices } from "@/lib/site";

const PAGE = 8;

/** Filterable before/after gallery: drag (or arrow keys) to compare; each pair links to ordering it. */
export default function PortfolioGallery() {
  const [filter, setFilter] = useState<PortfolioService | "all">("all");
  const [limit, setLimit] = useState(PAGE);
  const items = filter === "all" ? portfolio : portfolio.filter((p) => p.service === filter);
  const shown = items.slice(0, limit);
  const label = (href: PortfolioService) => portfolioServices.find((s) => s.href === href)?.label ?? "";

  return (
    <div className="pg">
      <div className="pg-filters" role="group" aria-label="Filter by service">
        {[{ href: "all" as const, label: "All work" }, ...portfolioServices].map((s) => {
          const count = s.href === "all" ? portfolio.length : portfolio.filter((p) => p.service === s.href).length;
          return (
            <button key={s.href} type="button" aria-pressed={filter === s.href} className={filter === s.href ? "is-on" : ""} onClick={() => { setFilter(s.href); setLimit(PAGE); }}>
              {s.label} <span>{count}</span>
            </button>
          );
        })}
      </div>
      <p className="pg-hint">Drag the handle on any photo, or tab to it and use the arrow keys, to compare before and after.</p>

      <div className="pg-grid">
        {shown.map((p) => (
          <figure key={p.before} className="pg-item">
            <BeforeAfter before={p.before} after={p.after} altBefore={`${p.title} before ${label(p.service).toLowerCase()}`} altAfter={`${p.title} after ${label(p.service).toLowerCase()}`} className="pg-compare" />
            <figcaption>
              <div>
                <span className="pg-tag">{label(p.service)}</span>
                <strong>{p.title}</strong>
              </div>
              <div className="pg-order">
                {servicePrices[p.service] && <span>{servicePrices[p.service].short}</span>}
                <Link href={leadLinks.order}>Order this <b aria-hidden>↗</b></Link>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>

      {limit < items.length && (
        <div className="pg-more">
          <button type="button" className="v2-button v2-button-secondary" onClick={() => setLimit((l) => l + PAGE)}>
            Show more ({items.length - limit} left)
          </button>
        </div>
      )}
    </div>
  );
}
