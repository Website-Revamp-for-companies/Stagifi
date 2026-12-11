import type { Metadata } from "next";
import ResourcesView from "./ResourcesView";

export const metadata: Metadata = {
  title: "PropTech Insights & Real Estate Resources | Stagifi",
  description: "Practical guidance on property marketing, virtual staging, seller intelligence, brokerage operations and AI in real estate.",
  alternates: { canonical: "/resources/" },
};

export default function ResourcesPage() {
  return <ResourcesView />;
}
