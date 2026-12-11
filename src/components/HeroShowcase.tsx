"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import "./hero-showcase.css";

/*
 * Home hero showcase: a glass app window that plays short scenes explaining what Agent Hub and
 * ListingIQ do. Scenes are built in code around real home photos and generated headshots; they are
 * illustrations, not product screenshots, and follow the light/dark theme.
 *
 * Playback: the active step's progress bar is a CSS animation; when it ends the next scene plays
 * (after Agent Hub's last scene, ListingIQ starts, and so on). Hover or focus pauses it. Each scene
 * remounts when shown, so its own animations replay. With reduced motion nothing animates, every
 * scene shows its finished state, and there is no autoplay.
 */

const P = "/hero/showcase/";
const img = {
  bungalow: `${P}home-bungalow.webp`, brick: `${P}home-brick.webp`, modern: `${P}home-modern.webp`, rowhomes: `${P}home-rowhomes.webp`,
  living: `${P}home-living.webp`, dining: `${P}home-dining.webp`, bedroom: `${P}home-bedroom.webp`,
};
const people = {
  maria: { name: "Maria G.", src: `${P}person-maria.webp` }, james: { name: "James W.", src: `${P}person-james.webp` },
  alex: { name: "Alex J.", src: `${P}person-alex.webp` }, priya: { name: "Priya S.", src: `${P}person-priya.webp` },
  sam: { name: "Sam K.", src: `${P}person-sam.webp` }, dana: { name: "Dana R.", src: `${P}person-dana.webp` },
};
const preload = [...Object.values(img), ...Object.values(people).map((p) => p.src)];

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const w = (pct: number, s: number) => ({ "--w": `${pct}%`, "--d": `${s}s` }) as CSSProperties;

type Scene = { title: string; text: string; render: () => ReactNode };
type Product = { name: string; href: string; scenes: Scene[] };

/* ---------------- shared pieces ---------------- */

const Av = ({ p, size = 2.8 }: { p: { name: string; src: string }; size?: number }) => (
  <img className="hs-av" src={p.src} alt="" style={{ width: `${size}em`, height: `${size}em` }} />
);

function Check({ delay }: { delay: number }) {
  return (
    <svg className="hs-check" viewBox="0 0 20 20" aria-hidden style={d(delay)}>
      <circle cx="10" cy="10" r="9" />
      <path d="M5.5 10.4l3 3 6-6.6" />
    </svg>
  );
}

/* Map marker (teardrop), drawn at its tip. */
const Marker = ({ x, y, hot, t }: { x: number; y: number; hot?: boolean; t: number }) => (
  <g className={`hs-marker ${hot ? "is-hot" : ""}`} transform={`translate(${x} ${y})`}>
    <g style={d(t)} className="hs-marker-in">
      {hot && <circle className="hs-marker-pulse" r="10" cy="0" />}
      <path d="M0 0 C 0 0 -11 -12 -11 -20 A 11 11 0 1 1 11 -20 C 11 -12 0 0 0 0 Z" />
      <circle cy="-20" r="4.2" />
    </g>
  </g>
);

/* ---------------- ListingIQ ---------------- */

