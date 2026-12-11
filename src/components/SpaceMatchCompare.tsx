"use client";

import { useState } from "react";
import BeforeAfter from "@/components/BeforeAfter";
import { rooms } from "@/lib/experience";

/** Room tabs over a draggable before/after slider, for the SpaceMatch client story. */
export default function SpaceMatchCompare() {
  const [i, setI] = useState(0);
  const room = rooms[i];
  return (
    <div className="csx-compare">
      <div className="csx-tabs" role="group" aria-label="Choose a room">
        {rooms.map((r, n) => (
          <button key={r.name} type="button" className={n === i ? "is-on" : ""} aria-pressed={n === i} onClick={() => setI(n)}>
            {r.name}
          </button>
        ))}
      </div>
      <div className="csx-compare-frame">
        <BeforeAfter
          key={room.name}
          className="csx-compare-slider"
          before={room.before}
          after={room.after}
          altBefore={`${room.name} before virtual staging`}
          altAfter={`${room.name} after virtual staging by Stagifi`}
          start={0.5}
        />
        <span className="csx-pill csx-pill-before" aria-hidden>Before</span>
        <span className="csx-pill csx-pill-after" aria-hidden>After · Stagifi</span>
        <span className="csx-hint" aria-hidden><i>↔</i> Drag to compare</span>
      </div>
    </div>
  );
}
