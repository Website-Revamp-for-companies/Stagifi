import type { Metadata } from "next";
import Link from "next/link";
import { WorkNav } from "@/components/Experience";
import LeadBand from "@/components/LeadBand";
import GrowthCharts from "@/components/GrowthCharts";
import { spaceMatch as s } from "@/lib/client-stories";
import { cases, rooms } from "@/lib/experience";
import { leadLinks, servicePrices } from "@/lib/site";

export const metadata: Metadata = {
  title: "Client Story: SpaceMatch Inc., Chicago | Stagifi",
  description: "How SpaceMatch Inc. grew from 37 to 168 closed sale sides a year and $231M+ in sales volume since 2021 with Stagifi virtual staging and 3D visualization.",
};

const fairfield = cases.find((c) => c.href === "/work/fairfield-avenue-chicago/");

export default function Page() {
  return (
    <div className="cs-page">
      <section className="cs-hero">
        <div className="v2-wrap cs-hero-grid">
          <div>
            <p className="v2-eyebrow">Client story · {s.company}, {s.city}</p>
            <h1>“Stagifi is the reason <em>SpaceMatch grew.</em>”</h1>
            <p className="cs-lead">How a Chicago real estate team turned better-looking listings into faster sales, bigger clients and a place on the AREAA A-List, told by its founder.</p>
            <div className="cs-actions">
              <Link className="v2-button" href={leadLinks.order}>Stage Your Listing <span aria-hidden>↗</span></Link>
              <a className="v2-button v2-button-secondary" href="#story">Read the Story</a>
            </div>
          </div>
          <figure className="cs-portrait">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.photo} alt={`${s.person}, founder of ${s.company}`} width={365} height={547} />
            <figcaption><strong>{s.person}</strong><span>{s.role}</span></figcaption>
          </figure>
        </div>
      </section>

      <WorkNav />

      <section className="cs-stats" aria-label={`${s.company} results`}>
        <div className="v2-wrap">
          <ul>{s.stats.map((x) => <li key={x.label}><strong>{x.value}</strong><span>{x.label}</span></li>)}</ul>
          <p className="cs-source">{s.source}</p>
        </div>
      </section>

      <GrowthCharts />

      <section className="cs-story" id="story">
        <div className="v2-wrap cs-story-grid">
          <div>
            <blockquote className="cs-quote">{s.quote.map((p) => <p key={p}>{p}</p>)}</blockquote>
            <div className="cs-who">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.headshot} alt="" width={64} height={64} />
              <div><strong>{s.person}</strong><span>{s.role}</span></div>
            </div>
          </div>
          <aside className="cs-glance">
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

      <section className="cs-services">
        <div className="v2-wrap">
          <p className="v2-eyebrow">What SpaceMatch used</p>
          <h2>The same services, open to every agent.</h2>
          <div className="cs-service-grid">
            <article>
              <h3>3D Architectural Visualization</h3>
              <p>Photoreal exterior and interior renders and floor plans for projects that do not exist yet.</p>
              <p className="cs-res">Result: projects sold before construction started.</p>
              <Link href="/3d-architectural-visualization/">Explore 3D visualization ↗</Link>
            </article>
            <article>
              <h3>Virtual Staging</h3>
              <p>Empty and dated rooms furnished digitally, typically delivered in 1–2 days, {servicePrices["/virtual-staging/"].label}.</p>
              <p className="cs-res">Result: vacant listings turned into contracts in days.</p>
              <Link href="/virtual-staging/">Explore virtual staging ↗</Link>
            </article>
          </div>
          <div className="cs-ba">
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={rooms[0].before} alt="Living room before virtual staging" loading="lazy" />
              <figcaption>Before</figcaption>
            </figure>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={rooms[0].after} alt="The same living room after virtual staging by Stagifi" loading="lazy" />
              <figcaption className="is-after">After · Stagifi</figcaption>
            </figure>
          </div>
          {fairfield && (
            <Link className="cs-case-link" href={fairfield.href}>
              <span>One of Michael’s listings</span>
              <strong>{fairfield.name}: under contract 1 week after virtual staging ↗</strong>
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
