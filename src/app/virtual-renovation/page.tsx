import type { Metadata } from "next";
import StagingTemplate from "@/components/StagingTemplate";

/** This page's images, in public/images/services/virtual-renovation/. */
const up = (f: string) => `/images/services/virtual-renovation/${f}`;
import { servicePrices } from "@/lib/site";

export const metadata: Metadata = { title: "Virtual Renovation - STAGIFI" };

const A = "/images/services/virtual-renovation/download-4.webp";
const B = "/images/services/virtual-renovation/download-6.webp";

export default function Page() {
  return (
    <StagingTemplate
      price={servicePrices["/virtual-renovation/"]}
      d={{
        hero: {
          title: (
            <>
              Virtual <span>Renovation </span>
            </>
          ),
          text: "Wanna do the total home renovation but don’t want to spend too much? You’ve come to the right place. We have an extensive team of 3D modeling stagers who are experts in virtually renovating homes into something that people will have a look at and love. We work on every type of space, be it a bedroom renovation, basement renovation, kitchen renovation, living room renovation, or any other place that needs a digital makeover.",
          images: [up("vr-hero-before-1.webp"), up("VR-hero-1.webp")],
        },
        makeovers: [
          {
            title: "Affordable & Stylish Room Transformation",
            image: A,
            html: "<p><strong>Before:</strong> The bedroom was empty with peeling paint from the walls, damaged floors, old curtains, and an old fireplace giving an overall spooky and unpleasant look to the place.</p><p><strong>After: </strong>The whole room is done with virtual renovation with a modern vibe, sleek furniture, modern home decor, and a new fireplace with an LED on the top, creating an elegant, cozy, and inviting space with bright windows.</p>",
          },
          {
            title: "Cozy & Modern Basement Remodel",
            image: B,
            html: "<p><strong>Before: </strong>The place was cluttered with too much mess and felt small, dark, and congested due to old and bulky furniture with stored goods and an unused pool table placed in the center.</p><p><strong>After: </strong>Now, it’s completely renovated into a cozy space with a TV placed on a wall, a nice sofa set, a center, and side tables with modern home decor.</p>",
          },
          {
            title: "Revived & Welcoming Backyard",
            image: A,
            html: "<p><strong>Before: </strong>Debris, rough terrain, and closed windows caused the backyard to feel poorly utilized and less appealing from the outside.</p><p><strong>After: </strong>Virtually renovated with restored windows, a concrete walkway, and green grass, creating a tidy, welcoming space ideal for entertainment and lounging.</p>",
          },
          {
            title: "Modern Living Room Makeover",
            image: B,
            html: "<p><strong>Before:</strong> The minimalist living room was filled with unnecessary discard furniture and unfinished walls, making the space feel small, disorganized, and in need of renovation.</p><p><strong>After:</strong> Virtually renovated in a nice and clean space with changed wall color and sleek wooden flooring making an impression of a newly renovated place.</p>",
          },
          {
            title: "Modern & Functional Kitchen Remodel",
            image: A,
            html: "<p><strong>Before: </strong>The kitchen renovations were unfinished and non-functional because it was still under construction and had exposed wiring, missing appliances, and unpainted cabinets, making it unpleasant to look at.</p><p><strong>After: </strong>Complete kitchen remodel with warm wood floors, polished worktops, stainless steel appliances, and bright lighting to create an appealing and welcoming area for hosting and cooking.</p>",
          },
        ],
        portfolio: [1, 2, 3, 4, 5, 6].map((n) => ({ before: up(`vsm${n}-before.webp`), after: up(`vsm${n}-after.webp`) })),
        stepsTitle: "How Virtual Home Renovation Works",
        steps: [
          { title: "Click", desc: "Start by clicking to begin the quick and easy virtual renovation process." },
          { title: "Upload", desc: "Upload a picture of your room, and let our team get to work instantly." },
          { title: "Pay", desc: "Securely complete your payment to finalize your virtual renovation request." },
          { title: "Recieve", desc: "Receive your virtually staged photos within 1-2 days, ready to impress!" },
        ],
        faq: [
          {
            q: "1. How does virtual renovation work?",
            a: "<p>Just get in touch with our 3D stagers and send in your details. Tell them what you want to get virtually renovated. Click pictures, send them to us, and give us details. We’ll renovate your desired space with advanced 3D rendering by changing floors, walls, furniture, lighting, and even layouts. It gives buyers a real feel of what the place <strong>could</strong> look like, without actual home renovations.</p>",
          },
          {
            q: "2. Can I request specific changes for my space?",
            a: "<p>Yes, you can. Just send in your details and let our 3D home design modelers do their things. They will exactly execute the job as per your instructions. Be it your living room renovation, bedroom renovation, bathroom renovation, basement renovation, kitchen renovation, or backyard, they virtually renovate it all.</p>",
          },
          {
            q: "3. Will buyers know it’s a virtual renovation?",
            a: "<p>Nope, they won’t gonna know about it. The team at Stagifi are skilled experts and try to make things look as real as possible. But we still recommend that you disclose it while listing it on any platform, so the people will know.</p>",
          },
          {
            q: "4. What do I need to provide for a virtual renovation?",
            a: "<p>To begin your virtual renovation, we need</p><p>• Excellent images of the area or 3D floor plans.<br>• Specify desired changes<br>• Inspiration photos for a specific style.<br>• tell us about any essential elements that should remain unchanged.</p><p>Our 3D stagers will start working as soon as we have this!</p>",
          },
        ],
        ctaText: (
          <>
            Got strict budget constraints? Get it virtually renovated with our 3D stagers!
            <br />
            Because messy rooms don’t sell that’s why we decluttered them!
          </>
        ),
      }}
    />
  );
}
