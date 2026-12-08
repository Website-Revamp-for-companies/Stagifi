import type { Metadata } from "next";
import StagingTemplate from "@/components/StagingTemplate";
import { stagingFaq } from "@/lib/content";

export const metadata: Metadata = { title: "Virtual Staging & Decluttering - STAGIFI" };

const A = "https://res.cloudinary.com/dqy1khwtp/images/w_1024,h_504,c_scale/f_auto,q_auto/v1777409185/download-4/download-4.jpg";
const B = "https://res.cloudinary.com/dqy1khwtp/images/w_1024,h_504,c_scale/f_auto,q_auto/v1777409175/download-6/download-6.jpg";

export default function Page() {
  return (
    <StagingTemplate
      d={{
        hero: {
          title: (
            <>
              Virtual Staging <span>+ Decluttering </span>
            </>
          ),
          text: (
            <>
              <p>
                Buyers get overwhelmed by clutter settings and confused by an empty room. Neither does sell. That’s why we clean your space and virtually staged it to
                make your home look its absolute best without you lifting a single piece of furniture.
              </p>
              <p>We clean up the chaos and turn your listing into an instant favorite. Because a well-staged space is what gets buyers clicking, calling, and making offers.</p>
            </>
          ),
        },
        makeovers: [
          {
            title: "Staging A Living Room Transformation",
            image: A,
            html: "<p><strong>Before:</strong> The living room had a classic leather sofa with a wooden glassed center table and wall art giving the room a warm and aesthetic look with a traditional rug.</p><p><strong>After: </strong>The complete look has been virtually staged with a modern beige sofa set, black glass coffee table, and wall art to enhance the overall vibe of the place.</p>",
          },
          {
            title: "Serene Dining Room Remodel",
            image: B,
            html: "<p><strong>Before:</strong> The dining place has a vintage look with a traditional dining table placed in the center with a wooden chair on each side and a chandelier on the top.</p><p><strong>After: </strong>The whole dining area was virtually staged into a sleek-looking modern place with a center marble table, modern artwork, and gray walls for an open ambiance.</p>",
          },
          {
            title: "Basement Remodeling and Declutter",
            image: A,
            html: "<p><strong>Before: </strong>A massive TV set, heavy chairs, and out-of-date furniture made the basement look like a small and congested place with outdated decor.</p><p><strong>After: </strong>The whole basement renovation was done into a beautiful, comfortable, and functional living space by virtually staging it with contemporary decor, muted colors, neat shelves, and stylish decorations.</p>",
          },
          {
            title: "Basement Remodel Office Transformation",
            image: B,
            html: "<p><strong>Before:</strong> The basement office had an old feel with clutter, furniture, big lateral file cabinets, and outdated decor creating an unpleasant vibe of the place.</p><p><strong>After: </strong>The place got virtually staged into a modern look with an LED TV placed on the wall with red sofas, a wooden table, and a shelve creating a stylish, functional, and productive workspace.</p>",
          },
          {
            title: "Minimalist Living Room and Dining Room Makeover",
            image: A,
            html: "<p><strong>Before:</strong> The minimalist living room was too spacious with limited furniture, a blue sectional sofa set placed on the wooden floor with a side table lacking warmth and functionality for everyday living or entertaining.</p><p><strong>After: </strong>Beautifully staged to sell with a clean dining room remodel, abstract artwork, a comfortable white sofa, and subtle lighting to create a stylish, welcoming, and classy room.</p>",
          },
        ],
        steps: [
          { title: "Send Photos", desc: "Got listing pics? Upload them. We’ll digitally declutter and virtually staged the look into something buyers love." },
          { title: "We Stage", desc: "We remove clutter, stage necessary items, and cozy vibes to make your photos buyer ready." },
          { title: "You Approve", desc: "We send it over to you. Love it? Done. Need tweaks? We’ll do it." },
          { title: "Sell Faster", desc: "Attracts buyers and sells faster with your decluttered or virtual staged photos ready to be listed." },
        ],
        faq: stagingFaq.map((f, i) =>
          i === 1
            ? { ...f, q: "2. Can you virtually staged a room that’s full of clutter?" }
            : i === 3
            ? { ...f, a: f.a.replace("With pour help you", "With our help, you") }
            : f
        ),
        ctaText: "Messy and empty rooms don’t sell. It’s time to Stagifi your listing",
      }}
    />
  );
}
