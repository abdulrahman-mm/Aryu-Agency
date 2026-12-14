import type { Metadata } from "next";
import InsightsView from "@/components/insights/InsightsView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Insights & Updates | Branding, Design & Digital Growth Journal",
  description:
    "Read the latest articles and creative perspectives from Aryu Agency on brand identity, UI/UX design, digital marketing, and video production.",
  path: "/insights",
  keywords: ["Creative Agency Blog", "Branding Insights", "Digital Marketing Trends"],
});

export default function InsightsPage() {
  return <InsightsView />;
}
