import type { Metadata } from "next";
import { ContentPageByRoute } from "@/components/ContentPage";
import SupportForm from "@/components/SupportForm";

export const metadata: Metadata = { title: "Stagifi Help & Support", description: "Get assistance with Stagifi products, virtual staging orders, project requirements and account questions." };
export default function Page() { return <><ContentPageByRoute route="/help_support/" /><section className="v2-content-section v2-tint"><div className="v2-wrap !max-w-[800px]"><p className="v2-eyebrow">Support request</p><h2>Tell us how we can help.</h2><div className="mt-8 rounded-[18px] border border-[#dce6ee] bg-white p-6 shadow-[0_22px_55px_rgba(16,29,48,.08)] md:p-9"><SupportForm /></div></div></section></>; }
