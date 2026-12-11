import type { Metadata } from "next";
import type React from "react";
import Link from "next/link";
import LeadBand from "@/components/LeadBand";
import GrowthCharts from "@/components/GrowthCharts";
import HeroVideo from "@/components/HeroVideo";
import CountUp from "@/components/CountUp";
import Img from "@/components/Img";
import SpaceMatchCompare from "@/components/SpaceMatchCompare";
import { HERO_AERIAL } from "@/lib/media";
import { spaceMatch as s } from "@/lib/client-stories";
import { cases, pictures } from "@/lib/experience";
import "./spacematch.css";
import { leadLinks, servicePrices } from "@/lib/site";

export const metadata: Metadata = {
  title: "Client Story: SpaceMatch Inc., Chicago | Stagifi",
  description: "How SpaceMatch Inc. grew from 37 to 168 closed sale sides a year and $231M+ in sales volume since 2021 with Stagifi virtual staging and 3D visualization.",
};

/** SpaceMatch only: the team grew from Michael alone to 23 agents. */
const teamGrowth = { value: "1 → 23", label: "SpaceMatch team growth, agents" };

const fairfield = cases.find((c) => c.href === "/work/fairfield-avenue-chicago/");

/** 3D architectural visualization work: renders shown to buyers before construction. */
const renders = [
  { src: pictures.architecture, alt: "Photoreal 3D render of a three-storey brick corner building on a Chicago street", label: "Exterior render", note: "Corner new build", size: "lg" },
  { src: pictures.architecture2, alt: "3D render of a new limestone-and-brick Chicago greystone between existing homes", label: "Exterior render", note: "Infill greystone" },
  { src: pictures.render, alt: "3D interior render of a double-height living room with staircase and dining area", label: "Interior render", note: "Double-height living" },
  { src: pictures.floor, alt: "3D cutaway floor plan of a long Chicago unit, furnished room by room", label: "3D floor plan", note: "Full-unit layout" },
] as const;

