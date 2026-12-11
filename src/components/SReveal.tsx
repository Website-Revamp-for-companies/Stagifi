"use client";
/**
 * SReveal — Stagifi signature section reveal, driven by scroll.
 *
 * While a section scrolls into view it is covered by a solid panel with a filled
 * Stagifi "S" in the middle. Progress follows the scroll position (not a timer), so
 * the reveal moves with the user and runs backwards when scrolling up:
 *   1. the solid S sits on the cover and grows with the visible area,
 *   2. the S fades into an S-shaped window onto the content,
 *   3. the window keeps growing until the whole section is uncovered,
 *   while the whole cover fades out, so the section fades in as it is revealed.
 * Based on stagifi-section-reveal-preview.html.
 *
 * Content is always in the DOM and readable; the overlay is decorative (aria-hidden),
 * is skipped for prefers-reduced-motion and print, and is removed for good as soon as
 * focus moves into the section (keyboard users never tab into a covered area).
 */
import { useEffect, useId, useRef, type ReactNode } from "react";

/** Solid silhouette of the Stagifi "S" emblem, native coordinates ~140..260 × 12.5..103. */
const S_SOLID = "M168 12.5H245L260 36.5L246 61H231L243 82.5L232 103H154L140 78L154 54H168L156 32.5Z";
/** Zoom anchor: centre of the emblem, inside the silhouette. */
const AX = 200, AY = 57.75;
/** Distance from the anchor to the silhouette's nearest edge (≈31), minus a safety margin. */
const SAFE_R = 27;

const THEMES = {
  blue: { cover: "#236cc8", mark: "#fff" },
  white: { cover: "#fff", mark: "#236cc8" },
} as const;

type Props = {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div";
  /** "blue": blue cover, white S (default). "white": white cover, blue S. */
  theme?: keyof typeof THEMES;
  /** Largest starting size of the S, in px. */
  logoSize?: number;
  /**
   * Share of the viewport height the section's top travels over while revealing.
   * 0.85 = starts as the section enters at the bottom, completes when its top is
   * 15% from the top of the screen. Larger = slower.
   */
  travel?: number;
};

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const smooth = (n: number) => n * n * (3 - 2 * n);

export default function SReveal({ children, className = "", id, as: Tag = "section", theme = "blue", logoSize = 150, travel = 0.85 }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const holeRef = useRef<SVGPathElement>(null);
  const markRef = useRef<SVGPathElement>(null);
  const coverRef = useRef<SVGRectElement>(null);
  const maskId = `s-reveal-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const colors = THEMES[theme];

  useEffect(() => {
    const root = rootRef.current, svg = svgRef.current, hole = holeRef.current, mark = markRef.current, cover = coverRef.current;
    if (!root || !svg || !hole || !mark || !cover) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, released = false, lastW = 0, lastH = 0;

    function hide() { svg!.style.visibility = "hidden"; }

    function update() {
      frame = 0;
      if (released || motion.matches) { hide(); return; }
      const vh = window.innerHeight;
      const r = root!.getBoundingClientRect();
      const w = Math.max(1, r.width), h = Math.max(1, r.height);
      const p = clamp((vh - r.top) / (vh * travel));
      if (p >= 1) { hide(); return; }
      // Below the viewport: stay covered but skip the drawing work.
      svg!.style.visibility = "visible";
      if (r.top >= vh) return;

      if (w !== lastW || h !== lastH) { svg!.setAttribute("viewBox", `0 0 ${w} ${h}`); lastW = w; lastH = h; }
      // Centre the S on the part of the section that is on screen.
      const visTop = Math.max(0, -r.top), visBot = Math.min(h, vh - r.top);
      const visH = Math.max(1, visBot - visTop);
      const cx = w / 2, cy = (visTop + visBot) / 2;

      const start = Math.max(0.05, Math.min(logoSize, w * 0.4, visH * 0.6) / 120);
      const reach = Math.hypot(w / 2, Math.max(cy - visTop, visBot - cy)) + 8;
      const end = Math.max(start, reach / SAFE_R);
      // Slow, gentle start; most of the growth happens in the second half.
      const g = Math.pow(smooth(p), 1.6);
      const scale = start * Math.pow(end / start, g);
      const transform = `translate(${cx} ${cy}) scale(${scale}) translate(${-AX} ${-AY})`;
      hole!.setAttribute("transform", transform);
      mark!.setAttribute("transform", transform);
      mark!.setAttribute("opacity", String(1 - smooth(clamp((p - 0.3) / 0.3))));
      // The cover fades out alongside the opening S, so the content fades in as it is uncovered.
      cover!.setAttribute("opacity", String(1 - smooth(clamp((p - 0.2) / 0.65))));
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const release = () => { released = true; schedule(); };

    update();
    // Only follow scrolling while the section is within a screen of the viewport. Further away
    // nothing is drawn, so each section no longer measures itself on every scroll frame.
    let listening = false;
    const listen = (on: boolean) => {
      if (on === listening) return;
      listening = on;
      if (on) { window.addEventListener("scroll", schedule, { passive: true }); window.addEventListener("resize", schedule); }
      else { window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); }
      schedule(); // settle the final state on entering or leaving the range
    };
    const near = new IntersectionObserver(([entry]) => listen(entry.isIntersecting), { rootMargin: "100% 0px 100% 0px" });
    near.observe(root);
    const resize = "ResizeObserver" in window ? new ResizeObserver(schedule) : undefined;
    resize?.observe(root);
    motion.addEventListener("change", schedule);
    root.addEventListener("focusin", release);

    return () => {
      cancelAnimationFrame(frame);
      near.disconnect();
      listen(false);
      cancelAnimationFrame(frame);
      resize?.disconnect();
      motion.removeEventListener("change", schedule);
      root.removeEventListener("focusin", release);
      hide();
    };
  }, [logoSize, travel]);

  return (
    <Tag ref={rootRef as never} id={id} className={`stagifi-reveal ${className}`}>
      <div className="stagifi-reveal__content">{children}</div>
      <svg ref={svgRef} className="stagifi-reveal__overlay" aria-hidden preserveAspectRatio="none" viewBox="0 0 1 1">
        <defs>
          <mask id={maskId} x="0" y="0" width="100%" height="100%" maskUnits="userSpaceOnUse" style={{ maskType: "luminance" }}>
            <rect width="100%" height="100%" fill="white" />
            <path ref={holeRef} d={S_SOLID} fill="black" />
          </mask>
        </defs>
        <rect ref={coverRef} width="100%" height="100%" fill={colors.cover} mask={`url(#${maskId})`} />
        <path ref={markRef} d={S_SOLID} fill={colors.mark} />
      </svg>
    </Tag>
  );
}
