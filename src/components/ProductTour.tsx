"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export type TourStep = { id: string; label: string; title: string; text: string; points: string[]; src: string; alt: string };

/** Step-by-step product walkthrough: tab list (arrow keys move between steps), large screen, prev / next. */
export default function ProductTour({ steps, product }: { steps: TourStep[]; product: string }) {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (n: number, focus = false) => {
    const next = (n + steps.length) % steps.length;
    setI(next);
    if (focus) tabs.current[next]?.focus();
  };
  const s = steps[i];

  return (
    <div className="pt">
      <div className="pt-tabs" role="tablist" aria-label={`${product} tour`}>
        {steps.map((st, k) => (
          <button
            key={st.id}
            ref={(el) => { tabs.current[k] = el; }}
            role="tab"
            id={`pt-tab-${st.id}`}
            aria-selected={k === i}
            aria-controls={`pt-panel-${st.id}`}
            tabIndex={k === i ? 0 : -1}
            className={k === i ? "is-on" : ""}
            onClick={() => go(k)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); go(k + 1, true); }
              if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); go(k - 1, true); }
            }}
          >
            <span>{String(k + 1).padStart(2, "0")}</span>{st.label}
          </button>
        ))}
      </div>

      <div className="pt-panel" role="tabpanel" id={`pt-panel-${s.id}`} aria-labelledby={`pt-tab-${s.id}`}>
        <figure className="pt-screen">
          <div className="pt-chrome" aria-hidden><i /><i /><i /><span>{product} · sample workspace</span></div>
          <Image key={s.src} src={s.src} alt={s.alt} width={1760} height={900} sizes="(max-width: 1000px) 94vw, 62vw" />
        </figure>
        <div className="pt-copy">
          <p className="pt-step">Step {i + 1} of {steps.length}</p>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
          <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <div className="pt-nav">
            <button type="button" onClick={() => go(i - 1)} aria-label="Previous step">←</button>
            <button type="button" onClick={() => go(i + 1)}>{i === steps.length - 1 ? "Start again" : "Next step"} →</button>
          </div>
        </div>
      </div>
      <p className="pt-note">Screens show a sample workspace with anonymized data.</p>
    </div>
  );
}
