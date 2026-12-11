import type { ReactNode } from "react";
import Reveal from "./Reveal";
import { Badge, Button, Container, FeatureCard, IconBox, Rich, Section, SectionTitle } from "./ui";
import BeforeAfter from "./BeforeAfter";
import type { IconName } from "./icons";
import { TestimonialCarousel } from "./Carousels";
import LivePreview from "./LivePreview";

/** Inner-page hero: 66px/800 H1 with blue span, paragraph, optional CTA, image on the right. */
export function PageHero({
  title,
  html,
  cta,
  image,
  imageAlt = "",
  imageClass = "rounded-[20px]",
  imageShadow = true,
  textAnim = "fadeInLeft",
  imageAnim = "fadeInRight",
  extra,
  badge,
}: {
  badge?: string;
  title: ReactNode;
  html?: string;
  cta?: { label: string; href: string };
  image?: string;
  imageAlt?: string;
  imageClass?: string;
  imageShadow?: boolean;
  textAnim?: "fadeInLeft" | "fadeInRight" | "fadeInUp";
  imageAnim?: "fadeInRight" | "fadeInLeft" | "fadeInUp" | undefined;
  extra?: ReactNode;
}) {
  return (
    <Section pad="py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          {badge && (
            <Badge center={false} anim="fadeInLeft" icon="circle">
              {badge}
            </Badge>
          )}
          <Reveal anim="fadeInDown">
            <h1 className="hl max-w-[95%] pt-5 text-[42px] font-extrabold leading-[1.1] text-ink md:text-[66px] md:leading-[70px]">{title}</h1>
          </Reveal>
          {html && (
            <Reveal anim={textAnim}>
              <Rich html={html} className="my-[25px] max-w-[95%] text-muted" />
            </Reveal>
          )}
          {extra}
          {cta && (
            <Reveal anim="fadeInUp" className="mt-2">
              <Button href={cta.href}>{cta.label}</Button>
            </Reveal>
          )}
        </div>
        {image && (
          <Reveal anim={imageAnim ?? "fadeIn"}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image}
              alt={imageAlt}
              className={`h-auto w-full ${imageClass} ${imageShadow ? "shadow-[0_0_10px_0_#DDEDFE]" : ""}`}
            />
          </Reveal>
        )}
      </Container>
    </Section>
  );
}

/** "Client Stories / What Our Clients Say" band with the testimonial carousel. */
export function TestimonialsSection({ bg = "gradient" as const }: { bg?: "gradient" | "white" | "soft" }) {
  return (
    <Section bg={bg}>
      <Container>
        <Badge>Client Stories</Badge>
        <SectionTitle className="mt-[10px]" sub="Real feedback from real estate professionals who trust Stagifi">
          What Our Clients Say
        </SectionTitle>
        <div className="mx-auto mt-6 max-w-[1400px]">
          <TestimonialCarousel />
        </div>
      </Container>
    </Section>
  );
}

/** Closing call-to-action band (grey #F8F8F8). */
export function CtaSection({
  title,
  text,
  cta = { label: "Get Started", href: "/contact/#enquiry" },
  bg = "soft",
}: {
  title: ReactNode;
  text: ReactNode;
  cta?: { label: string; href: string };
  bg?: "soft" | "white" | "soft2";
}) {
  return (
    <Section bg={bg}>
      <Container>
        <SectionTitle maxW="max-w-[1100px]" sub={text}>
          {title}
        </SectionTitle>
        <div className="mt-5 flex justify-center">
          <Button href={cta.href}>{cta.label}</Button>
        </div>
      </Container>
    </Section>
  );
}

