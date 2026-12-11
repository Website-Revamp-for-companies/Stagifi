import type { Metadata } from "next";
import StagingTemplate from "@/components/StagingTemplate";

/** This page's images, in public/images/services/decluttering/. */
const up = (f: string) => `/images/services/decluttering/${f}`;
import { servicePrices } from "@/lib/site";

export const metadata: Metadata = { title: "Virtual Decluttering & Item Removal Services | STAGIFI" };

const CL = "/images/services/decluttering";

export default function Page() {
  return (
    <StagingTemplate
      price={servicePrices["/decluttering/"]}
      d={{
        hero: {
          title: (
            <>
              Virtual <span>Decluttering </span>
            </>
          ),
          text: "We know sometimes clutter feels like it’s taking over. Too much unnecessary stuff can make a place appear like a rathole. Selling your home or just trying to clear out the mess makes a huge difference. For that reason, we have come up with our virtual staging and decluttering services to sort, remove, and organize so your place feels fresh, open, and ready for whatever’s next.",
          images: [up("decluttering-hero-before.webp"), up("decluttering-hero.webp")],
        },
        makeovers: [
          {
            title: "Spacious Garage Transformation",
            before: up("decluttering1-before.webp"),
            after: up("decluttering1-after.webp"),
            html: "<p><strong>Before:</strong> The room was filled with whole lot of a stuff and was mess and disorganized. It was cluttered with tools, storage boxes, and miscellaneous items that were taking up the space.</p><p><strong>After:</strong> We make it cluttered-free by removing unnecessary objects that were taking up the space. The garage now offers ample open space, creating a blank canvas for storage, parking, or a workspace depending on the buyers.</p>",
          },
          {
            title: "Living Room Makeover With Kitchen",
            before: up("decluttering2-before.webp"),
            after: up("decluttering2-after.webp"),
            html: "<p><strong>Before:</strong> The living room was filled with a lot of boxes and furniture covering up the space of the living area. Making the open living room look more like a clustered store room that diminished natural light and functionality.</p><p><strong>After: </strong>The room feels spacious and welcoming now that it has been cleaned and remodeled, with excellent flooring, sufficient natural light, and a smooth transition from kitchen remodel to a minimalist living room area.</p>",
          },
          {
            title: "Organized & Functional Laundry Room",
            before: up("decluttering3-before.webp"),
            after: up("decluttering3-after.webp"),
            html: "<p><strong>Before: </strong>The laundry room was clutter with clothes, tools and other bottled items that were making it appear claustrophobic and chaotic, which lowers productivity for household tasks.</p><p><strong>After: </strong>The area feels spacious and useful now that it has been declutter and organize with clean floors, well-organized shelves, and appliances placed for maximum efficiency.</p>",
          },
          {
            title: "Clutter-Free Bedroom",
            before: up("decluttering4-before-Copy.webp"),
            after: up("decluttering4-after.webp"),
            html: "<p><strong>Before:</strong> Before the virtual decluttering process, the room was a mess filled with clothes, and a TV placed on a table with personal things. Making it appear a claustrophobic, disorganized, and unpleasant space.</p><p><strong>After:</strong> Clean floors, well-organized furniture makeover, and modern home decor that promotes comfort and peace have all contributed to the bedroom makeover setting with nice artwork placed on the wall.</p>",
          },
          {
            title: "Organized Cooking Space",
            before: up("decluttering5-before.webp"),
            after: up("decluttering5-after.webp"),
            html: "<p><strong>Before: </strong>With so many storage bins and household objects, the kitchen felt disorganized, small in size, and less useful for everyday tasks.</p><p><strong>After: </strong>The kitchen feels open and spacious after being decluttered and reorganized, improving usage, getting around, and functionality for a more welcoming cooking and dining experience.</p>",
          },
        ],
        portfolio: [
          ...[1, 2, 3, 4, 5].map((n) => ({ before: up(`dcm${n}-before.webp`), after: up(`dcm${n}-after.webp`) })),
          { before: `${CL}/01-2_285389ae4.webp`, after: `${CL}/02-4_2854571d9.webp` },
        ],
        stepsTitle: "How It Works",
        steps: [
          { title: "Send Photos", desc: "Upload your listing images through our secure platform." },
          { title: "We Stage", desc: "We add furniture, lighting & décor to transform your space." },
          { title: "You Approve", desc: "Instant revisions until you're completely satisfied." },
          { title: "Sell Faster", desc: "Your staged photos convert buyers and close deals." },
        ],
        faq: [
          {
            q: "1. How does organizing and virtual decluttering work?",
            a: "<p>It’s easy. No awkward cleaning sessions or in-person visits. We take a call, assess your space, and walk you through the process of deciding what to keep, move, or discard. From your laptop or phone, you receive accountability, an extreme virtual decluttering plan and real-time assistance.</p>",
          },
          {
            q: "2. What if I need hands-on help?",
            a: "<p>We understand that sometimes having an additional pair of hands makes things easier. However, our extreme virtual decluttering assistance can help with that. To help you use it without feeling trapped, we provide you with a clear plan, the best techniques, and a logical structure.</p>",
          },
          {
            q: "3. What do I need for a virtual session?",
            a: "<p>You just need a phone, tab or any other electronic device that will help you during your online assistance session with us. You show us your area that needs virtual decluttering tips and we’ll walk you through the process. Just get yourself ready with a normal tech device and an appointment from Stagifi.</p>",
          },
          {
            q: "4. How long does a virtual decluttering session take?",
            a: "<p>Depending on the clutter! A typical session takes about a day or two, however we can divide it up into many if you require more time. We move at your pace, with no rush or pressure.</p>",
          },
        ],
        ctaText: "Because messy rooms don’t sell that’s why we declutter them!",
      }}
    />
  );
}
