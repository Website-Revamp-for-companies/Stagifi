"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts the last number in `value` up from 0 when it scrolls into view ("10,000+", "$231M+", "1–2 days").
 * The server renders the final value, so it reads correctly without JavaScript and for reduced motion.
 */
export default function CountUp({ value, duration = 1800 }: { value: string; duration?: number }) {
  const m = value.match(/^(.*?)(\d[\d,]*)(\D*)$/);
  const target = m ? Number(m[2].replace(/,/g, "")) : 0;
  /** For a range like "1–2", count from the lower bound so it never reads "1–0". */
  const from = Number(m?.[1].match(/(\d+)\s*[–-]\s*$/)?.[1] ?? 0);
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!m || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    setN(from);
    let state: "idle" | "running" | "done" = "idle";
    const run = () => {
      state = "running";
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        setN(Math.round(from + (target - from) * (1 - (1 - t) ** 3)));
        if (t < 1) raf = requestAnimationFrame(tick);
        else state = "done";
      };
      raf = requestAnimationFrame(tick);
    };
    // Start when the number is fully inside the upper 70% of the viewport (past the homepage's
    // section reveal cover). Reset only after it has left the screen entirely, so the slide-in
    // motion of the row can't restart a count that is already running.
    const io = new IntersectionObserver(([entry]) => {
      if (state === "idle" && entry.intersectionRatio >= 0.99) run();
    }, { threshold: [0, 0.99], rootMargin: "0px 0px -30% 0px" });
    const outside = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && state === "done") { state = "idle"; setN(from); }
    }, { threshold: 0 });
    io.observe(el);
    outside.observe(el);
    return () => { io.disconnect(); outside.disconnect(); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  if (!m) return <>{value}</>;
  const shown = n == null ? m[2] : n.toLocaleString("en-US");
  return (
    <span ref={ref} className="count-up">
      <span aria-hidden>{m[1]}{shown}{m[3]}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
