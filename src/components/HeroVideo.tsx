"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";

type Rendition = { webm: string; mp4: string };
type Props = {
  /** Smaller, lighter loop for phones (max-width: 767px). */
  mobile: Rendition;
  desktop: Rendition;
  poster: string;
};

/**
 * Silent looping aerial footage behind the home hero.
 *
 * The poster is the first paint (and the LCP element), so it is preloaded with high priority.
 * The video itself is not part of the initial load: its source is attached only after the page
 * has finished loading and the browser is idle, picking the light phone rendition on small
 * screens. It plays only while on screen and while the tab is visible, and stays on the poster
 * for visitors who prefer reduced motion or have Data Saver on, or when autoplay is refused
 * (for example iOS Low Power Mode).
 */
export default function HeroVideo({ mobile, desktop, poster }: Props) {
  preload(poster, { as: "image", fetchPriority: "high" });
  const ref = useRef<HTMLVideoElement>(null);
  const [source, setSource] = useState<Rendition | null>(null);

  // Decide whether, and which rendition, to load once the page is idle.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? "")) return;
    let idle = 0, timer = 0;
    const attach = () => {
      const pick = () => setSource(window.matchMedia("(max-width: 767px)").matches ? mobile : desktop);
      if (typeof window.requestIdleCallback === "function") idle = window.requestIdleCallback(pick, { timeout: 2500 });
      else timer = window.setTimeout(pick, 300); // Safari before 18 has no requestIdleCallback
    };
    if (document.readyState === "complete") attach();
    else window.addEventListener("load", attach, { once: true });
    return () => {
      window.removeEventListener("load", attach);
      if (idle) window.cancelIdleCallback(idle);
      window.clearTimeout(timer);
    };
  }, [mobile, desktop]);

  // Play only while visible on screen and in a visible tab.
  useEffect(() => {
    const video = ref.current;
    if (!video || !source) return;
    video.load();
    let onScreen = false;
    const sync = () => {
      if (onScreen && document.visibilityState === "visible") video.play().catch(() => { /* autoplay refused: the poster stays */ });
      else video.pause();
    };
    const io = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; sync(); });
    io.observe(video);
    document.addEventListener("visibilitychange", sync);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, [source]);

  return (
    <div className="lux-video" aria-hidden>
      <video ref={ref} muted loop playsInline preload="none" poster={poster} disablePictureInPicture disableRemotePlayback>
        {source && <source src={source.webm} type="video/webm" />}
        {source && <source src={source.mp4} type="video/mp4" />}
      </video>
      <span className="lux-video-shade" />
    </div>
  );
}
