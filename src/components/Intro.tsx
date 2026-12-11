"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SITE } from "@/lib/site";

const INTRO_MS = 2100; // when the S reveal begins (keep in sync with --lux-intro in CSS); long enough for the logo to finish drawing
const REVEAL_MS = 2000; // --lux-s-at offset (.45s) + --lux-s-open (1.4s), plus a small margin
/** Distance from the S centre to its nearest edge, in the 120 × 90.5 box (see S_SOLID in SReveal.tsx). */
const S_SAFE_R = 27;

/**
 * Branded intro shown on a full page load. The hide sequence is pure CSS so the
 * overlay never blocks the page even if hydration is slow; JS only removes it
 * from the DOM afterwards and flags `html.intro-done` for the hero timeline.
 */
/** localStorage key holding when the intro last played. */
const INTRO_KEY = "stagifi-intro";
/** Within this window after the intro played, further full page loads skip it. */
const INTRO_REPEAT_MS = 30 * 60 * 1000;

/**
 * Runs in <head> before first paint: if the intro already played during this visit, marks the
 * page so CSS never shows it and the hero starts immediately (html.intro-skip + intro-done);
 * otherwise records that it is playing now.
 */
export const introInitScript = `(function(){try{var t=+localStorage.getItem('${INTRO_KEY}');if(t&&Date.now()-t<${INTRO_REPEAT_MS}){document.documentElement.classList.add('intro-skip','intro-done')}else{localStorage.setItem('${INTRO_KEY}',String(Date.now()))}}catch(e){}})()`;

export function IntroLoader() {
  const [mounted, setMounted] = useState(true);
  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("intro-skip")) { setMounted(false); return; }
    // Final S scale: the S window just covers the viewport (CSS falls back to 60).
    root.style.setProperty("--lux-s-end", String(Math.max(4, (Math.hypot(window.innerWidth, window.innerHeight) / 2 + 8) / S_SAFE_R)));
    const done = window.setTimeout(() => root.classList.add("intro-done"), INTRO_MS);
    const remove = window.setTimeout(() => setMounted(false), INTRO_MS + REVEAL_MS);
    return () => { window.clearTimeout(done); window.clearTimeout(remove); };
  }, []);
  if (!mounted) return null;
  return (
    <>
      <div className="lux-intro" aria-hidden>
        <div className="lux-intro-inner">
          <img src={SITE.logoAnimated} alt="" width={160} height={75} />
          <span className="lux-intro-line"><i /></span>
          <p>Intelligence Behind Real Estate</p>
        </div>
      </div>
      {/* Navy cover with an S-shaped hole, under the loading screen until that fades. */}
      <span className="lux-intro-hole" aria-hidden />
      {/* The white S, on top of everything. */}
      <span className="lux-intro-mark" aria-hidden />
    </>
  );
}

/** Hero wrapper: starts the entrance after the intro, plus scroll-flatten and mouse parallax for the visual. */
export function HeroMotion({ className = "", children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.classList.add("is-go"); return; }
    const root = document.documentElement;
    const start = () => el.classList.add("is-go");
    const wait = root.classList.contains("intro-done") ? 0 : Math.max(0, INTRO_MS - 250 - performance.now());
    const timer = window.setTimeout(start, wait);

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const progress = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.7)));
        el.style.setProperty("--tilt", (16 * (1 - progress)).toFixed(2));
        el.style.setProperty("--lift", progress.toFixed(3));
      });
    };
    const fine = window.matchMedia("(pointer: fine)").matches;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
      el.style.setProperty("--my", (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
    };
    const onLeave = () => { el.style.setProperty("--mx", "0"); el.style.setProperty("--my", "0"); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (fine) { el.addEventListener("pointermove", onMove); el.addEventListener("pointerleave", onLeave); }
    return () => {
      window.clearTimeout(timer); cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointermove", onMove); el.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return <section ref={ref} className={`lux-hero ${className}`}>{children}</section>;
}
