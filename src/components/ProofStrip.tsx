import { proof, type ProofKey } from "@/lib/site";
import CountUp from "./CountUp";

/** Row of published proof points (photos staged, clients, regions, delivery). Values live in lib/site. */
export default function ProofStrip({ items = ["photos", "clients", "regions", "delivery"], className = "" }: { items?: ProofKey[]; className?: string }) {
  return (
    <ul className={`proof-strip ${className}`} aria-label="Stagifi in numbers">
      {items.map((k) => (
        <li key={k}><strong><CountUp value={proof[k].value} /></strong><span>{proof[k].label}</span></li>
      ))}
    </ul>
  );
}