export default function Page() {
  return (
    <div className="cs-page">
      <section className="cs-hero csx-hero">
        <HeroVideo {...HERO_AERIAL} />
        <div className="csx-hero-glow" aria-hidden />
        <div className="v2-wrap cs-hero-grid">
          <div className="csx-hero-copy">
            <p className="v2-eyebrow">Client story · {s.company}, {s.city}</p>
            <h1>“Stagifi is the reason <em>SpaceMatch grew.</em>”</h1>
            <p className="cs-lead">How a Chicago real estate team turned better-looking listings into faster sales, bigger clients and a place on the AREAA A-List, told by its founder.</p>
            <div className="cs-actions">
              <Link className="v2-button" href={leadLinks.order}>Stage Your Listing <span aria-hidden>↗</span></Link>
              <a className="v2-button v2-button-secondary" href="#story">Read the Story</a>
            </div>
          </div>
          <div className="csx-portrait-wrap">
            <span className="csx-ring" aria-hidden />
            <figure className="cs-portrait">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.photo} alt={`${s.person}, founder of ${s.company}`} width={365} height={547} fetchPriority="high" />
              <figcaption><strong>{s.person}</strong><span>{s.role}</span></figcaption>
            </figure>
            <p className="csx-badge csx-badge-a"><b>No. 9</b><span>AREAA A-List team<br />by transaction sides</span></p>
            <p className="csx-badge csx-badge-b"><b aria-hidden>★★★★★</b><span>128 five-star<br />Zillow reviews</span></p>
          </div>
        </div>
      </section>

      <section className="cs-stats csx-stats" aria-label={`${s.company} results`}>
        <div className="v2-wrap">
          <ul>{[teamGrowth, ...s.stats].map((x, n) => (
            <li key={x.label} data-reveal="up" style={{ "--d": `${n * 110}ms` } as React.CSSProperties}>
              <strong><CountUp value={x.value} /></strong><span>{x.label}</span>
            </li>
          ))}</ul>
        </div>
      </section>

      <GrowthCharts />

      <section className="cs-story" id="story">
        <div className="v2-wrap cs-story-grid">
          <div data-reveal="left">
            <blockquote className="cs-quote">{s.quote.map((p) => <p key={p}>{p}</p>)}</blockquote>
            <div className="cs-who">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.headshot} alt="" width={64} height={64} />
              <div><strong>{s.person}</strong><span>{s.role}</span></div>
            </div>
          </div>
          <aside className="cs-glance" data-reveal="right" style={{ "--d": "140ms" } as React.CSSProperties}>
            <h2>At a glance</h2>
            <dl>
              <div><dt>Client</dt><dd><a href={s.companyUrl} target="_blank" rel="noopener">{s.company}</a>, {s.city}</dd></div>
              <div><dt>Business</dt><dd>{s.business}</dd></div>
              <div><dt>Team</dt><dd>Grew from 8 to 22 agents (2021–2024)</dd></div>
              <div><dt>Track record</dt><dd>606 closed sale sides · $231M+ sales volume since 2021 · 128 five-star reviews</dd></div>
              <div><dt>Recognition</dt><dd>AREAA A-List: No. 9 team by transaction sides</dd></div>
              <div><dt>Stagifi services</dt><dd>3D Architectural Visualization, Virtual Staging</dd></div>
            </dl>
            <p className="cs-disclosure">{s.disclosure}</p>
          </aside>
        </div>
      </section>

      <section className="csx-3d" aria-labelledby="csx-3d-title">
        <div className="v2-wrap">
          <div className="csx-3d-head" data-reveal="up">
            <p className="v2-eyebrow">3D Architectural Visualization</p>
            <h2 id="csx-3d-title">Sold before the foundation was poured.</h2>
            <p>Buyers can’t tour a building that isn’t there yet. Photoreal exteriors, interiors and floor plans let them see it anyway: in Michael’s words, 3D visualization let SpaceMatch “sell projects before the foundation was poured.”</p>
          </div>
          <div className="csx-mosaic">
            {renders.map((r, n) => (
              <figure key={r.src} className={"size" in r ? "is-lg" : undefined} data-reveal="zoom" style={{ "--d": `${n * 120}ms` } as React.CSSProperties}>
                <Img src={r.src} alt={r.alt} sizes={"size" in r ? "(max-width: 900px) 94vw, 60vw" : "(max-width: 900px) 94vw, 30vw"} />
                <figcaption><span>{r.label}</span><strong>{r.note}</strong></figcaption>
              </figure>
            ))}
          </div>
          <p className="csx-3d-note">Examples from Stagifi’s 3D visualization portfolio.</p>
        </div>
      </section>

      <section className="cs-services">
        <div className="v2-wrap">
          <p className="v2-eyebrow">What SpaceMatch used</p>
          <h2>The same services, open to every agent.</h2>
          <div className="cs-service-grid">
            <article data-reveal="up">
              <div className="csx-card-media"><Img src={pictures.architecture} alt="" sizes="(max-width: 640px) 94vw, 46vw" /><span>01</span></div>
              <h3>3D Architectural Visualization</h3>
              <p>Photoreal exterior and interior renders and floor plans for projects that do not exist yet.</p>
              <p className="cs-res">Result: projects sold before construction started.</p>
              <Link href="/3d-architectural-visualization/">Explore 3D visualization ↗</Link>
            </article>
            <article data-reveal="up" style={{ "--d": "120ms" } as React.CSSProperties}>
              <div className="csx-card-media"><Img src={pictures.render} alt="" sizes="(max-width: 640px) 94vw, 46vw" /><span>02</span></div>
              <h3>Virtual Staging</h3>
              <p>Empty and dated rooms furnished digitally, typically delivered in 1–2 days, {servicePrices["/virtual-staging/"].label}.</p>
              <p className="cs-res">Result: vacant listings turned into contracts in days.</p>
              <Link href="/virtual-staging/">Explore virtual staging ↗</Link>
            </article>
          </div>
          <div className="csx-compare-head" data-reveal="up">
            <h3>See the difference staging makes.</h3>
            <p>Drag the handle, or tab to it and use the arrow keys.</p>
          </div>
          <div data-reveal="zoom"><SpaceMatchCompare /></div>
          {fairfield && (
            <Link className="cs-case-link csx-case" href={fairfield.href} data-reveal="up">
              <span className="csx-case-img"><Img src={fairfield.image} alt="" sizes="(max-width: 640px) 94vw, 280px" /></span>
              <span className="csx-case-body">
                <span className="csx-case-label">One of Michael’s listings</span>
                <strong>{fairfield.name}: under contract 1 week after virtual staging ↗</strong>
                <em>{fairfield.address}</em>
              </span>
              {fairfield.result && <span className="csx-case-result"><b>{fairfield.result.value}</b>{fairfield.result.label}</span>}
            </Link>
          )}
        </div>
      </section>

      <LeadBand
        title={<>Give your listings the SpaceMatch advantage.</>}
        text="Send us your listing photos and get staged images back, typically in 1–2 days."
        primary={{ label: "Place an Order", href: leadLinks.order }}
        secondary={{ label: "Talk to Us", href: leadLinks.quote("Virtual Staging") }}
      />
    </div>
  );
}
