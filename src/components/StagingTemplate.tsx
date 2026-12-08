import type { ReactNode } from "react";
import Reveal from "./Reveal";
import { Container, Section, SectionTitle } from "./ui";
import { FadeSlider, Faq, PortfolioToggle } from "./interactive";
import { CtaSection, MakeoverRows, StepsRow, TestimonialsSection } from "./sections";

const SG = "https://stagifi.com/wp-content/uploads/2026/01";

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
export default function StagingTemplate({ d }: { d: StagingPageData }) {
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

      <CtaSection
        title={
          <>
            Get Stagifi-ed. <span>Get Sold.</span>
          </>
        }
        text={d.ctaText}
      />
    </>
  );
}

/** helper for the WordPress upload folder used by these pages */
export const up = (f: string) => `${SG}/${f}`;
