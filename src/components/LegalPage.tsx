import Reveal from "./Reveal";

/** Plain text page (Privacy, Terms, Help): 66px heading, muted 16/24 body, white band with 80px padding. */
export default function LegalPage({ title, blocks }: { title: string; blocks: string[] }) {
  return (
    <section className="v2-page bg-white pb-20">
      <div className="v2-page-hero"><div className="v2-wrap !mx-auto !max-w-[1060px]">
        <Reveal anim="fadeInDown">
          <p className="v2-eyebrow">Legal</p><h1>{title}</h1>
        </Reveal>
      </div></div>
      <div className="v2-wrap !max-w-[1060px] pt-16">
        <div className="space-y-6 text-[16px] leading-7 text-[#59697d]">
          {blocks.map((b, i) => (
            <div
              key={i}
              className="prose-stagifi [&_h4]:mb-3 [&_h4]:mt-10 [&_h4]:text-[25px] [&_h4]:font-bold [&_h4]:text-[#101d30] [&_h6]:mb-2 [&_h6]:text-[17px] [&_h6]:font-bold [&_h6]:text-[#101d30] [&_strong]:font-bold [&_ul]:mt-3 [&_li]:mb-2"
              dangerouslySetInnerHTML={{ __html: b }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
