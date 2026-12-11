"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "@/lib/useInView";
import { FaCaretRight, FaCaretUp } from "react-icons/fa";
import BeforeAfter from "./BeforeAfter";
import Reveal from "./Reveal";
import Img from "@/components/Img";

/** Hero image that cross-fades between images every 2s (Elementor image carousel, fade effect). */
export function FadeSlider({ images, interval = 2000, className = "" }: { images: string[]; interval?: number; className?: string }) {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { margin: "0px" });
  useEffect(() => {
    if (!visible) return; // no re-renders while scrolled away
    const t = setInterval(() => setI((v) => (v + 1) % images.length), interval + 500);
    return () => clearInterval(t);
  }, [images.length, interval, visible]);
  return (
    <div ref={ref} className={`relative overflow-hidden rounded-[10px] ${className}`}>
      {images.map((src, n) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt=""
          fetchPriority={n === 0 ? "high" : "low"}
          className={`${n === 0 ? "relative" : "absolute inset-0"} h-full w-full object-cover transition-opacity duration-500 ${n === i ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </div>
  );
}

/** Elementor Toggle widget (FAQ). */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="mx-auto mt-6 max-w-[1200px]">
      {items.map((it, n) => {
        const isOpen = open === n;
        return (
          <div key={it.q} className="mb-[10px] rounded-[10px] border border-[#e6ecf5] bg-white shadow-[0_0_10px_0_#DDEDFE]">
            <button
              onClick={() => setOpen(isOpen ? null : n)}
              className={`flex w-full items-center gap-3 px-5 py-[15px] text-left text-[18px] font-semibold transition-colors ${isOpen ? "text-primary" : "text-ink"}`}
              aria-expanded={isOpen}
            >
              <span className="text-[14px] text-primary">{isOpen ? <FaCaretUp /> : <FaCaretRight />}</span>
              {it.q}
            </button>
            <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <div className="prose-stagifi border-t border-[#e6ecf5] px-5 py-[15px] text-muted" dangerouslySetInnerHTML={{ __html: it.a }} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** "More Extensive Portfolio": Show / Hide buttons around a grid of before/after sliders. */
export function PortfolioToggle({ pairs }: { pairs: { before: string; after: string }[] }) {
  const [shown, setShown] = useState(true);
  const btn =
    "rounded-[10px] border border-primary bg-primary px-[50px] py-[14px] font-medium leading-4 text-white shadow-[0_0_10px_0_rgba(13,110,253,0.63)] transition-all duration-300 hover:bg-white hover:text-primary";
  return (
    <>
      <Reveal anim="fadeInUp" className="mt-4 flex justify-center">
        <button className={btn} onClick={() => setShown(true)}>
          Show
        </button>
      </Reveal>
      {shown && (
        <div className="mx-auto mt-[30px] grid max-w-[1400px] gap-x-5 gap-y-[30px] md:grid-cols-2">
          {pairs.map((p) => (
            <BeforeAfter key={p.before} before={p.before} after={p.after} className="aspect-[3/2] rounded-[20px]" />
          ))}
          <div className="flex justify-center md:col-span-2">
            <button className={btn} onClick={() => setShown(false)}>
              Hide
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/** Essential Addons "Filterable Gallery": category pills, 3-column grid, caption slides up on hover. */
export function FilterGallery({
  filters,
  items,
}: {
  filters: { key: string; label: string }[];
  items: { cat: string; title: string; img: string }[];
}) {
  const [active, setActive] = useState(filters[0]?.key);
  return (
    <div className="mx-auto max-w-[1400px]">
      <ul className="mb-6 flex flex-wrap justify-center gap-[6px]">
        {filters.map((f) => (
          <li key={f.key}>
            <button
              onClick={() => setActive(f.key)}
              className={`bg-[#333] px-[15px] py-[6px] text-[13px] text-white transition-opacity ${active === f.key ? "opacity-100" : "opacity-80 hover:opacity-100"}`}
            >
              {f.label}
            </button>
          </li>
        ))}
      </ul>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items
          .filter((i) => i.cat === active)
          .map((i) => (
            <div key={i.img} className="group relative aspect-[460/479] overflow-hidden">
              { }
              <Img src={i.img} alt={i.title} className="h-full w-full object-cover" sizes="(max-width: 700px) 94vw, (max-width: 1100px) 50vw, 34vw" />
              <div className="absolute inset-0 flex translate-y-full items-center justify-center bg-black/70 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <h2 className="text-[20px] font-semibold text-white">{i.title}</h2>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
