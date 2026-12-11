"use client";

import { useState } from "react";
import { spaceMatchPartialYear as partial, spaceMatchYears as years } from "@/lib/client-stories";

type Point = { x: number; y: number | null };

const W = 560;
const H = 260;
const PAD = { t: 26, r: 18, b: 40, l: 48 };
const innerW = W - PAD.l - PAD.r;
const innerH = H - PAD.t - PAD.b;

const fmtMoney = (v: number) => `$${(v / 1e6).toFixed(1)}M`;
const fmtInt = (v: number) => v.toLocaleString("en-US");

/** Rounded "nice" axis ceiling and 4 tick values. */
function ticks(max: number) {
  const raw = max / 4;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? raw;
  return [0, 1, 2, 3, 4].map((i) => i * step);
}

function yoy(cur: number, prev: number | null | undefined) {
  if (prev == null || prev === 0) return null;
  const p = Math.round(((cur - prev) / prev) * 100);
  return `${p >= 0 ? "+" : ""}${p}% vs previous year`;
}

function Tip({ x, y, children }: { x: number; y: number; children: React.ReactNode }) {
  return (
    <div className="gc-tip" style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }} role="status">
      {children}
    </div>
  );
}

/** Column chart, one series. Labels the first, the peak and the last bar; every bar has a hover tooltip. */
function Bars({ data, fmt, unit, id }: { data: Point[]; fmt: (v: number) => string; unit: string; id: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const vals = data.map((d) => d.y ?? 0);
  const t = ticks(Math.max(...vals));
  const max = t[t.length - 1];
  const band = innerW / data.length;
  const bw = Math.min(46, band * 0.58);
  const sy = (v: number) => PAD.t + innerH - (v / max) * innerH;
  const peak = vals.indexOf(Math.max(...vals));
  const labelled = new Set([0, peak, data.length - 1]);

  return (
    <div className="gc-plot">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`${id}-title`} onMouseLeave={() => setHover(null)}>
        <defs>
          <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="gc-s1" /><stop offset=".45" className="gc-s2" /><stop offset="1" className="gc-s3" />
          </linearGradient>
          <pattern id={`${id}-hatch`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="6" height="6" className="gc-hatch-bg" />
            <line x1="0" y1="0" x2="0" y2="6" className="gc-hatch-line" strokeWidth="2.5" />
          </pattern>
        </defs>
        {t.map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={sy(v)} y2={sy(v)} className={v === 0 ? "gc-base" : "gc-grid"} />
            <text x={PAD.l - 8} y={sy(v) + 4} textAnchor="end" className="gc-axis">{fmt(v).replace(".0M", "M")}</text>
          </g>
        ))}
        {data.map((d, i) => {
          const v = d.y ?? 0;
          const x = PAD.l + band * i + (band - bw) / 2;
          const top = sy(v);
          const h = PAD.t + innerH - top;
          const r = Math.min(4, h);
          const isPartial = d.x === partial.year;
          return (
            <g key={d.x}>
              <path
                d={`M${x},${top + h} V${top + r} Q${x},${top} ${x + r},${top} H${x + bw - r} Q${x + bw},${top} ${x + bw},${top + r} V${top + h} Z`}
                className={`gc-bar ${hover === i ? "is-hover" : ""} ${i === peak ? "is-peak" : ""}`}
                fill={`url(#${id}-gold)`}
                style={{ "--i": i, ...(isPartial ? { fill: `url(#${id}-hatch)`, stroke: "var(--gc-mark)", strokeWidth: 1.5 } : {}) } as React.CSSProperties}
              />
              {labelled.has(i) && <text x={x + bw / 2} y={top - 8} textAnchor="middle" className="gc-value">{fmt(v)}</text>}
              <text x={x + bw / 2} y={H - PAD.b + 18} textAnchor="middle" className="gc-axis">{d.x}{isPartial ? "*" : ""}</text>
              <rect
                x={PAD.l + band * i} y={PAD.t} width={band} height={innerH} fill="transparent"
                tabIndex={0} aria-label={`${d.x}: ${fmt(v)} ${unit}`}
                onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}
              />
            </g>
          );
        })}
      </svg>
      {hover != null && (() => {
        const d = data[hover];
        const v = d.y ?? 0;
        const change = d.x === partial.year ? `Partial year (${partial.note})` : yoy(v, data[hover - 1]?.y);
        return (
          <Tip x={PAD.l + band * hover + band / 2} y={sy(v)}>
            <strong>{d.x}</strong>
            <span>{fmt(v)} {unit}</span>
            {change && <em>{change}</em>}
          </Tip>
        );
      })()}
    </div>
  );
}

