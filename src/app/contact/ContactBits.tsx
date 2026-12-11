"use client";

import { useRef, useState, type ReactNode } from "react";

/** Copies a value (email, phone) to the clipboard and confirms it in place. */
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={`ct-copy${done ? " is-done" : ""}`}
      aria-label={done ? `${label} copied` : `Copy ${label}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setDone(true);
          window.setTimeout(() => setDone(false), 1800);
        } catch { /* clipboard blocked: the link next to it still works */ }
      }}
    >
      <span aria-hidden>{done ? "Copied" : "Copy"}</span>
    </button>
  );
}

/** Tracks the pointer over its children so cards can draw a soft spotlight where the cursor is. */
export function Spotlight({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={className}
      onPointerMove={(e) => {
        const card = (e.target as HTMLElement).closest<HTMLElement>("[data-spot]");
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--sx", `${e.clientX - r.left}px`);
        card.style.setProperty("--sy", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </div>
  );
}
