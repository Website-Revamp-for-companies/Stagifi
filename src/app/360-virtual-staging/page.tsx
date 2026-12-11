import type { Metadata } from "next";
import { servicePrices } from "@/lib/site";
import LeadBand from "@/components/LeadBand";
import { leadLinks } from "@/lib/site";
import { FeatureGrid, PageHero, RoomShowcase, TestimonialsSection } from "@/components/sections";

export const metadata: Metadata = { title: "360 Virtual Staging Services for Real Estate | STAGIFI" };

const U = "/images/services/360-virtual-staging";

export default function Page() {
  return (
    <>
      <PageHero
        badge="See It Before It’s Real With"
        title={
          <>
            360° Home Staging That Buyers <span>Can Virtually Step Into </span>
          </>
        }
        extra={<div className="stg-price stg-price-left"><span className="stg-price-tag">{servicePrices["/360-virtual-staging/"].label}</span></div>}
        cta={{ label: "Place an Order", href: "/place-an-order/" }}
        image="/images/services/360-virtual-staging/photo-1600607687939-ce8a6c25118c-1.webp"
        imageAlt="360 virtual staging"
      />

      <FeatureGrid
        items={[
          { icon: "far-clone", title: "See it before they buy it", desc: "Our 3D home design modelers are here to make classic and realistic renders that can give buyers a real feel of what they are getting with 360° real estate virtual tours." },
          { icon: "fas-eye", title: "Sell faster with better visuals", desc: "Get top-notch visuals and roof designs for your home with 360° virtual staging to attract more buyers and quicker responses." },
          { icon: "fas-globe", title: "No heavy lifting needed", desc: "We do all the heavy lifting while you wait. No more furniture moving, just instant virtual room transformation is what you’ll get." },
          { icon: "far-check-square", title: "Cost Effective", desc: "We believe in cost-effective solutions and try to deliver the best offers without breaking the bank, starting from as low as 35.00 USD per image." },
          { icon: "fas-photo-video", title: "Perfect for MLS and IDX", desc: "We incorporate MLS listing that works everywhere on your IDX website for better engagement across all major real estate platforms to stay compliant." },
          { icon: "fas-laptop-code", title: "Styles for every space", desc: "We stage it to fit every home's style, be it modern or classic, so that the right buyers are drawn in with ease." },
        ]}
      />

      <RoomShowcase
        rooms={[
          {
            title: "Living area",
            price: "US$35.00",
            before: `${U}/bring-Before-0-990x1024.webp`,
            after: `${U}/bring-After-0.webp`,
            html: "<p>The minimalist living room is likely to be the first space that visitors are going to see and explore while doing 360 virtual tours for real estate. We make sure it has all the right things to attract the appropriate buyers and make an impression on them. Adding value to the living area like placing a beautiful sofa set with a center table and modern home decor works as an enhancement.</p><p>Helping buyers understand how the room makeover looks with contemporary decor will help them to imagine themselves living there.</p>",
          },
          {
            title: "Bedroom",
            price: "US$35.00",
            before: `${U}/bring-Before-1.webp`,
            after: `${U}/bring-After-1-990x1024.webp`,
            html: "<p>Bedroom staging is the most important as people tend to spend most of their time in there. A modern bed with a bedside table and eye-catching wall paintings making all the difference in beauty of the room.</p>",
          },
          {
            title: "Outdoors",
            price: "US$35.00",
            before: `${U}/bring-Before-2.webp`,
            after: `${U}/bring-After-2-990x1024.webp`,
            html: "<p>Great outside spaces are adored by buyers. We use 360° photorealistic rendering to transform vacant patios and backyards into welcoming areas with the right furnishings. It makes it easy for buyers to say, This is the one I want, by helping them picture weekend barbecues, warm bonfire evenings, and lazy Sunday mornings.</p>",
          },
          {
            title: "Kitchen",
            price: "US$35.00",
            before: `${U}/bring-Before-3.webp`,
            after: `${U}/bring-After-3-990x1024.webp`,
            html: "<p>The kitchen is the place where the whole family gathers and enjoys their meal time and makes memories. A fully furnished kitchen remodel can help the buyers picture what they are actually getting through our 360 virtual staging.</p>",
          },
          {
            title: "Different Styles",
            price: "US$35.00",
            before: `${U}/bring-Before-4.webp`,
            after: `${U}/bring-After-4-990x1024.webp`,
            html: "<p>At Stagifi, we offer styles for every type of property. We believe that any place can be transformed with just the right set of eyes. And we have that. Our 3D visualization modelers save thousands of dollars yearly by virtually staging the furniture and modern home decor in place without the hassle of real placement.</p><p>They digital declutter the old one and replace it with the new looking modern furniture makeover in 360 virtual looks that can be accessed from anywhere.</p>",
          },
        ]}
      />

      <TestimonialsSection />

      <LeadBand
        title={<>Get Stagifi-ed. Get Sold.</>}
        primary={{ label: "Place an Order", href: leadLinks.order }}
        secondary={{ label: "Ask a Question", href: leadLinks.quote("360 Virtual Staging") }}
        text="82% of buyers find it difficult to picture an empty space as a house. With 360° virtual staging, they won’t have to."
      />
    </>
  );
}
