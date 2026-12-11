"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { insights } from "@/lib/insights";
import { pictures, rooms } from "@/lib/experience";
import Img from "@/components/Img";

/** Cover image for each insight category. */
const covers: Record<string, string> = {
  "Virtual staging": rooms[2].after,
  "Property marketing": "/home-cards/property-marketing.webp",
  "Seller intelligence": "/listingiq-banners/listingiq-1.webp",
  "Brokerage operations": "/home-cards/operate.webp",
  "AI in real estate": "/home-cards/ai-automation.webp",
  "Product updates": "/listingiq-banners/listingiq-2.webp",
};

export default function InsightLibrary({ focus }: { focus?: string }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const categories = ["All", ...new Set(insights.map((i) => i.category))];
  const q = query.trim().toLowerCase();
  const shown = insights.filter((i) => (category === "All" || i.category === category) && `${i.title} ${i.text} ${i.category}`.toLowerCase().includes(q));
  const reset = () => { setQuery(""); setCategory("All"); };

  // /resources/<slug>/ (e.g. from the Resources mega menu): clear filters so the guide is visible,
  // scroll it into view and highlight it briefly. `n` re-triggers when the same guide is opened again.
  const [target, setTarget] = useState<{ slug: string; n: number } | null>(null);
  useEffect(() => {
    if (!focus) return;
    const go = () => { setQuery(""); setCategory("All"); setTarget({ slug: focus, n: Date.now() }); };
    // A click on a link to the URL already open is not a navigation, so `focus` does not change: catch it here.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a") as HTMLAnchorElement | null;
      if (a && a.pathname === window.location.pathname && !a.hash) window.setTimeout(go, 0);
    };
    go();
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [focus]);
  useEffect(() => {
    if (!target) return;
    const scroll = window.setTimeout(() => document.getElementById(target.slug)?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
    const clear = window.setTimeout(() => setTarget(null), 2600);
    return () => { window.clearTimeout(scroll); window.clearTimeout(clear); };
  }, [target]);

  return (
    <>
      <div className="rs-controls">
        <label className="rs-search"><span className="sr-only">Search insights</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search topics…" type="search" /></label>
        <div className="rs-filter" role="group" aria-label="Filter insights">
          {categories.map((c) => <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}
        </div>
      </div>
      <p className="rs-results" aria-live="polite">{shown.length} {shown.length === 1 ? "guide" : "guides"}</p>
      <div className="rs-grid">
        {shown.map((i, j) => (
          <article key={i.slug} id={i.slug} className={`rs-card ${target?.slug === i.slug ? "is-target" : ""}`}>
            <div className="v2-card-media"><Img src={covers[i.category] ?? pictures.render} alt="" sizes="(max-width: 700px) 94vw, (max-width: 1100px) 50vw, 34vw" /><span className="rs-chip">{i.category}</span></div>
            <div className="rs-card-body">
              <p className="v2-card-index">Guide {String(j + 1).padStart(2, "0")}</p>
              <h3>{i.title}</h3>
              <p>{i.text}</p>
              <Link href={i.href}>Explore related <b aria-hidden>↗</b></Link>
            </div>
          </article>
        ))}
      </div>
      {!shown.length && <p className="rs-empty">No matching guides. Try a different search or <button type="button" onClick={reset}>clear filters</button>.</p>}
    </>
  );
}
