"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Outfit } from "next/font/google";
import StagingShowcase from "@/components/StagingShowcase";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });

const roomTypes = [
  { value: "bedroom", label: "Bedroom" },
  { value: "living room", label: "Living room" },
  { value: "dining room", label: "Dining room" },
  { value: "kids room", label: "Kids room" },
  { value: "kitchen", label: "Kitchen" },
  { value: "home office", label: "Home office" },
] as const;

const styles = ["Modern", "Scandinavian", "Contemporary", "Coastal", "Farmhouse", "Industrial", "Luxury"];
const benefits = ["Affordable pricing", "Instant results", "Furniture removal", "Multiple design styles", "Listing-ready imagery"];
const MAX_BYTES = 10 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp"];

type Status = "idle" | "ready" | "staging" | "done" | "error";

function Check() {
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;
}
function UploadIcon() {
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M4 15v3.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V15" /></svg>;
}

export default function StagingStudio() {
  const input = useRef<HTMLInputElement>(null);
  const [roomType, setRoomType] = useState(0);
  const [style, setStyle] = useState(styles[0]);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [showBefore, setShowBefore] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [dragging, setDragging] = useState(false);

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  function choose(f: File | undefined) {
    if (!f) return;
    if (!TYPES.includes(f.type)) { setStatus("error"); setMessage("Please upload a JPG, PNG or WebP photo."); return; }
    if (f.size > MAX_BYTES) { setStatus("error"); setMessage("That photo is larger than 10 MB. Please upload a smaller one."); return; }
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setResult(null);
    setShowBefore(false);
    setStatus("ready");
    setMessage("");
  }

  async function stage() {
    if (!file) return;
    setStatus("staging");
    setMessage("");
    const body = new FormData();
    body.append("image", file);
    body.append("roomType", roomTypes[roomType].value);
    body.append("style", style.toLowerCase());
    try {
      const res = await fetch("/api/virtual-staging/", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.image) throw new Error(data.error || "We couldn't stage this photo. Please try again.");
      setResult(data.image);
      setStatus("done");
    } catch (e) {
      setStatus("error");
      setMessage(e instanceof Error ? e.message : "We couldn't stage this photo. Please try again.");
    }
  }

  const shown = result && !showBefore ? result : preview;
  const busy = status === "staging";

  return (
    <section className={`x-vs ${outfit.className}`} id="staging" aria-labelledby="x-vs-title">
      <div className="v2-wrap">
        <div className="x-vs-grid">
          <div className="x-vs-copy">
            <p className="x-vs-badge">The staging studio by Stagifi</p>
            <h2 id="x-vs-title">Virtual Staging<br />By AI</h2>
            <p className="x-vs-lead"><strong>Instantly Transform Your Space.</strong> Upload a photo of an empty room, pick a room type and style, and our AI adds the furniture.</p>

            <input ref={input} type="file" accept={TYPES.join(",")} hidden onChange={(e) => { choose(e.target.files?.[0]); e.target.value = ""; }} />
            {file && status !== "done" ? (
              <button type="button" className="x-vs-cta" onClick={stage} disabled={busy}>
                {busy ? <><span className="x-vs-spinner" aria-hidden />Staging your room…</> : <span>Stage my room <b>with AI</b></span>}
              </button>
            ) : (
              <button type="button" className="x-vs-cta" onClick={() => input.current?.click()}>
                <span>{status === "done" ? "Stage another photo" : <>Upload image <b>to stage</b></>}</span><UploadIcon />
              </button>
            )}
            <p className="x-vs-micro">
              {file && !busy && status !== "done"
                ? <button type="button" className="x-vs-link" onClick={() => input.current?.click()}>Choose a different photo</button>
                : "JPG, PNG or WebP | Up to 10 MB"}
            </p>
            <p className={`x-vs-status${status === "error" ? " is-error" : ""}`} role="status" aria-live="polite">
              {status === "error" ? message : status === "done" ? "Your staged room is ready." : ""}
            </p>
            <div className="x-vs-or" aria-hidden><span>or</span></div>
            <Link className="x-vs-custom" href="/virtual-staging/">
              <span>Prefer a designer? <b>Custom virtual staging</b></span><span aria-hidden>→</span>
            </Link>
            <p className="x-vs-micro x-vs-custom-note">Hand-staged by our design team, with revisions included.</p>
          </div>

          {!preview ? (
            <div
              className={`x-vs-showcase${dragging ? " is-drag" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => { e.preventDefault(); setDragging(false); choose(e.dataTransfer.files?.[0]); }}
            >
              <StagingShowcase />
            </div>
          ) : (
            <div
              className={`x-vs-media${dragging ? " is-drag" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => { e.preventDefault(); setDragging(false); if (!busy) choose(e.dataTransfer.files?.[0]); }}
            >
              {shown && <img key={shown} src={shown} alt={result && !showBefore ? "Your room, virtually staged" : "Your uploaded room"} />}
              {!result && <span className="x-vs-tag">Your photo</span>}
              {result && (
                <div className="x-vs-tools">
                  <button type="button" aria-pressed={showBefore} onClick={() => setShowBefore((v) => !v)}>{showBefore ? "Show staged" : "Show original"}</button>
                  <a href={result} download="stagifi-staged-room.jpg" target="_blank" rel="noopener">Download</a>
                </div>
              )}
              {busy && <div className="x-vs-overlay"><span className="x-vs-spinner" aria-hidden />Adding furniture…</div>}
              <label className="x-vs-select x-vs-select-left">
                <span className="sr-only">Room type</span>
                <select value={roomType} disabled={busy} onChange={(e) => setRoomType(Number(e.target.value))}>
                  {roomTypes.map((r, i) => <option key={r.value} value={i}>{r.label}</option>)}
                </select>
              </label>
              <label className="x-vs-select x-vs-select-right">
                <span className="sr-only">Style</span>
                <select value={style} disabled={busy} onChange={(e) => setStyle(e.target.value)}>
                  {styles.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </label>
            </div>
          )}
        </div>

        <ul className="x-vs-benefits">
          {benefits.map((b) => <li key={b}><Check />{b}</li>)}
        </ul>
      </div>
    </section>
  );
}
