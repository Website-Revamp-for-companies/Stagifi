"use client";
/* eslint-disable @next/next/no-img-element */
/**
 * StagingShowcase — room-type × design-style virtual staging demo.
 * Behaviour: rounded image card, two pill dropdowns (room / style) over the
 * bottom of the image, horizontal slide between styles, spinner while an
 * image loads, optional autoplay through styles.
 *
 * Images come from Stagifi's existing before/after portfolio (`rooms` in
 * src/lib/experience.ts): "empty" is the original photo, "staged" the
 * virtually staged version. Add more styles per room by extending STYLES and
 * the `images` map below.
 */
import { useEffect, useRef, useState } from "react";
import { useInView } from "@/lib/useInView";
import { rooms } from "@/lib/experience";

const STYLES = [
  { id: "empty", label: "Original" },
  { id: "staged", label: "Staged" },
] as const;

type StyleId = (typeof STYLES)[number]["id"];

const ROOMS = [
  { id: "living-room", label: "Living Room", images: { empty: rooms[0].before, staged: rooms[0].after } },
  { id: "dining-living", label: "Dining & Living", images: { empty: rooms[1].before, staged: rooms[1].after } },
  { id: "bedroom", label: "Bedroom", images: { empty: rooms[2].before, staged: rooms[2].after } },
  { id: "kids-room", label: "Kids Room", images: { empty: rooms[3].before, staged: rooms[3].after } },
] as const satisfies readonly { id: string; label: string; images: Record<StyleId, string> }[];

type Props = {
  autoplayMs?: number; // 0 disables autoplay
  initialRoom?: string;
  initialStyle?: StyleId;
};

export default function StagingShowcase({ autoplayMs = 3500, initialRoom = "bedroom", initialStyle = "staged" }: Props) {
  const [room, setRoom] = useState(initialRoom);
  const [styleIdx, setStyleIdx] = useState(Math.max(0, STYLES.findIndex((s) => s.id === initialStyle)));
  const [paused, setPaused] = useState(false);
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const rootRef = useRef<HTMLDivElement>(null);
  // Start preloading a little before the showcase is reached; run autoplay only while it is on screen.
  const near = useInView(rootRef, { margin: "600px", once: true });
  const visible = useInView(rootRef, { margin: "0px" });

  const markLoaded = (key: string) => setLoaded((l) => (l[key] ? l : { ...l, [key]: true }));
  const current = ROOMS.find((r) => r.id === room) ?? ROOMS[0];
  const src = (s: StyleId) => current.images[s];

  // Autoplay through styles (original ↔ staged); pauses on hover/interaction
  useEffect(() => {
    if (!autoplayMs || paused || !visible) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = setInterval(() => setStyleIdx((i) => (i + 1) % STYLES.length), autoplayMs);
    return () => clearInterval(timer.current);
  }, [autoplayMs, paused, visible]);

  // Preload every room's images so switching is instant
  useEffect(() => {
    if (!near) return;
    ROOMS.forEach((r) => STYLES.forEach((s) => { const im = new Image(); im.src = r.images[s.id]; }));
  }, [near]);

  return (
    <div
      ref={rootRef}
      className="relative w-full overflow-hidden rounded-2xl bg-neutral-200 shadow-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
    >
      {/* Slide track */}
      <div className="relative aspect-[3/2] w-full">
        {STYLES.map((s, i) => {
          const key = `${current.id}-${s.id}`;
          const active = i === styleIdx;
          return (
            <div
              key={key}
              className="absolute inset-0 transition-[transform,opacity] duration-700 ease-[cubic-bezier(.22,1,.36,1)] will-change-transform motion-reduce:transition-none"
              style={{ transform: `translateX(${(i - styleIdx) * 100}%)`, opacity: active ? 1 : 0, pointerEvents: active ? "auto" : "none" }}
              aria-hidden={!active}
            >
              {!loaded[key] && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="h-8 w-8 animate-spin rounded-full border-[3px] border-neutral-300 border-t-neutral-600" />
                </div>
              )}
              <img
                src={src(s.id)}
                alt={s.id === "empty" ? `Original unfurnished ${current.label.toLowerCase()}` : `${current.label} virtually staged by Stagifi`}
                loading={active ? "eager" : "lazy"}
                decoding="async"
                width={1500}
                height={1000}
                onLoad={() => markLoaded(key)}
                // Images that finish loading before hydration never fire onLoad
                ref={(el) => { if (el?.complete && el.naturalWidth) markLoaded(key); }}
                className={`block h-full w-full object-cover transition-opacity duration-300 ${loaded[key] ? "opacity-100" : "opacity-0"}`}
              />
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 sm:p-4">
        <Pill value={room} options={ROOMS} onChange={(v) => { setRoom(v); setPaused(true); }} ariaLabel="Room type" />
        <Pill
          value={STYLES[styleIdx].id}
          options={STYLES}
          onChange={(v) => { setStyleIdx(STYLES.findIndex((s) => s.id === v)); setPaused(true); }}
          ariaLabel="Design style"
        />
      </div>
    </div>
  );
}

function Pill({ value, options, onChange, ariaLabel }: {
  value: string;
  options: readonly { id: string; label: string }[];
  onChange: (v: string) => void;
  ariaLabel: string;
}) {
  return (
    <label className="pointer-events-auto relative">
      <span className="sr-only">{ariaLabel}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="cursor-pointer appearance-none rounded-lg bg-white/90 py-2 pl-3 pr-8 text-sm font-medium text-neutral-800 shadow-md backdrop-blur focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
      </select>
      <svg className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-500" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
        <path d="M10 3l4 5H6l4-5zm0 14l-4-5h8l-4 5z" />
      </svg>
    </label>
  );
}
