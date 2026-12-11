"use client";

import { useCallback, useRef, useState } from "react";

/**
 * Rebuild of the "Before After Gallery" (bafg) slider used across the site:
 * horizontal drag handle, round arrow knob, "Before"/"After" labels shown on hover.
 */
export default function BeforeAfter({
  before,
  after,
  altBefore = "Before",
  altAfter = "After",
  className = "",
  start = 0.5,
}: {
  before: string;
  after: string;
  altBefore?: string;
  altAfter?: string;
  className?: string;
  start?: number;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(start * 100);
  const dragging = useRef(false);

  const move = useCallback((clientX: number) => {
    const el = box.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const p = ((clientX - r.left) / r.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  }, []);

  return (
    <div
      ref={box}
      className={`group relative select-none overflow-hidden focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#236cc8] ${className}`}
      onPointerDown={(e) => {
        dragging.current = true;
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        move(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && move(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      onKeyDown={(e) => {
        const step = e.shiftKey ? 20 : 5;
        if (e.key === "ArrowLeft") { e.preventDefault(); setPos((p) => Math.max(0, p - step)); }
        if (e.key === "ArrowRight") { e.preventDefault(); setPos((p) => Math.min(100, p + step)); }
        if (e.key === "Home") { e.preventDefault(); setPos(0); }
        if (e.key === "End") { e.preventDefault(); setPos(100); }
      }}
      role="slider"
      tabIndex={0}
      aria-label={`Compare ${altBefore} with ${altAfter}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pos)}
      aria-valuetext={`${Math.round(pos)}% before shown`}
      style={{ touchAction: "pan-y", cursor: "ew-resize" }}
    >
      {/* Originals on purpose: staging comparisons are small, already-compressed WebPs (≈40 KB) that
          re-encoding would only enlarge or soften. Lazy, so pages with many sliders load them as reached. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={after} alt={altAfter} className="block h-full w-full object-cover" draggable={false} loading="lazy" decoding="async" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={before} alt={altBefore} className="block h-full w-full object-cover" draggable={false} loading="lazy" decoding="async" />
      </div>

      {/* hover overlay + labels */}
      <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/25" />
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 rounded bg-white/20 px-4 py-2 text-[13px] uppercase tracking-[0.1em] text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        Before
      </span>
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded bg-white/20 px-4 py-2 text-[13px] uppercase tracking-[0.1em] text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        After
      </span>

      {/* divider + knob */}
      <div className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white" style={{ left: `${pos}%` }} />
      <div
        className="pointer-events-none absolute top-1/2 flex h-[38px] w-[38px] -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-[6px] rounded-full border-[3px] border-white"
        style={{ left: `${pos}%` }}
      >
        <span className="h-0 w-0 border-y-[6px] border-r-[6px] border-y-transparent border-r-white" />
        <span className="h-0 w-0 border-y-[6px] border-l-[6px] border-y-transparent border-l-white" />
      </div>
    </div>
  );
}
