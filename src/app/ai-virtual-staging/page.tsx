import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import StagingStudio from "@/components/StagingStudio";
import BeforeAfter from "@/components/BeforeAfter";
import LeadBand from "@/components/LeadBand";
import { rooms } from "@/lib/experience";
import { leadLinks, servicePrices } from "@/lib/site";
import "./ai-virtual-staging.css";

export const metadata: Metadata = {
  title: "AI Virtual Staging: Stage an Empty Room Online | Stagifi",
  description: "Upload a photo of an empty room, choose a room type and design style, and Stagifi's AI furnishes it. Try AI virtual staging online, or order designer staging.",
  alternates: { canonical: "/ai-virtual-staging/" },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const steps = [
  { n: "01", title: "Upload a room photo", body: "A JPG, PNG or WebP of an empty or sparse room, up to 10 MB. Drag it in or tap to choose.", icon: "M12 15V4M7.5 8.5 12 4l4.5 4.5M4 15v3.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V15" },
  { n: "02", title: "Pick a room and a style", body: "Bedroom, living room, dining room, kids room, kitchen or home office, in one of seven design styles.", icon: "M4 6h16M4 12h10M4 18h6M17 15l2 2 3-4" },
  { n: "03", title: "Stage, compare, download", body: "The AI furnishes the room. Flip between original and staged, then download the image.", icon: "M12 4v11m0 0-4-4m4 4 4-4M5 20h14" },
];

const styles = [
  { name: "Modern", note: "Clean lines, neutral tones" },
  { name: "Scandinavian", note: "Light woods, soft textiles" },
  { name: "Contemporary", note: "Current, curated, calm" },
  { name: "Coastal", note: "Airy blues and naturals" },
  { name: "Farmhouse", note: "Warm, rustic, lived-in" },
  { name: "Industrial", note: "Metal, leather, raw finish" },
  { name: "Luxury", note: "Rich materials, statement pieces" },
];

const compare = [
  { label: "Who stages it", ai: "AI, in the browser", custom: "Stagifi’s design team" },
  { label: "Turnaround", ai: "Instant", custom: "Typically 1–2 days" },
  { label: "Price", ai: "See the studio", custom: servicePrices["/virtual-staging/"].label + " per image" },
  { label: "Revisions", ai: "Stage again with another style", custom: "Revisions included" },
  { label: "Clutter and old furniture", ai: "Best on empty rooms", custom: "Decluttering available" },
  { label: "Best for", ai: "Quick previews, social posts, ideas", custom: "MLS photos and flagship listings" },
];

const faq = [
  { q: "What is AI virtual staging?", a: "AI virtual staging adds furniture and decor to a photo of a room with software rather than by hand. You upload a photo, choose the room type and style, and the AI returns a furnished version of the same room." },
  { q: "Which photos work best?", a: "Bright, level, wide-angle photos of empty rooms give the best results. Rooms full of furniture or clutter are better served by our designer staging with decluttering." },
  { q: "Can I use AI-staged photos in my listing?", a: "Yes, but tell buyers the photos are virtually staged. Most MLSs and many states require that disclosure, and it is good practice everywhere. Keep the original photo in the listing alongside the staged one." },
  { q: "What happens to the photo I upload?", a: "Your photo is sent to our AI staging provider only to create the staged image, which is returned to your browser for you to download." },
  { q: "When should I choose designer staging instead?", a: "For MLS hero photos, luxury listings, rooms that need decluttering, or when you want a designer’s eye and revisions. Our team hand-stages each image, typically in 1–2 days." },
];

export default function Page() {
  const [hero, ...gallery] = rooms;
  return (
    <div className="aivs">
      {/* ---------- Hero ---------- */}
      <section className="aivs-hero">
        <div className="aivs-hero-bg" aria-hidden><span /><span /><i /></div>
        <div className="v2-wrap aivs-hero-grid">
          <div className="aivs-hero-copy">
            <p className="aivs-kicker"><span aria-hidden>✦</span> AI Virtual Staging</p>
            <h1>Empty room in.<br /><em>Furnished room out.</em></h1>
            <p className="aivs-lead">Upload a photo of an empty room, pick a room type and a design style, and our AI furnishes it in moments. No booking, no waiting: try it right here.</p>
            <div className="aivs-actions">
              <a className="v2-button" href="#staging">Stage a Room with AI <span aria-hidden>↓</span></a>
              <Link className="v2-button v2-button-secondary" href="/virtual-staging/">Prefer a Designer? <span aria-hidden>↗</span></Link>
            </div>
            <ul className="aivs-points">
              <li>6 room types</li><li>7 design styles</li><li>Instant results</li>
            </ul>
          </div>

          <figure className="aivs-scan" aria-label="Illustration: an empty living room being furnished">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={hero.before} alt="Empty living room" width={650} height={450} fetchPriority="high" />
            <div className="aivs-scan-after" aria-hidden>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={hero.after} alt="" width={650} height={450} />
            </div>
            <span className="aivs-scan-line" aria-hidden />
            <span className="aivs-chip aivs-chip-a" aria-hidden><b>Room</b> Living room</span>
            <span className="aivs-chip aivs-chip-b" aria-hidden><b>Style</b> Modern</span>
            <span className="aivs-chip aivs-chip-c" aria-hidden><i /> Staging with AI…</span>
            <figcaption>Illustration made with a Stagifi staging example</figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="aivs-sec aivs-steps" aria-labelledby="aivs-steps-title">
        <div className="v2-wrap">
          <p className="v2-eyebrow" data-reveal="up">How it works</p>
          <h2 id="aivs-steps-title" data-reveal="up" style={d(60)}>Three steps. No design skills needed.</h2>
          <ol>
            {steps.map((s, i) => (
              <li key={s.n} data-reveal="up" style={d(120 + i * 120)}>
                <span className="aivs-step-icon" aria-hidden>
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={s.icon} /></svg>
                </span>
                <span className="aivs-step-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- The studio ---------- */}
      <div className="aivs-studio" id="studio">
        <StagingStudio />
      </div>

      {/* ---------- Styles ---------- */}
      <section className="aivs-sec aivs-styles" aria-labelledby="aivs-styles-title">
        <div className="v2-wrap">
          <p className="v2-eyebrow" data-reveal="up">Design styles</p>
          <h2 id="aivs-styles-title" data-reveal="up" style={d(60)}>Seven looks, one click apart.</h2>
          <p className="aivs-sub" data-reveal="up" style={d(120)}>Match the furniture to the buyer you want to reach. Stage the same room again in another style to compare.</p>
          <ul className="aivs-style-grid">
            {styles.map((s, i) => (
              <li key={s.name} data-reveal="zoom" style={d(i * 70)} className={`is-${s.name.toLowerCase()}`}>
                <span className="aivs-swatch" aria-hidden><i /><i /><i /></span>
                <strong>{s.name}</strong>
                <span>{s.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Results ---------- */}
      <section className="aivs-sec aivs-results" aria-labelledby="aivs-results-title">
        <div className="v2-wrap">
          <p className="v2-eyebrow" data-reveal="up">Before & after</p>
          <h2 id="aivs-results-title" data-reveal="up" style={d(60)}>See what staging does for a room.</h2>
          <p className="aivs-sub" data-reveal="up" style={d(120)}>Drag each slider. These examples are from Stagifi’s virtual staging portfolio.</p>
          <div className="aivs-ba-grid">
            {gallery.map((r, i) => (
              <figure key={r.name} data-reveal="up" style={d(i * 120)}>
                <BeforeAfter className="aivs-ba" before={r.before} after={r.after} altBefore={`${r.name} before staging`} altAfter={`${r.name} after virtual staging`} />
                <figcaption>{r.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- AI vs designer ---------- */}
      <section className="aivs-sec aivs-compare" aria-labelledby="aivs-compare-title">
        <div className="v2-wrap">
          <p className="v2-eyebrow" data-reveal="up">AI or designer?</p>
          <h2 id="aivs-compare-title" data-reveal="up" style={d(60)}>Pick the staging that fits the listing.</h2>
          <div className="aivs-table-wrap" data-reveal="up" style={d(120)}>
            <table className="aivs-table">
              <thead>
                <tr>
                  <td />
                  <th scope="col"><span className="aivs-tag is-ai">✦ AI Virtual Staging</span></th>
                  <th scope="col"><span className="aivs-tag">Custom Virtual Staging</span></th>
                </tr>
              </thead>
              <tbody>
                {compare.map((c) => (
                  <tr key={c.label}><th scope="row">{c.label}</th><td>{c.ai}</td><td>{c.custom}</td></tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td />
                  <td><a className="v2-button" href="#staging">Try AI Staging <span aria-hidden>↑</span></a></td>
                  <td><Link className="v2-button v2-button-secondary" href={leadLinks.order}>Order Designer Staging <span aria-hidden>↗</span></Link></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="aivs-sec aivs-faq" aria-labelledby="aivs-faq-title">
        <div className="v2-wrap aivs-faq-grid">
          <div data-reveal="left">
            <p className="v2-eyebrow">Questions</p>
            <h2 id="aivs-faq-title">AI virtual staging, answered.</h2>
            <p className="aivs-sub">Something else? <Link href={leadLinks.quote("AI Virtual Staging")}>Ask our team ↗</Link></p>
          </div>
          <div className="aivs-faq-list" data-reveal="right" style={d(120)}>
            {faq.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}<span aria-hidden /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <LeadBand
        title={<>Ready for staging that sells?</>}
        text="Try AI staging for a quick preview, or let our designers stage your listing photos, typically in 1–2 days."
        primary={{ label: "Place an Order", href: leadLinks.order }}
        secondary={{ label: "Talk to Us", href: leadLinks.quote("AI Virtual Staging") }}
      />
    </div>
  );
}
