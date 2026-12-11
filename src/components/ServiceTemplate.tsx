import type { ReactNode } from "react";
import Reveal from "./Reveal";
import { Badge, Button, Container, FeatureCard, Rich, Section, SectionTitle } from "./ui";
import type { IconName } from "./icons";
import { FilterGallery } from "./interactive";
import { ImageCarousel } from "./Carousels";
import LeadBand from "./LeadBand";
import ProofStrip from "./ProofStrip";
import { leadLinks } from "@/lib/site";

const U = "/images/services/service-template";

export const galleryFilters = [
  { key: "idx", label: "IDX Integrated Website" },
  { key: "graphic", label: "Graphic Design" },
  { key: "software", label: "Custom Software Development" },
  { key: "video", label: "Video Editing" },
  { key: "marketing", label: "Digital marketing" },
];

export const galleryItems = [
  { cat: "idx", title: "IDX Integrated Website", img: `${U}/idx2-263x300.webp` },
  { cat: "idx", title: "IDX Integrated Website", img: `${U}/idx3-263x300.webp` },
  { cat: "idx", title: "IDX Integrated Website", img: `${U}/idx1-263x300.webp` },
  { cat: "graphic", title: "Graphic Design", img: `${U}/graphics-image-5-263x300.webp` },
  { cat: "graphic", title: "Graphic Design", img: `${U}/graphics-image-6-263x300.webp` },
  { cat: "software", title: "Custom Software Development", img: `${U}/sft1-263x300.webp` },
];

export type ServicePageData = {
  /** Service name as listed in lib/site `services`; preselects it in the enquiry form. */
  service: string;
  badge?: string;
  title: ReactNode;
  intro: string;
  heroCta?: { label: string; href: string };
  splitTitle: ReactNode;
  splitHtml?: string;
  splitImage?: string;
  features?: { icon: IconName; title: string; desc: string }[];
  ctaTitle: ReactNode;
  ctaText: string;
  moreServices?: string[];
};

/**
 * Shared layout of the "digital" service pages (Digital Marketing, Graphic Design, IDX,
 * Custom Software, Video Editing): centered hero, process/text + image, filterable portfolio,
 * grey CTA band, "More Services" slider.
 */
export default function ServiceTemplate({ d }: { d: ServicePageData }) {
  const more = d.moreServices ?? ["download-4.webp", "download.png", "download-1.png", "download-2.webp", "download-3.webp"].map((f) => `${U}/${f}`);
  return (
    <>
      <Section pad="py-20">
        <div className="mx-auto max-w-[1100px] px-5 text-center">
          {d.badge && (
            <Badge anim="fadeInLeft" icon="circle">
              {d.badge}
            </Badge>
          )}
          <Reveal anim="fadeInDown">
            <h1 className="hl pt-5 text-[42px] font-extrabold leading-[1.1] text-ink md:text-[66px] md:leading-[70px]">{d.title}</h1>
          </Reveal>
          <Reveal anim="fadeInUp">
            <Rich html={d.intro} className="mt-4 text-muted" />
          </Reveal>
          <Reveal anim="fadeInUp" className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href={leadLinks.quote(d.service)}>{d.heroCta?.label ?? "Get a Free Quote"}</Button>
          </Reveal>
          <ProofStrip items={["clients", "regions"]} className="stg-proof" />
        </div>
      </Section>

      <Section bg="none" className="bg-[linear-gradient(180deg,#F4F8FF_0%,#FFFFFF_100%)]" pad="pt-12 pb-20">
        <Container narrow>
          {d.features ? (
            <div className="pt-[50px]">
              <SectionTitle>{d.splitTitle}</SectionTitle>
              <div className="mt-6 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                {d.features.map((f, i) => (
                  <FeatureCard key={f.title + i} {...f} />
                ))}
              </div>
            </div>
          ) : (
          <div className="grid items-center gap-10 pt-[50px] lg:grid-cols-[1fr_511px]">
            <div className="px-0 md:px-5">
              <Reveal anim="fadeInDown">
                <h2 className="hl mb-4 text-[32px] font-extrabold leading-[45px] text-ink md:text-[40px]">{d.splitTitle}</h2>
              </Reveal>
              <Reveal anim="fadeInUp">
                <Rich html={d.splitHtml ?? ""} className="text-muted [&_h5]:mb-3 [&_h5]:text-[20px] [&_h5]:text-ink" />
              </Reveal>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={d.splitImage} alt="" className="h-auto w-full rounded-[10px]" />
          </div>
          )}
          <div className="pt-[100px]">
            <FilterGallery filters={galleryFilters} items={galleryItems} />
          </div>
        </Container>
      </Section>

      <LeadBand
        title={d.ctaTitle}
        text={d.ctaText}
        primary={{ label: "Get a Free Quote", href: leadLinks.quote(d.service) }}
        secondary={{ label: "See Our Work", href: "/work/" }}
        proofItems={["clients", "regions"]}
      />

      <Section>
        <Container>
          <SectionTitle>More Services</SectionTitle>
          <div className="mx-auto mt-6 max-w-[1100px]">
            <ImageCarousel perView={1} arrows images={more.map((src) => ({ src }))} imgClass="mx-auto h-auto w-full" />
          </div>
        </Container>
      </Section>
    </>
  );
}