/** Line chart, one series, 2px line with 8px markers; crosshair + tooltip on hover. */
function Line({ data, unit, id, area = false }: { data: Point[]; unit: string; id: string; area?: boolean }) {
  const [hover, setHover] = useState<number | null>(null);
  const pts = data.filter((d) => d.y != null) as { x: number; y: number }[];
  const t = ticks(Math.max(...pts.map((p) => p.y)));
  const max = t[t.length - 1];
  const step = innerW / (pts.length - 1);
  const sx = (i: number) => PAD.l + step * i;
  const sy = (v: number) => PAD.t + innerH - (v / max) * innerH;
  const path = pts.map((p, i) => `${i ? "L" : "M"}${sx(i)},${sy(p.y)}`).join(" ");
  const last = pts.length - 1;

  return (
    <div className="gc-plot">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`${id}-title`} onMouseLeave={() => setHover(null)}>
        <defs>
          <linearGradient id={`${id}-stroke`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" className="gc-s3" /><stop offset=".6" className="gc-s2" /><stop offset="1" className="gc-s1" />
          </linearGradient>
          <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="gc-s-fade" /><stop offset="1" className="gc-s-none" />
          </linearGradient>
        </defs>
        {t.map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={sy(v)} y2={sy(v)} className={v === 0 ? "gc-base" : "gc-grid"} />
            <text x={PAD.l - 8} y={sy(v) + 4} textAnchor="end" className="gc-axis">{fmtInt(v)}</text>
          </g>
        ))}
        {area && <path d={`${path} L${sx(last)},${sy(0)} L${sx(0)},${sy(0)} Z`} className="gc-area" fill={`url(#${id}-fill)`} />}
        <path d={path} className="gc-line" stroke={`url(#${id}-stroke)`} pathLength={1} />
        {hover != null && <line x1={sx(hover)} x2={sx(hover)} y1={PAD.t} y2={PAD.t + innerH} className="gc-cross" />}
        {pts.map((p, i) => (
          <g key={p.x}>
            <circle cx={sx(i)} cy={sy(p.y)} r={hover === i ? 6 : 4.5} className="gc-dot" />
            {(i === 0 || i === last) && <text x={sx(i)} y={sy(p.y) - 12} textAnchor={i === 0 ? "start" : "end"} className="gc-value">{fmtInt(p.y)}</text>}
            <text x={sx(i)} y={H - PAD.b + 18} textAnchor="middle" className="gc-axis">{p.x}{p.x === partial.year && !area ? "*" : ""}</text>
            <rect
              x={sx(i) - step / 2} y={PAD.t} width={step} height={innerH} fill="transparent"
              tabIndex={0} aria-label={`${p.x}: ${fmtInt(p.y)} ${unit}`}
              onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}
            />
          </g>
        ))}
      </svg>
      {hover != null && (
        <Tip x={sx(hover)} y={sy(pts[hover].y)}>
          <strong>{pts[hover].x}</strong>
          <span>{fmtInt(pts[hover].y)} {unit}</span>
          {yoy(pts[hover].y, pts[hover - 1]?.y) && <em>{yoy(pts[hover].y, pts[hover - 1]?.y)}</em>}
        </Tip>
      )}
    </div>
  );
}

