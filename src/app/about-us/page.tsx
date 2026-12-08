import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { Badge, Button, Container, IconBox, Rich, Section, SectionTitle } from "@/components/ui";
import type { IconName } from "@/components/icons";

export const metadata: Metadata = {
  title: "About Us | Expert 3D Visualization Services | STAGIFI",
  description:
    "At Stagifi, we are all about digital. From redefining the real estate game to handling customized software solutions, we do it all with passion and full",
};

const IMG = "https://res.cloudinary.com/dqy1khwtp/images";

const whatWeDo = [
  { t: "Virtual Staging", d: "We stage furniture in empty spaces to make it ready for online property listing." },
  { t: "Decluttering", d: "We remove the distractions so buyers can have more open space to look at and less clutter to deal with." },
  { t: "Virtual Renovation", d: "Taking outdated spaces, and digitally reimagining them to show buyers what’s possible with zero demolition." },
  { t: "3d Architectural Visualization", d: "3D visuals that help clients imagine the final product before it’s even built." },
];

const why: { icon: IconName; t: string; d: string }[] = [
  { icon: "far-clone", t: "Photorealistic Rendering", d: "Our ultra-realistic renders make buyers feel like they’re already home." },
  { icon: "fas-eye", t: "Fast & Effective", d: "Real estate moves fast and we stage even faster. We deliver high-quality renders that close deals." },
  { icon: "fas-globe", t: "Pocket Friendly", d: "Get high-end renders on your own budget without breaking the bank." },
  { icon: "fas-globe", t: "Tailored to Sell", d: "We tailor each and every project with accuracy and precision to maximize your listing appeals." },
];

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <Section pad="py-20">
        <Container narrow className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Reveal anim="fadeInLeft">
              <h1 className="hl max-w-[85%] pt-[30px] text-[42px] font-extrabold leading-[1.1] text-ink md:text-[66px] md:leading-[70px]">
                About <span>Us</span>
              </h1>
            </Reveal>
            <Reveal anim="fadeInRight">
              <Rich
                className="my-[25px] max-w-[95%] text-muted"
                html="<p>At Stagifi, we are all about digital. From redefining the real estate game to handling customized software solutions, we do it all with passion and full potential. When we talk about real estate we mean virtual staging, next-level 3D architectural visualization, and 360° virtual tours to high impact graphic design, IDX-powered websites, custom software solutions, and marketing that sells. We’re the sidekick for realtors, designers, and businesses looking to make an impression that impresses. Because with us, properties get the spotlight they deserve.</p>"
              />
            </Reveal>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${IMG}/w_2048,h_1264,c_scale/f_auto,q_auto/v1777411015/about3/about3.webp`}
            alt="Stagifi team at work"
            className="h-auto w-full rounded-[20px] shadow-[0_0_10px_0_#DDEDFE]"
          />
        </Container>
      </Section>

      {/* WHO WE ARE */}
      <Section bg="gradient">
        <Container narrow className="grid items-center gap-10 pt-[10px] lg:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${IMG}/w_2048,h_1264,c_scale/f_auto,q_auto/v1777411006/about2/about2.webp`}
            alt="Virtually staged living room"
            className="h-auto w-full rounded-[20px] shadow-[0_0_10px_0_#DDEDFE]"
          />
          <div>
            <Badge center={false}>About Stagifi</Badge>
            <Reveal anim="fadeInDown">
              <h2 className="hl my-[15px] text-[32px] font-extrabold leading-[1.25] text-ink md:text-[40px] md:leading-[50px]">
                Who <span>We Are</span>
              </h2>
            </Reveal>
            <Reveal anim="fadeInUp">
              <p className="text-muted">
                We are the team that makes people stop and stare. At Stagifi, we believe in innovation and always try to deliver quality. By blending creativity and
                modern-day technology, we transform how properties are marketed and listed. We take empty, lifeless spaces and fix them with scroll-stopping designs
                that make listings impossible to ignore.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* WHAT WE DO */}
      <Section>
        <Container>
          <SectionTitle maxW="max-w-[500px]" lh="leading-[40px]" sub="We offer a range of services to meet your property marketing needs, including:">
            What We Do
          </SectionTitle>
          <div className="mx-auto grid max-w-[1400px] gap-10 pt-[30px] sm:grid-cols-2 lg:grid-cols-4">
            {whatWeDo.map((w, i) => (
              <Reveal key={w.t} anim="fadeInLeft" delay={500 + i * 100}>
                <IconBox icon="fas-house-damage" variant="solid" title={w.t} desc={w.d} />
              </Reveal>
            ))}
          </div>
          <Reveal anim="fadeInUp" className="mx-auto max-w-[700px] pt-5 text-center">
            <p className="text-muted">The dedication we have at Stagifi can be seen in every project we take up.</p>
          </Reveal>
        </Container>
      </Section>

      {/* WHY CHOOSE */}
      <Section bg="soft2">
        <Container>
          <Badge>Complete Solutions</Badge>
          <SectionTitle className="mt-[10px] max-w-[550px]" lh="leading-[40px]">
            Why Choose Stagifi?
          </SectionTitle>
          <div className="mx-auto mt-5 grid max-w-[1400px] gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w) => (
              <Reveal key={w.t} anim="fadeInUp" delay={500}>
                <div className="h-full rounded-[10px] bg-white p-[25px] shadow-[0_0_10px_0_#DDEDFE]">
                  <IconBox icon={w.icon} title={w.t} desc={w.d} align="left" size="sm" gap="gap-[5px]" />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* VISION + COMMITMENT */}
      <Section pad="pt-12 pb-20">
        <Container narrow>
          <div className="grid items-center gap-10 pt-[10px] lg:grid-cols-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${IMG}/w_933,h_1024,c_scale/f_auto,q_auto/v1777410997/about1/about1.webp`} alt="" className="h-auto w-full rounded-[10px]" />
            <div className="px-5">
              <Reveal anim="fadeInDown">
                <h2 className="mb-4 text-[32px] font-extrabold leading-[45px] text-ink md:text-[40px]">Our vision</h2>
              </Reveal>
              <Reveal anim="fadeInUp">
                <Rich
                  className="text-muted"
                  html="<p>Our vision goes beyond just virtual staging. At Stagifi, we have a team of 3D artists who are passionate about what they do. They strive to deliver excellence with affordable services. Placing the furniture and renovating the whole place is a real hassle and for that reason, we have come up with our full package of virtual staging services. Designed just to meet the needs of everyday realtors and save up their expenses of real placement and renovation.</p>"
                />
              </Reveal>
            </div>
          </div>
          <div className="grid items-center gap-10 pt-[50px] lg:grid-cols-2">
            <div className="px-5">
              <Reveal anim="fadeInDown">
                <h2 className="mb-4 text-[32px] font-extrabold leading-[45px] text-ink md:text-[40px]">Our Commitment</h2>
              </Reveal>
              <Reveal anim="fadeInUp">
                <Rich
                  className="text-muted"
                  html="<p>At Stagifi, we go by a thing called All In and we don’t believe in leaving things halfway. We commit to delivering the best every time and make sure your renders don’t just look good but sell and sell fast. Be it building, selling, or marketing, we’ve got your back. Because when your success is on the line, so is ours.</p>"
                />
              </Reveal>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${IMG}/w_936,h_1024,c_scale/f_auto,q_auto/v1777410988/about4/about4.webp`} alt="" className="h-auto w-full rounded-[10px]" />
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section bg="soft">
        <Container>
          <SectionTitle maxW="max-w-[1100px]" sub="We digitally renovate and redesign spaces so buyers can actually see what a home could be!">
            Get Stagifi-ed. <span>Advanced Get Sold.</span>
          </SectionTitle>
          <div className="mt-5 flex justify-center">
            <Button href="/contact-us/">Get Started</Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
