"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";

/** Still frames of the embedded tours, shown until the visitor opens the live tour. */
const posters: Record<string, string> = {
  "/virtual-tour/3882-s-martin-luther-king-drive/index.html": "/media/tour-3882-preview.f3873d6e.webp",
};

/**
 * Virtual-tour preview covered by a translucent "Click to view" overlay until clicked (as on the live site).
 *
 * The tour player (3DVista: ~1 MB of scripts plus panorama tiles) is only created when the visitor
 * clicks, so pages with a tour no longer boot it in the background. Until then a still frame of
 * the tour sits under the same overlay. The tour itself is unchanged and keeps its own
 * progressive tile loading once it starts.
 */
export default function LivePreview({ src, poster = posters[src], title = "Live preview" }: { src: string; poster?: string; title?: string }) {
  const [active, setActive] = useState(false);
  return (
    <div className="my-8 h-[80vh]">
      <div className="relative h-full w-full overflow-hidden bg-[#eef3f9]">
        <div
          role="button"
          tabIndex={active ? -1 : 0}
          aria-label={`Open the interactive tour: ${title}`}
          onClick={() => setActive(true)}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActive(true); } }}
          className={`absolute inset-0 z-10 flex cursor-pointer items-center justify-center bg-white/45 text-center transition-opacity duration-300 ease-in-out ${
            active ? "pointer-events-none opacity-0" : ""
          }`}
        >
          <p className="text-[1.75rem] font-bold text-white">Click to view</p>
        </div>
        {active ? (
          <iframe src={src} className="h-full w-full border-0" allowFullScreen title={title} />
        ) : (
          poster && <img src={poster} alt="" className="h-full w-full object-cover object-top" loading="lazy" decoding="async" />
        )}
      </div>
    </div>
  );
}
