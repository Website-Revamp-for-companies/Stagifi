import type { Metadata } from "next";
import Link from "next/link";
import { WorkNav } from "@/components/Experience";
import BeforeAfter from "@/components/BeforeAfter";
import LeadBand from "@/components/LeadBand";
import PortfolioGallery from "@/components/PortfolioGallery";
import ProofStrip from "@/components/ProofStrip";
import StagingStudio from "@/components/StagingStudio";
import { portfolio, portfolioServices } from "@/lib/portfolio";
import { leadLinks, servicePrices } from "@/lib/site";

export const metadata: Metadata = {
  title: "Virtual Staging Portfolio: Before & After | Stagifi",
  description: "Drag through real before-and-after virtual staging, decluttering and 360 staging work from Stagifi. Virtual staging from US$19, delivered in 1–2 days.",
};

const featured = portfolio.find((p) => p.title === "Open-plan living") ?? portfolio[0];

export default function Page() {
  return (
    <div className="x-page vp-page">
      <section className="vp-hero">
        <div className="v2-wrap vp-hero-grid">
          <div>
            <p className="v2-eyebrow">Virtual staging portfolio</p>
            <h1>See the space.<br /><em>Imagine the home.</em></h1>
            <p className="vp-lead">Real listing photos, before and after Stagifi. Drag across any image to compare, then order the same treatment for your listing.</p>
            <ul className="vp-prices" aria-label="Prices">
              {portfolioServices.map((s) => servicePrices[s.href] && (
                <li key={s.href}><Link href={s.href}>{s.label}</Link><strong>{servicePrices[s.href].short}</strong></li>
              ))}
            </ul>
            <div className="vp-actions">
              <Link className="v2-button" href={leadLinks.order}>Place an Order <span aria-hidden>↗</span></Link>
              <a className="v2-button v2-button-secondary" href="#gallery">Browse the Work</a>
            </div>
          </div>
          <div className="vp-hero-compare">
            <BeforeAfter before={featured.before} after={featured.after} altBefore={`${featured.title} before virtual staging`} altAfter={`${featured.title} after virtual staging by Stagifi`} start={0.45} className="vp-compare" />
            <p>Drag to compare · {featured.title}</p>
          </div>
        </div>
        <div className="v2-wrap"><ProofStrip className="vp-proof" /></div>
      </section>

      <WorkNav />

      <section className="vp-gallery" id="gallery">
        <div className="v2-wrap">
          <p className="v2-eyebrow">Before and after</p>
          <h2>{portfolio.length} transformations, room by room.</h2>
          <PortfolioGallery />
        </div>
      </section>

      <div id="studio"><StagingStudio /></div>

      <LeadBand
        title={<>Your listing could be next.</>}
        text="Send us your listing photos and get staged images back, typically in 1–2 days."
        primary={{ label: "Place an Order", href: leadLinks.order }}
        secondary={{ label: "See a Case Study", href: "/work/fairfield-avenue-chicago/" }}
      />
    </div>
  );
}
