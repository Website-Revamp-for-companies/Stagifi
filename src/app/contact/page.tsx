import type { Metadata } from "next";
import { ContentPageByRoute } from "@/components/ContentPage";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact Stagifi | Products, Services & Partnerships", description: "Contact Stagifi to discuss ListingIQ, Agent Hub, virtual staging, custom PropTech solutions and partnerships." };
export default function Page() { return <><ContentPageByRoute route="/contact/" /><section className="v2-content-section v2-tint"><div className="v2-wrap !max-w-[900px]"><p className="v2-eyebrow">Send an enquiry</p><h2>Tell us about your requirements.</h2><div className="mt-8 rounded-[18px] border border-[#dce6ee] bg-white p-6 shadow-[0_22px_55px_rgba(16,29,48,.08)] md:p-9"><ContactForm /></div></div></section></>; }
