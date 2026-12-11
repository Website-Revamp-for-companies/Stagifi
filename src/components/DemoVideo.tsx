"use client";

import { useState } from "react";

type Props = {
  src: string;
  poster: string;
  /** Accessible name for the player. */
  label: string;
  className?: string;
  width?: number;
  height?: number;
};

/**
 * Full-length demonstration video with native controls.
 *
 * - `preload="none"`: no video bytes are fetched until the visitor presses play
 *   (the poster frame shows meanwhile), so a long demo never competes with the page.
 * - `width`/`height` reserve the frame so the poster cannot shift the layout.
 * - If the browser cannot play the file, a clear fallback replaces the black box,
 *   with a direct link to open the video.
 */
export default function DemoVideo({ src, poster, label, className = "", width = 1912, height = 1080 }: Props) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`demo-video-fallback ${className}`} style={{ aspectRatio: `${width} / ${height}` }} role="note">
        <p>This video could not be played in your browser.</p>
        <a href={src} target="_blank" rel="noopener">Open the video in a new tab ↗</a>
      </div>
    );
  }

  return (
    <video
      className={className}
      controls
      playsInline
      preload="none"
      poster={poster}
      width={width}
      height={height}
      aria-label={label}
      onError={() => setFailed(true)}
    >
      <source src={src} type="video/mp4" onError={() => setFailed(true)} />
    </video>
  );
}
