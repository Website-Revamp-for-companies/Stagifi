import type { Metadata } from "next";
import { ContentPageByRoute } from "@/components/ContentPage";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Request a Stagifi Product Demo | ListingIQ & Agent Hub", description: "Request a demonstration of ListingIQ or Agent Hub to explore workflows relevant to your real estate business." };
export default function Page() { return <><ContentPageByRoute route="/book-a-demo/" /><section className="v2-content-section v2-tint"><div className="v2-wrap !max-w-[900px]"><p className="v2-eyebrow">Demo request</p><h2>Choose the product you want to explore.</h2><div className="mt-8 rounded-[18px] border border-[#dce6ee] bg-white p-6 shadow-[0_22px_55px_rgba(16,29,48,.08)] md:p-9"><ContactForm type="demo" /></div></div></section></>; }
