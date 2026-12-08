import type { Metadata } from "next";
import { FaCar, FaCheck, FaCube, FaHome, FaTools } from "react-icons/fa";
import Reveal from "@/components/Reveal";
import { Section } from "@/components/ui";

export const metadata: Metadata = { title: "Virtual Staging Case Study: Fairfield Ave Chicago | STAGIFI" };

function Tile({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex h-[54px] w-[54px] items-center justify-center rounded-[10px] bg-icon-bg text-[26px] text-primary-2">{children}</span>;
}

export default function Page() {
  return (
    <Section bg="soft2">
      <div className="mx-auto max-w-[1440px] px-5">
        <Reveal anim="fadeInDown" className="text-center">
          <h1 className="text-[22px] font-bold text-primary">Case Study:</h1>
          <p className="mt-2 text-[24px] font-bold text-ink">939 N Fairfield Ave #2, Chicago, IL 60622</p>
        </Reveal>

        <div className="mt-8 grid overflow-hidden rounded-[15px] bg-white md:grid-cols-[456px_1fr]">
          <div
            className="min-h-[320px] bg-cover bg-center"
            style={{ backgroundImage: "url(https://stagifi.com/wp-content/uploads/2026/01/main_1741853347_QI0gWBuGpD.webp)" }}
          />
          <div className="p-6 md:px-6 md:py-8">
            <h2 className="text-[20px] font-bold text-ink">The Challenge</h2>
            <p className="mt-3 text-[14px] leading-[22px] text-gray">
              939 N Fairfield Ave #2, Chicago, IL 60622 had been sitting on the Chicago market for more than 2 months with 3 bedrooms and 2 bathrooms. The house also
              has 2-car space garage but was receiving no positive response from any buyer. The engagement was really low on the listing platforms. Although, the
              property was in a good neighborhood but still did not get the response that was expected from the owner. The biggest issue? Buyers couldn’t visualize
              the potential of the space.
            </p>
            <p className="mt-4 text-[20px] font-bold text-primary">Key Numbers:</p>
            <div className="mt-3">
              <Tile>
                <FaCube />
              </Tile>
            </div>
            <p className="mt-3 text-[18px] font-bold text-ink">Listed by:</p>
            <p className="text-[14px] text-gray">Michael Kang • Coldwell Banker Realty</p>
            <ul className="mt-4 space-y-2 text-[14px] text-[#333]">
              <li className="flex items-center gap-3">
                <FaHome className="text-primary" /> Condo
              </li>
              <li className="flex items-center gap-3">
                <FaTools className="text-primary" /> Built in 2006
              </li>
              <li className="flex items-center gap-3">
                <FaCar className="text-primary" /> 1 garage spaces
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 grid gap-8 rounded-[15px] bg-white p-4 md:grid-cols-2">
          {[
            {
              icon: <FaCheck />,
              t: "The Solution",
              d: "From bedroom to living room, every room was virtually staged with high-end renders that gave a realistic feel. Once it’s staged, the property starts getting questions and feedback from potential clients. The home was staged with modern furniture, thoughtful decor, and a clean design that grabbed the attention. The results were fast like really fast and the house that had been sitting on Chicago's crowded market for more than 2 months, started getting reactions from the viewers.",
            },
            {
              icon: <FaHome />,
              t: "Why It Worked",
              d: "First of all virtually staged listings get quicker responses than the unstaged ones with increased interest. Professionally staged renders get more views and clicks. The most underrated factor is that it's cost-effective when compared to traditional staging. One thing that can also be seen in this case is that presentation counts when it's done right. .",
            },
          ].map((c) => (
            <div key={c.t} className="flex flex-col justify-center rounded-[6px] border border-[#e5e5e5] p-[26px] shadow-[0_1px_4px_rgba(0,0,0,0.12)]">
              <Tile>{c.icon}</Tile>
              <h3 className="mt-5 text-[22px] font-bold text-ink">{c.t}</h3>
              <p className="mt-3 text-[14px] leading-[22px] text-gray">{c.d}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
