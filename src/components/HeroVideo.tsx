"use client";

import { useEffect, useRef } from "react";

/**
 * Silent looping aerial footage behind the home hero.
 * Pauses when scrolled out of view, and stays on the poster frame for visitors who prefer reduced motion.
 */
export default function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { video.pause(); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <div className="lux-video" aria-hidden>
      <video ref={ref} autoPlay muted loop playsInline preload="metadata" poster={poster} disablePictureInPicture>
        <source src={`${src}.webm`} type="video/webm" />
        <source src={`${src}.mp4`} type="video/mp4" />
      </video>
      <span className="lux-video-shade" />
    </div>
  );
}
