import type { Metadata } from "next";
import ServiceTemplate from "@/components/ServiceTemplate";

export const metadata: Metadata = { title: "Real Estate IDX Website Integration Services | STAGIFI" };
const U = "/images/services/idx";

export default function Page() {
  return (
    <ServiceTemplate
      d={{
        service: "Idx Website",
        badge: "Unlock the Power of Real Estate with an",
        title: (
          <>
            IDX-Integrated <span>Website </span>
          </>
        ),
        intro:
          "<p>Our IDX websites pull live data from the MLS, giving your visitors up-to-date property listings with accurate information about availability, pricing, and property details. Clients can easily search by neighborhood, price, property type, and more, ensuring they find the right home faster.</p>",
        heroCta: { label: "Get a Free Quote", href: "/contact/#enquiry" },
        splitTitle: "Features of Our IDX Websites",
        features: [
          { icon: "far-clone", title: "Real-Time MLS Listings", desc: "Our IDX websites pull live data from the MLS, giving your visitors up-to-date property listings with accurate information about availability, pricing, and property details." },
          { icon: "fas-eye", title: "Mobile-Friendly Design", desc: "Homes featuring staged 360° images are more likely to sell at or above the asking price, giving you an edge in the market." },
          { icon: "fas-globe", title: "Lead Capture & CRM Integration", desc: "Turn visitors into leads with customizable contact forms, property inquiries, and email alerts." },
          { icon: "far-clone", title: "Advanced Property Search Tools", desc: "Equip your site with advanced search tools, including filters for location, price range, square footage, and custom features." },
          { icon: "fas-eye", title: "Mobile-Friendly Design", desc: "All our IDX websites are designed to be fully responsive, ensuring a seamless browsing experience across desktops, tablets, and smartphones." },
          { icon: "fas-globe", title: "Featured Listings & Customizable Pages", desc: "Showcase your top properties with Featured Listings sections, highlight special properties, and promote open houses directly on your homepage." },
        ],
        ctaTitle: (
          <>
            Ready to Elevate Your <span>Real Estate Business? </span>
          </>
        ),
        ctaText: "Unlock the full potential of your real estate business with a professionally designed, IDX-integrated website.",
        moreServices: ["download.png", "download-1.png", "download-2.webp", "download-3.webp", "download-4.webp"].map((f) => `${U}/${f}`),
      }}
    />
  );
}
