import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import OrderForm from "@/components/OrderForm";

export const metadata: Metadata = {
  title: "Place a Virtual Staging Order | Stagifi",
  description: "Submit your property visualization requirements and start a custom staging, decluttering or renovation project with Stagifi.",
};

export default function Page() {
  return (
    <>
      <section className="v2-page-hero !pb-10 !pt-16">
        <Reveal anim="fadeInDown">
          <div className="v2-wrap !mx-auto !max-w-[900px] text-center"><p className="v2-eyebrow">Property visualization services</p><h1 className="!mx-auto !text-[clamp(42px,6vw,72px)]">Start your property transformation.</h1><p className="mx-auto max-w-[650px] text-[17px] text-[#59697d]">Tell us what you need, share your project requirements and begin your staging, decluttering or renovation request.</p></div>
        </Reveal>
      </section>
      <section className="bg-[#f8fafc] py-16">
        <div className="mx-auto max-w-[600px] px-5">
          <div className="rounded-[18px] border border-[#dce6ee] bg-white p-8 shadow-[0_22px_55px_rgba(16,29,48,.08)]">
            <OrderForm />
          </div>
        </div>
      </section>
    </>
  );
}
