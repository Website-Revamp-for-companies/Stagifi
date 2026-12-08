import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Us | 3D Visualization and Staging services | STAGIFI" };

export default function Page() {
  return (
    <section className="pb-20 pt-12">
      <Reveal anim="fadeInDown">
        <h1 className="hl text-center text-[42px] font-extrabold leading-[1.1] text-ink md:text-[52px]">
          Contact <span>Us</span>
        </h1>
      </Reveal>
      <div className="mx-auto mt-6 grid max-w-[920px] items-start gap-8 px-5 md:grid-cols-2">
        <div className="bg-white p-8 shadow-[0_0_10px_0_rgba(0,0,0,0.15)]">
          <ContactForm />
        </div>
        <div className="mt-6 overflow-hidden rounded-[20px]">
          <iframe
            title="Stagifi office map"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(SITE.address)}&t=m&z=10&output=embed&iwloc=near`}
            className="h-[698px] w-full border-0"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
