import type { ReactNode } from "react";
import Link from "next/link";
import Reveal from "./Reveal";
import { Container, Section, SectionTitle } from "./ui";
import { FadeSlider, Faq, PortfolioToggle } from "./interactive";
import { MakeoverRows, StepsRow, TestimonialsSection } from "./sections";
import LeadBand from "./LeadBand";
import ProofStrip from "./ProofStrip";
import { leadLinks } from "@/lib/site";


export type StagingPageData = {
  hero: { title: ReactNode; text: ReactNode; images?: string[] };
  makeovers: { title: string; html: string; before?: string; after?: string; image?: string }[];
  portfolio?: { before: string; after: string }[];
  stepsTitle?: string;
  steps: { title: string; desc: string }[];
  faq: { q: string; a: string }[];
  ctaText: ReactNode;
};

/**
 * Shared layout of the staging service pages (Virtual Staging, Decluttering, Virtual Renovation,
 * Virtual Staging & Decluttering): fading hero + overlapping title card, before/after makeover rows,
 * portfolio grid, 4 steps, FAQ toggle, testimonials, CTA.
 */
/** Price line and order buttons under the hero copy; the price is set from `servicePrices` in lib/site. */
function HeroPrice({ price }: { price?: { label: string; note?: string } }) {
  return (
    <div className="stg-price">
      {price && <span className="stg-price-tag">{price.label}</span>}
      {price?.note && <p className="stg-price-note">{price.note}</p>}
      <div className="stg-price-actions">
        <Link href="/place-an-order/" className="v2-button">Place an Order <span aria-hidden>↗</span></Link>
        <Link href="/contact/#enquiry" className="v2-button v2-button-secondary">Talk to Our Team</Link>
      </div>
      <ProofStrip className="stg-proof" />
    </div>
  );
}

export default function StagingTemplate({ d, price }: { d: StagingPageData; price?: { label: string; note?: string } }) {
  return (
    <>
      <Section pad="py-20">
        {d.hero.images ? (
          <div className="mx-auto max-w-[1450px] px-5">
            <FadeSlider images={d.hero.images} className="mx-0 aspect-[1370/760] md:mx-5" />
            <div className="relative mx-auto -mt-16 max-w-[1100px] rounded-[10px] bg-white px-5 pb-5">
              <Reveal anim="fadeInUp">
                <h1 className="hl pt-5 text-center text-[42px] font-extrabold leading-[1.1] text-ink md:text-[66px] md:leading-[70px]">{d.hero.title}</h1>
                <div className="mt-4 text-center text-muted">{d.hero.text}</div>
                <HeroPrice price={price} />
              </Reveal>
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-[1100px] px-5 text-center">
            <Reveal anim="fadeInDown">
              <h1 className="hl pt-5 text-[42px] font-extrabold leading-[1.1] text-ink md:text-[66px] md:leading-[70px]">{d.hero.title}</h1>
            </Reveal>
            <Reveal anim="fadeInUp">
              <div className="prose-stagifi mt-4 text-muted">{d.hero.text}</div>
              <HeroPrice price={price} />
            </Reveal>
          </div>
        )}
      </Section>

      <MakeoverRows title="Budget Makeovers You Can’t Ignore" rows={d.makeovers} />

      {d.portfolio && (
        <Section bg="gradient">
          <Container>
            <SectionTitle>More Extensive Portfolio</SectionTitle>
            <PortfolioToggle pairs={d.portfolio} />
          </Container>
        </Section>
      )}

      <StepsRow title={d.stepsTitle} steps={d.steps} />

      <Section>
        <Container>
          <SectionTitle>FAQ’s</SectionTitle>
          <Faq items={d.faq} />
        </Container>
      </Section>

      <TestimonialsSection />

      <LeadBand
        title={<>Get Stagifi-ed. Get Sold.</>}
        text={d.ctaText}
        primary={{ label: "Place an Order", href: leadLinks.order }}
        secondary={{ label: "Ask a Question", href: "/contact/#enquiry" }}
      />
    </>
  );
}

/** helper for the WordPress upload folder used by these pages */