/** Vertical 5-step process timeline with pulsing numbered nodes. */
export function ProcessSection({
  title,
  sub,
  steps,
  bg = "gradient2",
}: {
  title: ReactNode;
  sub?: ReactNode;
  steps: { title: string; text: string }[];
  bg?: "gradient2" | "gradient" | "white" | "soft3";
}) {
  return (
    <Section bg={bg}>
      <Container>
        <SectionTitle maxW="max-w-[1100px]" lh="leading-[40px]" sub={sub}>
          {title}
        </SectionTitle>
        <div className="mx-auto mt-[70px] max-w-[1400px]">
          <div className="process-timeline">
            {steps.map((s, i) => (
              <div key={s.title} className={`process-step ${i % 2 ? "left" : ""}`}>
                <div className="process-icon">{String(i + 1).padStart(2, "0")}</div>
                <div className="process-content">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

/** "Live Preview" band with a click-to-activate iframe (virtual tour). */
export function LivePreviewSection({ src, bg = "soft3", title = "Live Preview" }: { src: string; bg?: "soft3" | "white" | "soft"; title?: string }) {
  return (
    <Section bg={bg}>
      <Container>
        <SectionTitle lh="leading-[40px]">{title}</SectionTitle>
        <LivePreview src={src} />
      </Container>
    </Section>
  );
}

/** Two-column text block (heading + rich text) next to an image. */
export function SplitBlock({
  title,
  html,
  image,
  reverse = false,
  badge,
  imgClass = "rounded-[10px]",
  children,
}: {
  title: ReactNode;
  html?: string;
  image: string;
  reverse?: boolean;
  badge?: string;
  imgClass?: string;
  children?: ReactNode;
}) {
  return (
    <div className={`grid items-center gap-10 lg:grid-cols-2`}>
      <div className={reverse ? "lg:order-2" : ""}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt="" className={`h-auto w-full ${imgClass}`} />
      </div>
      <div>
        {badge && <Badge center={false}>{badge}</Badge>}
        <Reveal anim="fadeInDown">
          <h2 className="hl mt-[15px] text-[32px] font-extrabold leading-[45px] text-ink md:text-[40px]">{title}</h2>
        </Reveal>
        {html && (
          <Reveal anim="fadeInUp">
            <Rich html={html} className="mt-4 text-muted" />
          </Reveal>
        )}
        {children}
      </div>
    </div>
  );
}

/** Room showcase row used on staging service pages: before/after photo pair + title, price, copy. Alternates sides. */
export function RoomShowcase({
  rooms,
  priceSuffix = "Per Image",
}: {
  rooms: { title: string; price?: string; html: string; before: string; after: string }[];
  priceSuffix?: string;
}) {
  return (
    <Section pad="pt-12 pb-20">
      <Container narrow>
        {rooms.map((r, i) => {
          const pics = (
            <div className="grid grid-cols-2 gap-5 pt-[10px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={r.before} alt={`${r.title} before`} loading="lazy" className="aspect-[365/378] w-full rounded-[10px] object-cover" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={r.after} alt={`${r.title} after`} loading="lazy" className="aspect-[365/378] w-full rounded-[10px] object-cover" />
            </div>
          );
          const text = (
            <div className="px-0 md:px-5">
              <Reveal anim="fadeInDown">
                <h2 className="text-[32px] font-extrabold leading-[45px] text-ink md:text-[40px]">{r.title}</h2>
              </Reveal>
              {r.price && (
                <Reveal anim="fadeInUp">
                  <p className="mb-2 mt-1 text-primary-2">
                    {r.price} {priceSuffix}
                  </p>
                </Reveal>
              )}
              <Reveal anim="fadeInUp">
                <Rich html={r.html} className="text-muted" />
              </Reveal>
            </div>
          );
          return (
            <div key={r.title} className={`grid items-center gap-10 lg:grid-cols-2 ${i === 0 ? "pt-[10px]" : "pt-[50px]"}`}>
              {i % 2 === 0 ? (
                <>
                  {pics}
                  {text}
                </>
              ) : (
                <>
                  <div className="order-2 lg:order-1">{text}</div>
                  <div className="order-1 lg:order-2">{pics}</div>
                </>
              )}
            </div>
          );
        })}
      </Container>
    </Section>
  );
}

/** 3 + 3 grid of white feature cards (icon tile, title, description). */
export function FeatureGrid({ items, bg = "soft2", cols = 3 }: { items: { icon: IconName; title: string; desc: string }[]; bg?: "soft2" | "white" | "soft"; cols?: 3 | 4 }) {
  return (
    <Section bg={bg}>
      <div className={`mx-auto grid max-w-[1400px] gap-10 px-5 sm:grid-cols-2 ${cols === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
        {items.map((it) => (
          <FeatureCard key={it.title} {...it} />
        ))}
      </div>
    </Section>
  );
}

/** "How We Do It": 4 steps in a row joined by thin dividers (staging service pages). */
export function StepsRow({
  title = "How We Do It",
  steps,
  bg = "soft",
}: {
  title?: string;
  steps: { title: string; desc: string }[];
  bg?: "soft" | "white";
}) {
  return (
    <Section bg={bg} className="!bg-[#fafafa]">
      <Container>
        <SectionTitle lh="leading-[40px]">{title}</SectionTitle>
        <div className="mx-auto grid max-w-[1400px] gap-10 pt-[30px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {steps.map((s, i) => (
            <div key={s.title} className="relative">
              {i < steps.length - 1 && (
                <Reveal anim="fadeIn" delay={1000} className="absolute left-[calc(50%+40px)] top-[33px] hidden w-[calc(100%-60px)] lg:block">
                  <span className="block h-px w-full bg-[#dfe3ea]" />
                </Reveal>
              )}
              <Reveal anim="fadeInLeft" delay={500 + i * 100}>
                <IconBox
                  icon="fas-house-damage"
                  variant="solid"
                  title={
                    <>
                      <span className="block text-[15px] font-bold leading-6 text-primary">Step {i + 1}</span>
                      {s.title}
                    </>
                  }
                  desc={s.desc}
                />
              </Reveal>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/** Before/after story rows: heading + Before/After copy beside an interactive slider, alternating. */
export function MakeoverRows({ title, rows }: { title: string; rows: { title: string; html: string; before?: string; after?: string; image?: string }[] }) {
  return (
    <Section bg="none" className="bg-[linear-gradient(180deg,#F4F8FF_0%,#FFFFFF_100%)]" pad="pt-12 pb-20">
      <Container narrow>
        <Reveal anim="fadeInDown">
          <h2 className="pt-5 text-center text-[36px] font-extrabold leading-[1.3] text-ink md:text-[50px] md:leading-[70px]">{title}</h2>
        </Reveal>
        {rows.map((r, i) => {
          const text = (
            <div className="px-0 md:px-5">
              <Reveal anim="fadeInDown">
                <h3 className="mb-4 text-[32px] font-extrabold leading-[45px] text-ink md:text-[40px]">{r.title}</h3>
              </Reveal>
              <Reveal anim="fadeInUp">
                <Rich html={r.html} className="text-muted" />
              </Reveal>
            </div>
          );
          const slider = r.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={r.image} alt={r.title} loading="lazy" className="h-auto w-full rounded-[20px]" />
          ) : (
            <BeforeAfterBox before={r.before!} after={r.after!} />
          );
          return (
            <div key={r.title + i} className="grid items-center gap-10 pt-[50px] lg:grid-cols-2">
              {i % 2 === 0 ? (
                <>
                  {text}
                  {slider}
                </>
              ) : (
                <>
                  <div className="order-2 lg:order-1">{slider}</div>
                  <div className="order-1 lg:order-2">{text}</div>
                </>
              )}
            </div>
          );
        })}
      </Container>
    </Section>
  );
}

function BeforeAfterBox({ before, after }: { before: string; after: string }) {
  return <BeforeAfter before={before} after={after} className="aspect-[3/2] rounded-[20px]" />;
}
