import type { Metadata } from "next";
import StagingTemplate from "@/components/StagingTemplate";

/** This page's images, in public/images/services/virtual-staging/. */
const up = (f: string) => `/images/services/virtual-staging/${f}`;
import { stagingFaq } from "@/lib/content";
import { servicePrices } from "@/lib/site";

export const metadata: Metadata = { title: "Virtual Staging - STAGIFI" };

export default function Page() {
  return (
    <StagingTemplate
      price={servicePrices["/virtual-staging/"]}
      d={{
        hero: {
          title: (
            <>
              Virtual <span>Staging </span>
            </>
          ),
          text: "Selling a home with empty or outdated rooms is a tough sell. Buyers scroll fast if it’s not appealing. That’s where virtual staging helps. We do virtual furniture staging, modern home decor, and a vibe that grabs the scroller’s attention. No large spending plans. Just a simple, clever, and effective method to make listings stand out and speed up the selling process. Because good looks get offers.",
          images: [up("VS-hero.webp"), up("VS-hero-before.webp")],
        },
        makeovers: [
          {
            title: "Living Room Makeover",
            before: up("swipe1before.webp"),
            after: up("swipe1after.webp"),
            html: "<p><strong>Before: </strong>It was hard to imagine the minimalist living room and bedroom area as a comfortable living space because it was large and lacked warmth and practicality.</p><p><strong>After: </strong>Now, a virtually staged room featuring modern sectional sofas, living room makeover, and modern home decor creating a practical, welcoming space ideal for hosting and relaxing.</p>",
          },
          {
            title: "Children’s Room Makeover",
            before: up("swipe2before.webp"),
            after: up("swipe2After.webp"),
            html: "<p><strong>Before: </strong>It was difficult to picture the vacant room as a children’s room because it lacked warmth, appeal, and functionality despite having white walls and hardwood floors.</p><p><strong>After: </strong>It was virtually staged to create a comfortable room makeover with a warm, welcoming, and practical children’s bedroom with a bunk bed, modern home decor, and limited illumination.</p>",
          },
          {
            title: "Open Space Transformation",
            before: up("swipe3before.webp"),
            after: up("swipe3After.webp"),
            html: "<p><strong>Before: </strong>It was difficult to see the possibilities of the open living and dining area as it lacked modern home decor and furniture makeover, despite having hardwood floors and chandeliers.<br><br><strong>After: </strong>A sleek dining room remodel, modern sofa and stylish armchairs are virtually staged in the room to create a warm, sophisticated, versatile living and entertaining area.</p>",
          },
          {
            title: "Living Room Makeover",
            before: up("swipe4Before.webp"),
            after: up("swipe4After.webp"),
            html: "<p><strong>Before:</strong> It was difficult to see the open-concept minimalist living room full potential because it lacked trendy furnishings and modern home decor despite having modern finishes and natural light.<br><br><strong>After:</strong> With a fashionable coffee table, a comfortable dining room makeover, and a stylish sofa set, the house is virtually staged to create an updated and elegant look.</p>",
          },
          {
            title: "Cozy Bedroom Makeover",
            before: up("swipe5Before.webp"),
            after: up("swipe5After.webp"),
            html: "<p><strong>Before:</strong> The room was empty with a hard floor and fine wall color with windows on them making it unwelcoming because it was lacking furniture makeover and modern home décor.</p><p><strong>After: </strong>We virtually staged it with a comfortable cozy bedroom makeover, stylish nightstands on a side table with trendy artwork on walls, and dim lighting to create a classy, warm, and pleasant room to see.</p>",
          },
        ],
        portfolio: [1, 2, 3, 4, 5, 6].map((n) => ({ before: up(`vsm${n}-before.webp`), after: up(`vsm${n}-after.webp`) })),
        steps: [
          { title: "Send Photos", desc: "Got listing pics? Upload them. We’ll virtually staged the look into something buyers love." },
          { title: "We Stage", desc: "We add furniture, perfect lighting, cozy vibes to make your photos buyer ready." },
          { title: "You Approve", desc: "We send it over to you. Love it? Done. Need tweaks? We’ll do it." },
          { title: "Sell Faster", desc: "Attracts buyers and sells faster with your virtually staged photos ready to be listed." },
        ],
        faq: stagingFaq,
        ctaText: "Because empty rooms don’t sell, that’s why we virtually stage them!",
      }}
    />
  );
}
