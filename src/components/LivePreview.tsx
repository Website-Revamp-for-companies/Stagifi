"use client";

import { useState } from "react";

/** Iframe preview covered by a translucent "Click to view" overlay until clicked (as on the live site). */
export default function LivePreview({ src }: { src: string }) {
  const [active, setActive] = useState(false);
  return (
    <div className="my-8 h-[80vh]">
      <div className="relative h-full w-full">
        <div
          onClick={() => setActive(true)}
          className={`absolute inset-0 z-10 flex cursor-pointer items-center justify-center bg-white/45 text-center transition-opacity duration-300 ease-in-out ${
            active ? "pointer-events-none opacity-0" : ""
          }`}
        >
          <p className="text-[1.75rem] font-bold text-white">Click to view</p>
        </div>
        <iframe src={src} className="h-full w-full border-0" allowFullScreen loading="lazy" title="Live preview" />
      </div>
    </div>
  );
}
