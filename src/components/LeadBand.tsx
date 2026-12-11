import Link from "next/link";
import { SITE } from "@/lib/site";
import ProofStrip from "./ProofStrip";
import type { ProofKey } from "@/lib/site";

/**
 * Closing call to action used on service pages: headline, primary and secondary routes,
 * proof points and the direct contact lines, so every page ends on a way to become a lead.
 */
export default function LeadBand({
  title,
  text,
  primary,
  secondary,
  proofItems,
}: {
  title: React.ReactNode;
  text?: React.ReactNode;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  proofItems?: ProofKey[];
}) {
  return (
    <section className="lead-band">
      <div className="lead-band-inner">
        <div className="lead-band-copy">
          <p className="v2-eyebrow">Get started</p>
          <h2>{title}</h2>
          {text && <p>{text}</p>}
          <div className="lead-band-actions">
            <Link href={primary.href} className="v2-button">{primary.label} <span aria-hidden>↗</span></Link>
            {secondary && <Link href={secondary.href} className="v2-button v2-button-secondary">{secondary.label}</Link>}
          </div>
          <p className="lead-band-direct">Prefer to talk? <a href={SITE.phoneHref}>{SITE.phone}</a> · <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        </div>
        <ProofStrip items={proofItems} className="lead-band-proof" />
      </div>
    </section>
  );
}