const listingIQ: Product = {
  name: "ListingIQ",
  href: "/products/listingiq/",
  scenes: [
    {
      title: "Discover",
      text: "Seller signals surface on the map across your market.",
      render: () => (
        <div className="hs-grid" style={{ gridTemplateColumns: "1.75fr 1fr" }}>
          <div className="hs-card hs-map">
            <svg viewBox="0 0 620 360" preserveAspectRatio="xMidYMid slice" aria-hidden>
              <rect width="620" height="360" className="m-land" />
              <path d="M430 -10 C 470 60, 520 90, 640 100 L 640 -10 Z" className="m-water" />
              <path d="M-10 300 C 90 270, 170 320, 260 296 S 420 250, 520 300 S 600 330, 640 320" className="m-river" />
              <rect x="40" y="36" width="110" height="70" rx="14" className="m-park" />
              <rect x="300" y="190" width="86" height="52" rx="12" className="m-park" />
              {Array.from({ length: 6 }, (_, r) => Array.from({ length: 9 }, (_, c) => (
                <rect key={`${r}-${c}`} x={12 + c * 70} y={10 + r * 62} width="52" height="44" rx="3" className="m-block" />
              )))}
              <g className="m-roads">
                {[64, 126, 188, 250].map((y) => <path key={y} d={`M0 ${y} H620`} />)}
                {[68, 138, 208, 278, 348, 418, 488, 558].map((x) => <path key={x} d={`M${x} 0 V360`} />)}
              </g>
              <path d="M-10 190 C 120 170, 200 120, 300 126 S 470 190, 640 160" className="m-hw-edge" />
              <path d="M-10 190 C 120 170, 200 120, 300 126 S 470 190, 640 160" className="m-hw" />
              <text x="78" y="78" className="m-label m-park-label">Lake Park</text>
              <text x="520" y="40" className="m-label m-water-label">Lake</text>
              <text x="150" y="122" className="m-label">Lakeview Dr</text>
              <text x="425" y="246" className="m-label">Cedar St</text>
              <text x="213" y="226" className="m-label" transform="rotate(-90 213 226)">Maple Ave</text>
              <rect className="hs-scan" x="-160" y="0" width="160" height="360" />
              <Marker x={140} y={168} t={0.4} />
              <Marker x={238} y={110} hot t={0.7} />
              <Marker x={330} y={84} t={0.9} />
              <Marker x={420} y={140} hot t={1.1} />
              <Marker x={510} y={226} t={1.3} />
              <Marker x={98} y={262} t={1.5} />
              <Marker x={282} y={276} hot t={1.7} />
              <Marker x={572} y={120} t={1.9} />
            </svg>
            <div className="hs-msearch hs-in" style={d(0.2)}><span aria-hidden>⌕</span> Lakeview district</div>
            <div className="hs-mzoom" aria-hidden><b>+</b><b>−</b></div>
            <div className="hs-info hs-pop" style={d(2.2)}>
              <img src={img.bungalow} alt="" />
              <div><strong>24 Lakeview Dr</strong><p>Likely to sell · <b>92</b></p></div>
            </div>
          </div>
          <div className="hs-stack">
            {[
              { src: img.bungalow, score: 92, street: "24 Lakeview Dr", tags: ["Owned 14 yrs", "High equity"], t: 1.2 },
              { src: img.brick, score: 87, street: "7 Cedar St", tags: ["Expired listing"], t: 1.7 },
              { src: img.rowhomes, score: 81, street: "18 Maple Ave", tags: ["Absentee owner"], t: 2.2 },
            ].map((l) => (
              <div key={l.street} className="hs-card hs-lead hs-in" style={d(l.t)}>
                <img src={l.src} alt="" />
                <div><strong>{l.street}</strong><p className="hs-tags">{l.tags.map((t) => <em key={t}>{t}</em>)}</p></div>
                <b className="hs-score">{l.score}</b>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: "Engage",
      text: "Your AI persona drafts the first text. You approve it, then test what works.",
      render: () => (
        <div className="hs-grid" style={{ gridTemplateColumns: "1.4fr 1fr" }}>
          <div className="hs-card hs-composer">
            <div className="hs-row">
              <Av p={people.alex} size={2.6} />
              <div><strong>My AI Persona</strong><p className="hs-mut">Writes as Alex J. · Lakeview Realty</p></div>
              <span className="hs-pill">Seller outreach · Variant B</span>
            </div>
            <div className="hs-to"><Av p={people.maria} size={2} /> To <strong>Maria G.</strong> · 24 Lakeview Dr</div>
            <div className="hs-sms">
              <span className="hs-label">AI · SMS</span>
              <p className="hs-bub is-out hs-reveal" style={d(0.7)}>Hi Maria! This is Alex from Lakeview Realty. Are you still interested in selling your home in the area?</p>
            </div>
            <div className="hs-row hs-in" style={d(2.2)}>
              <span className="hs-chipx">Friendly</span><span className="hs-chipx">Short</span><span className="hs-chipx">Opt-out included</span>
              <span className="hs-btn hs-glow" style={d(2.8)}>Approve &amp; send</span>
            </div>
          </div>
          <div className="hs-card hs-ab">
            <span className="hs-k">A/B test · Reply rate</span>
            {[
              { v: "Variant A", pct: 52, val: "9%", t: 1.2 },
              { v: "Variant B", pct: 84, val: "14%", t: 1.6, win: true },
            ].map((r) => (
              <div key={r.v} className="hs-abrow">
                <span>{r.v}{r.win && <b className="hs-badge hs-pop" style={d(2.6)}>Leading</b>}</span>
                <i className="hs-bar"><i className="hs-grow" style={w(r.pct, r.t)} /></i>
                <strong>{r.val}</strong>
              </div>
            ))}
            <div className="hs-ab-foot hs-in" style={d(2.4)}><span>238 leads</span><span>2 variants</span><span>Live</span></div>
          </div>
        </div>
      ),
    },
    {
      title: "Qualify",
      text: "Replies are read, sorted by intent and handed to the right agent.",
      render: () => (
        <div className="hs-grid" style={{ gridTemplateColumns: "1.35fr 1fr" }}>
          <div className="hs-card hs-thread">
            <div className="hs-row hs-thread-head"><Av p={people.maria} /><div><strong>Maria G.</strong><p className="hs-mut">24 Lakeview Dr</p></div><span className="hs-pill is-good">Positive reply</span></div>
            <span className="hs-label hs-in" style={d(0.2)}>AI · SMS</span>
            <p className="hs-bub is-out hs-in" style={d(0.3)}>Hi Maria! This is Alex from Lakeview Realty. Are you still interested in selling your home in the area?</p>
            <p className="hs-bub hs-in" style={d(1.1)}>Actually, yes. We&apos;re thinking about spring.</p>
            <span className="hs-label hs-in" style={d(1.8)}>AI · SMS</span>
            <p className="hs-bub is-out hs-in" style={d(1.9)}>Great! Alex can share a free home value estimate. Would a quick call this week work?</p>
            <p className="hs-bub hs-in" style={d(2.7)}>Sure, Thursday morning.</p>
          </div>
          <div className="hs-stack">
            <div className="hs-card hs-in" style={d(1.4)}>
              <span className="hs-k">AI read</span>
              <p className="hs-tags">
                <em className="is-good hs-pop" style={d(1.8)}>Interested</em>
                <em className="hs-pop" style={d(2.1)}>Sell · spring</em>
                <em className="hs-pop" style={d(2.4)}>Call requested</em>
              </p>
            </div>
            <div className="hs-card hs-handoff hs-in" style={d(3)}>
              <Av p={people.alex} />
              <div><strong>Handed to Alex J.</strong><p className="hs-mut">Call · Thu 10:30 am</p></div>
              <Check delay={3.4} />
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Grow",
      text: "Follow every signal through to a listing appointment.",
      render: () => (
        <div className="hs-grid" style={{ gridTemplateColumns: "1.45fr 1fr" }}>
          <div className="hs-card hs-funnel">
            <span className="hs-k">Pipeline · Lakeview district</span>
            {[
              { l: "Seller signals", v: "5,800", pct: 100, t: 0.4 },
              { l: "Texted", v: "2,600", pct: 62, t: 0.8 },
              { l: "Replies", v: "340", pct: 30, t: 1.2 },
              { l: "Appointments", v: "16", pct: 12, t: 1.6 },
            ].map((r) => (
              <div key={r.l} className="hs-frow">
                <span>{r.l}</span>
                <i className="hs-bar"><i className="hs-grow" style={w(r.pct, r.t)} /></i>
                <strong className="hs-in" style={d(r.t + 0.4)}>{r.v}</strong>
              </div>
            ))}
          </div>
          <div className="hs-card hs-appt hs-in" style={d(1.4)}>
            <img src={img.bungalow} alt="" />
            <div className="hs-appt-body">
              <span className="hs-pill is-good">Appointment booked</span>
              <strong>Listing appointment</strong>
              <p className="hs-mut">24 Lakeview Dr · Thu 10:30 am</p>
              <div className="hs-row"><span className="hs-avs"><Av p={people.maria} size={2.2} /><Av p={people.alex} size={2.2} /></span><span className="hs-mut">Maria G. with Alex J.</span><Check delay={2.4} /></div>
            </div>
          </div>
        </div>
      ),
    },
  ],
};

/* ---------------- Agent Hub ---------------- */

const apps = [
  { n: "CRM", c: "#236cc8", x: 14, y: 20 }, { n: "MLS", c: "#0ea5a4", x: 50, y: 10 }, { n: "Email", c: "#e0637a", x: 86, y: 20 },
  { n: "Calendar", c: "#f5a94e", x: 92, y: 56 }, { n: "E-sign", c: "#8b5cf6", x: 80, y: 88 }, { n: "Showings", c: "#22b5e6", x: 20, y: 88 },
  { n: "Docs", c: "#64748b", x: 8, y: 56 }, { n: "Lead sources", c: "#16a34a", x: 50, y: 94 },
];

const agentHub: Product = {
  name: "Agent Hub",
  href: "/products/agent-hub/",
  scenes: [
    {
      title: "All your apps",
      text: "Your CRMs and everyday apps in one place, behind one login.",
      render: () => (
        <div className="hs-hubwrap">
          <svg className="hs-hublines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            {apps.map((a, i) => <line key={a.n} x1="50" y1="52" x2={a.x} y2={a.y} className="hs-draw-l" style={d(0.3 + i * 0.12)} />)}
          </svg>
          {apps.map((a, i) => (
            <div key={a.n} className="hs-app hs-pop" style={{ left: `${a.x}%`, top: `${a.y}%`, ...d(0.5 + i * 0.12) }}>
              <i style={{ background: a.c }}>{a.n[0]}</i><span>{a.n}</span><Check delay={1.6 + i * 0.1} />
            </div>
          ))}
          <div className="hs-card hs-hub hs-in" style={d(0.1)}>
            <span className="hs-k">Agent Hub</span>
            <strong>One workspace</strong>
            <p className="hs-mut">8 apps connected · synced</p>
            <span className="hs-avs"><Av p={people.alex} size={2.2} /><Av p={people.priya} size={2.2} /><Av p={people.sam} size={2.2} /><Av p={people.dana} size={2.2} /></span>
          </div>
        </div>
      ),
    },
    {
      title: "Call & text",
      text: "Call and message clients from the same platform, with every touch logged.",
      render: () => (
        <div className="hs-grid" style={{ gridTemplateColumns: "1fr 1.25fr" }}>
          <div className="hs-card hs-call">
            <span className="hs-pill is-good hs-live">On call · 02:14</span>
            <Av p={people.james} size={7} />
            <strong>James W.</strong>
            <p className="hs-mut">Seller · 418 Oak Park Ave</p>
            <div className="hs-wave" aria-hidden>{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ animationDelay: `${(i % 7) * -0.13}s` }} />)}</div>
            <div className="hs-callbtns" aria-hidden><b>Mute</b><b>Keypad</b><b>Notes</b><b className="is-end">End</b></div>
          </div>
          <div className="hs-card hs-inbox">
            <div className="hs-row"><span className="hs-k">Unified inbox</span><span className="hs-seg3"><b>Call</b><b className="on">SMS</b><b>Email</b></span></div>
            <p className="hs-bub hs-in" style={d(0.3)}>Can we talk about pricing today?</p>
            <div className="hs-log hs-in" style={d(1)}><span aria-hidden>☎</span> Call · 4 min · notes saved to CRM</div>
            <p className="hs-bub is-out hs-in" style={d(1.7)}>Great talking, James! Sending your CMA now.</p>
            <div className="hs-card hs-summary hs-in" style={d(2.5)}>
              <span className="hs-k">AI call summary</span>
              <p>Wants to list in April · expects around $640K · needs a stager</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "CMA generation",
      text: "Pull comparable sales and generate a client-ready CMA in one step.",
      render: () => (
        <div className="hs-grid" style={{ gridTemplateColumns: "1fr 1.35fr" }}>
          <div className="hs-card hs-prop hs-in">
            <img src={img.brick} alt="" />
            <div className="hs-prop-body"><span className="hs-pill">Subject property</span><strong>418 Oak Park Ave</strong><p className="hs-mut">4 bd · 3 ba · 2,400 sq ft</p></div>
          </div>
          <div className="hs-card hs-cma">
            <div className="hs-row"><span className="hs-k">Comparable sales</span><span className="hs-mut">within 0.5 mi</span></div>
            {[
              { src: img.bungalow, a: "24 Lakeview Dr", m: "Sold 21 days ago", p: "$612K", t: 0.5 },
              { src: img.rowhomes, a: "18 Maple Ave", m: "Sold 34 days ago", p: "$641K", t: 0.8 },
              { src: img.modern, a: "9 Birch Ct", m: "Sold 48 days ago", p: "$668K", t: 1.1 },
            ].map((c) => (
              <div key={c.a} className="hs-comp hs-in" style={d(c.t)}><img src={c.src} alt="" /><div><strong>{c.a}</strong><p className="hs-mut">{c.m}</p></div><b>{c.p}</b></div>
            ))}
            <div className="hs-gen">
              <p><span className="hs-mut">Generating CMA</span><b className="hs-pop" style={d(3)}>Ready · PDF</b></p>
              <i className="hs-bar"><i className="hs-grow hs-grow-slow" style={w(100, 1.4)} /></i>
              <p className="hs-in" style={d(3.1)}><span className="hs-mut">Suggested price</span><strong>$628K – $652K</strong></p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Reel editing",
      text: "Turn listing photos into a ready-to-post reel with captions and music.",
      render: () => (
        <div className="hs-grid" style={{ gridTemplateColumns: "auto 1fr" }}>
          <div className="hs-phone">
            <div className="hs-reel">
              {[img.modern, img.living, img.dining, img.bedroom].map((s, i) => <img key={s} src={s} alt="" style={d(i * 1.5)} />)}
            </div>
            <div className="hs-reel-text">
              <b className="hs-in" style={d(0.3)}>JUST LISTED</b>
              <strong className="hs-in" style={d(0.6)}>9 Birch Ct</strong>
              <span className="hs-in" style={d(0.9)}>4 bd · 3 ba · $668,000</span>
            </div>
            <div className="hs-reel-me"><Av p={people.priya} size={1.9} /><span>Priya S.</span></div>
          </div>
          <div className="hs-card hs-editor">
            <div className="hs-row"><span className="hs-k">Reel editor</span><span className="hs-mut">0:15 · 9:16</span></div>
            <div className="hs-track">
              {[img.modern, img.living, img.dining, img.bedroom].map((s) => <img key={s} src={s} alt="" />)}
              <i className="hs-playhead" />
            </div>
            <div className="hs-track hs-track-text"><span style={{ flexBasis: "30%" }}>Just listed</span><span style={{ flexBasis: "40%" }}>4 bd · 3 ba</span><span style={{ flexBasis: "30%" }}>$668,000</span></div>
            <div className="hs-audio" aria-hidden>{Array.from({ length: 48 }, (_, i) => <i key={i} style={{ height: `${25 + ((i * 37) % 70)}%` }} />)}</div>
            <div className="hs-row hs-in" style={d(1.2)}>
              <span className="hs-chipx">Auto captions</span><span className="hs-chipx">Music · Warm acoustic</span><span className="hs-chipx">Brand kit</span>
              <span className="hs-btn hs-glow" style={d(2.4)}>Export reel</span>
            </div>
          </div>
        </div>
      ),
    },
  ],
};

/** Agent Hub leads: it is the first tab and the first story to play. */
const products = [agentHub, listingIQ];

export default function HeroShowcase() {
  const [at, setAt] = useState({ p: 0, s: 0 });
  const product = products[at.p];
  const scene = product.scenes[at.s];
  const next = () => setAt(({ p, s }) => (s + 1 < products[p].scenes.length ? { p, s: s + 1 } : { p: (p + 1) % products.length, s: 0 }));

  // Warm the cache so later scenes do not pop in while their photos load.
  // Warm the later scenes' images once the page has loaded, so they never compete with the first paint.
  useEffect(() => {
    const warm = () => preload.forEach((src) => { const i = new Image(); i.decoding = "async"; i.src = src; });
    if (document.readyState === "complete") { const t = window.setTimeout(warm, 500); return () => window.clearTimeout(t); }
    window.addEventListener("load", warm, { once: true });
    return () => window.removeEventListener("load", warm);
  }, []);

  return (
    <div className="hs">
      <div className="hs-window">
        <div className="hs-bar-top">
          <span className="hs-dots" aria-hidden><i /><i /><i /></span>
          <div className="hs-switch" role="group" aria-label="Product">
            {products.map((p, i) => (
              <button key={p.name} type="button" aria-pressed={at.p === i} onClick={() => setAt({ p: i, s: 0 })}>{p.name}</button>
            ))}
          </div>
          <Link href={product.href} className="hs-open">Explore {product.name} <span aria-hidden>↗</span></Link>
        </div>

        <div className="hs-screen">
          <div className="hs-steps" role="tablist" aria-label={`${product.name} story`}>
            {product.scenes.map((s, i) => (
              <button key={s.title} type="button" role="tab" aria-selected={at.s === i} className={i < at.s ? "is-done" : ""} onClick={() => setAt({ p: at.p, s: i })}>
                <span>{String(i + 1).padStart(2, "0")} {s.title}</span>
                <i>{at.s === i && <b className="hs-progress" onAnimationEnd={next} />}</i>
              </button>
            ))}
          </div>
          <div key={`${at.p}-${at.s}`} className="hs-scene" role="tabpanel" aria-label={`${product.name}: ${scene.title}`}>
            {scene.render()}
          </div>
          <div key={`cap-${at.p}-${at.s}`} className="hs-cap" aria-live="polite">
            <b>{String(at.s + 1).padStart(2, "0")}</b>
            <div><strong>{product.name} · {scene.title}</strong><p>{scene.text}</p></div>
          </div>
          <p className="hs-note">Illustrative concept · not a product screenshot</p>
        </div>
      </div>
    </div>
  );
}
