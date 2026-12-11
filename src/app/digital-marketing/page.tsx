import type { Metadata } from "next";
import ServiceTemplate from "@/components/ServiceTemplate";

export const metadata: Metadata = { title: "Digital Marketing Services & Growth Strategies | STAGIFI" };

export default function Page() {
  return (
    <ServiceTemplate
      d={{
        service: "Digital Marketing",
        title: (
          <>
            Digital <span>Marketing</span>
          </>
        ),
        intro:
          "<p>With our Digital Marketing services, we help your business thrive in the online landscape. Our tailored strategies include SEO, PPC, social media marketing, content creation, and email campaigns—all designed to increase brand awareness, drive traffic, and convert visitors into customers.</p><p>Whether you’re looking to build an online presence from scratch or enhance your existing efforts, we create dynamic marketing plans that deliver measurable results.</p>",
        splitTitle: "Drive Traffic, Build Engagement, and Boost Sales",
        splitHtml:
          "<h5><strong>Our Process</strong></h5><ol><li><b>Initial Consultation &amp; Goal Setting:</b> We begin by assessing your current digital presence and defining your marketing objectives.</li><li><b>Strategy Development:</b> Our team crafts a custom digital marketing plan, including SEO, PPC, social media, content marketing, and email campaigns tailored to your target audience.</li><li><b>Campaign Execution:</b> We launch your campaigns across various channels, consistently monitoring performance and making adjustments for optimal results.</li><li><b>Reporting &amp; Analysis:</b> Regular reporting keeps you informed on key metrics, including website traffic, engagement rates, and conversion rates, helping you see the impact of our efforts.</li><li><b>Ongoing Optimization:</b> We continually refine and optimize your campaigns based on performance data to ensure sustained growth and increased ROI.</li></ol><p><strong>Whether you’re building an online presence from scratch or refining your digital strategy, we deliver measurable results that align with your business goals.</strong></p>",
        splitImage: "/images/services/digital-marketing/digital-marketing-second-sec-995x1024.webp",
        ctaTitle: (
          <>
            Maximize Your <span>Online Presence and Grow</span>
          </>
        ),
        ctaText:
          "Fuel your business with digital marketing strategies that deliver real results. From SEO to social media, we create campaigns that boost visibility, engage your audience, and drive conversions..",
      }}
    />
  );
}
