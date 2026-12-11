"use client";

import { useEffect } from "react";

/**
 * Site-wide scroll reveal. Any element with `data-reveal` (values: up | left | right | zoom | fade)
 * animates in once it enters the viewport. Content stays visible without JS because the hidden
 * state only applies once `html.motion-ready` is set here. Stagger with `style={{ "--d": "120ms" }}`.
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    let frame = 0;
    const scan = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el)));
    };
    root.classList.add("motion-ready");
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { cancelAnimationFrame(frame); mo.disconnect(); io.disconnect(); };
  }, []);
  return null;
}
