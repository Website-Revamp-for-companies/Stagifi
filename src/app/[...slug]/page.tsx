import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/ContentPage";
import { getContentPage, getContentRouteParams } from "@/lib/content-pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return getContentRouteParams();
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getContentPage(`/${slug.join("/")}/`);
  return page ? { title: page.seoTitle, description: page.metaDescription } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const page = getContentPage(`/${slug.join("/")}/`);
  if (!page) notFound();
  return <ContentPage page={page} />;
}
