import type { Metadata } from "next";
import { Container, Section, SectionTitle } from "@/components/ui";
import { ImageCarousel } from "@/components/Carousels";
import LeadBand from "@/components/LeadBand";
import { leadLinks } from "@/lib/site";
import { LivePreviewSection, PageHero, ProcessSection, TestimonialsSection } from "@/components/sections";
import ResponsiveImg from "@/components/Img";

export const metadata: Metadata = { title: "3D Architectural Visualization - STAGIFI" };

const C = "/images/services/3d-architectural-visualization";
const U = "/images/services/3d-architectural-visualization";

const steps = [
  { title: "Send It In", text: "Send us your details, what services you need, and when you want it to be completed. We’ll get back to you ASAP." },
  { title: "3D Modeling & Design", text: "Our 3D modeling artist designs your ideas with accuracy, detail, and precision. They make sure every angle and every inch is done right." },
  { title: "Rendering & Visualization", text: "Now, we make it render with realistic lighting, textures, and details that make it look like the real deal." },
  { title: "Final Tweaking", text: "Want tweaking? Consider it done. Because we’ll fine-tune it until it’s exactly how you want it. No settling." },
  { title: "Delivering It", text: "We’ll send it to you after making sure the final 3d architectural visualization are up to the industry’s mark and ready to sell." },
];

function Img({ src, className = "" }: { src: string; className?: string }) {
   
  return <ResponsiveImg src={src} alt="" className={`h-full w-full object-cover ${className}`} sizes="(max-width: 900px) 94vw, 50vw" />;
}

export default function Page() {
  return (
    <>
      <PageHero
        title={
          <>
            3D Architectural <span>Visualization</span>
          </>
        }
        html="<p>Blueprints and paper floorplans? They don’t sell. But a lifelike 3D render? That’s what realtors are after and for that reason, we come up with our wholesome 3D architectural visualization services. Be it Exterior rendering, Interior Rendering, or 3D Floor Plans, we render them all.</p>"
        cta={{ label: "Get a Free Quote", href: leadLinks.quote("3D Architectural Visualization") }}
        image={`${U}/3D_architectural_visualization_hero.webp`}
        imageAlt="3D architectural visualization"
      />

      <ProcessSection
        title="Get Your 3D Done in Just 5 Step"
        sub="We have 3D modeling experts on board who are prone to delivering excellence in every project they work on in just 5 steps."
        steps={steps}
      />

      <LivePreviewSection src="/virtual-tour/3882-s-martin-luther-king-drive/index.html" />

      <Section id="exteriorrenders">
        <Container>
          <SectionTitle lh="leading-[40px]">Exterior Renders</SectionTitle>
          <div className="mx-auto grid max-w-[1260px] gap-5 pt-5 md:grid-cols-2">
            <div className="grid gap-5">
              <Img src={`${C}/er1.webp`} />
              <Img src={`${C}/er2.webp`} />
            </div>
            <Img src={`${C}/er3.webp`} />
          </div>
        </Container>
      </Section>

      <Section bg="soft3" id="interiorrenders">
        <Container>
          <SectionTitle lh="leading-[40px]">Interior Renders</SectionTitle>
          <div className="mx-auto grid max-w-[1380px] items-stretch gap-5 pt-5 md:grid-cols-[447fr_402fr_447fr]">
            <Img src={`${C}/ir1_21501adbe.webp`} />
            <div className="grid gap-5">
              <Img src={`${C}/LivingRoomCam21.jpg`} />
              <Img src={`${U}/ir3.webp`} />
            </div>
            <Img src={`${U}/ir4-1.webp`} />
          </div>
        </Container>
      </Section>

      <Section id="floorplans">
        <Container>
          <SectionTitle lh="leading-[40px]">Floor Plans</SectionTitle>
          <div className="mx-auto max-w-[1380px] pt-5">
            <ImageCarousel
              perView={3}
              dots
              space={20}
              imgClass="w-full h-auto"
              images={["fp1", "fp4", "fp3", "fp2"].map((f) => ({ src: `${U}/${f}.webp`, alt: "3D floor plan" }))}
            />
          </div>
        </Container>
      </Section>

      <TestimonialsSection />

      <LeadBand
        title={<>See it before it is built.</>}
        primary={{ label: "Get a Free Quote", href: leadLinks.quote("3D Architectural Visualization") }}
        secondary={{ label: "See 3D Work", href: "/work/3d-immersive-portfolio/" }}
        proofItems={["clients", "regions"]}
        text="Why wait for construction when you can see it now? Get Stagifi-ed today with Photorealistic Rendering!"
      />
    </>
  );
}