function Card({ id, title, sub, children }: { id: string; title: string; sub: string; children: React.ReactNode }) {
  return (
    <figure className="gc-card" data-reveal="up">
      <figcaption>
        <h3 id={`${id}-title`}>{title}</h3>
        <p>{sub}</p>
      </figcaption>
      {children}
    </figure>
  );
}

/** SpaceMatch growth: sale sides, volume, team size, reviews, milestones and a table view. */
export default function GrowthCharts() {
  const [table, setTable] = useState(false);
  const team = years.filter((y) => y.sides != null);
  const sides: Point[] = team.map((y) => ({ x: y.year, y: y.sides }));
  const volume: Point[] = team.map((y) => ({ x: y.year, y: y.volume }));
  const agents: Point[] = years.filter((y) => y.agents != null).map((y) => ({ x: y.year, y: y.agents }));
  const reviews: Point[] = years.filter((y) => y.year >= 2019).map((y) => ({ x: y.year, y: y.reviews }));
  const first = team[0];
  const record = team.reduce((a, b) => ((b.sides ?? 0) > (a.sides ?? 0) ? b : a));
  const multiple = ((record.sides ?? 0) / (first.sides ?? 1)).toFixed(1);

  return (
    <section className="gc" aria-labelledby="growth-title">
      <div className="v2-wrap">
        <p className="v2-eyebrow">Growth, year by year</p>
        <h2 id="growth-title"><em>{multiple}×</em> more closed sale sides in three years.</h2>
        <p className="gc-intro">
          From {first.sides} sale sides in {first.year} to a record {record.sides} in {record.year}. Hover or tab through a chart for each year’s figure.
        </p>
        <div className="gc-toolbar">
          <button type="button" className={!table ? "is-on" : ""} aria-pressed={!table} onClick={() => setTable(false)}>Charts</button>
          <button type="button" className={table ? "is-on" : ""} aria-pressed={table} onClick={() => setTable(true)}>Table</button>
        </div>

        {table ? (
          <div className="gc-table-wrap">
            <table className="gc-table">
              <thead><tr><th scope="col">Year</th><th scope="col">Closed sale sides</th><th scope="col">Sales volume</th><th scope="col">Agents (Dec 31)</th><th scope="col">Five-star reviews (total)</th></tr></thead>
              <tbody>
                {years.filter((y) => y.year >= 2019).map((y) => (
                  <tr key={y.year}>
                    <th scope="row">{y.year}{y.year === partial.year ? "*" : ""}</th>
                    <td>{y.sides == null ? "—" : fmtInt(y.sides)}</td>
                    <td>{y.volume == null ? "—" : `$${fmtInt(y.volume)}`}</td>
                    <td>{y.agents == null ? "—" : y.agents}</td>
                    <td>{fmtInt(y.reviews)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="gc-grid-cards">
            <Card id="gc-sides" title="Closed sale sides per year" sub={`Record ${record.year}: ${record.sides} sides, the figure behind the AREAA A-List ranking.`}>
              <Bars id="gc-sides" data={sides} fmt={fmtInt} unit="closed sale sides" />
            </Card>
            <Card id="gc-volume" title="Sales volume per year" sub="Sum of sale prices on closed sides.">
              <Bars id="gc-volume" data={volume} fmt={fmtMoney} unit="in sales volume" />
            </Card>
            <Card id="gc-agents" title="Agents on the team" sub="Roster at December 31, team lead included.">
              <Line id="gc-agents" data={agents} unit="agents" />
            </Card>
            <Card id="gc-reviews" title="Five-star reviews on Zillow" sub="Running total by review date.">
              <Line id="gc-reviews" data={reviews} unit="five-star reviews" area />
            </Card>
          </div>
        )}
        <p className="gc-note">* {partial.year} covers {partial.note} only, before the move to Real Broker; shown striped. A dash means no verified record. Sources are listed above.</p>

        <h3 className="gc-tl-title">Milestones</h3>
        <ol className="gc-timeline">
          {years.filter((y) => y.milestones.length).map((y) => (
            <li key={y.year}><span>{y.year}</span><div>{y.milestones.map((m) => <p key={m}>{m}</p>)}</div></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
