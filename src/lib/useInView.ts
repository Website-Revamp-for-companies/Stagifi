"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * True while the element is on screen (or within `margin` of it). Used to start work such as
 * image preloading, carousels and timers only when a section is about to be seen, and to stop
 * loops while it is scrolled away.
 * `once`: stay true after the first time the element comes into range.
 */
export function useInView(ref: RefObject<Element | null>, { margin = "200px", once = false }: { margin?: string; once?: boolean } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setInView(true); return; }
    const io = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting && once) io.disconnect();
    }, { rootMargin: `${margin} 0px` });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin, once]);
  return inView;
}
