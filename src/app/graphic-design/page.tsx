import type { Metadata } from "next";
import ServiceTemplate from "@/components/ServiceTemplate";

export const metadata: Metadata = { title: "Professional Graphic Design & Branding Services | STAGIFI" };
const U = "/images/services/graphic-design";

export default function Page() {
  return (
    <ServiceTemplate
      d={{
        service: "Graphic Design",
        title: (
          <>
            Graphic <span>Design </span>
          </>
        ),
        intro:
          "<p>Our Graphic Design service brings your brand’s vision to life with stunning, professional visuals. From eye-catching logos and impactful marketing materials to sophisticated website layouts and social media graphics, we tailor each design to match your unique identity and goals.</p><p>Whether you’re launching a new brand or refreshing your current look, our creative team ensures your visuals stand out and communicate your message effectively.</p>",
        splitTitle: "Creative That Captivates",
        splitHtml:
          "<h5><strong>Our Process</strong></h5><ol><li><b>Discovery &amp; Consultation:</b> We start by understanding your brand, audience, and goals through a detailed consultation.</li><li><b>2. Concept Development:</b> Our creative team brainstorms and sketches initial concepts, presenting you with multiple design directions.</li><li><b>Refinement: </b>Based on your feedback, we refine the selected design to ensure it aligns with your vision.</li><li><b>Final Design &amp; Delivery: </b>Once the design is perfected, we deliver high-quality files optimized for print, digital use, or any other format you need.</li></ol><p><strong>Whether launching a new brand or refreshing your current one, we help your visuals stand out and communicate your message effectively.</strong></p>",
        splitImage: `${U}/graphics-page-second-995x1024.webp`,
        ctaTitle: (
          <>
            Designs That Define <span>Your Brand</span>
          </>
        ),
        ctaText:
          "From concept to creation, our graphic design services bring your brand’s vision to life with eye-catching visuals that make a lasting impression. Elevate your identity with designs tailored to your unique style.",
        moreServices: ["download.png", "download-1.png", "download-2.webp", "download-3.webp", "download-4.webp"].map((f) => `${U}/${f}`),
      }}
    />
  );
}
