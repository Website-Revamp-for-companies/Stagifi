import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { insights } from "@/lib/insights";
import ResourcesView from "../ResourcesView";

/** /resources/<slug>/: the Resources page, scrolled to one guide in the library. */
export const dynamicParams = false;

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = insights.find((i) => i.slug === slug);
  if (!guide) return {};
  // Same page content as /resources/, so it stays the canonical URL.
  return { title: `${guide.title} | Stagifi Insights`, description: guide.text, alternates: { canonical: "/resources/" } };
}

export default async function ResourcesGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!insights.some((i) => i.slug === slug)) notFound();
  return <ResourcesView focus={slug} />;
}
