import type { Metadata } from "next";
import AboutUsView from "@/components/aboutus/AboutUsView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us | Chennai-Based Global Creative & Digital Studio",
  description:
    "Learn about Aryu Agency (Aryu Enterprises Private Limited) — a Chennai-based creative, digital marketing, and video production agency serving brands globally.",
  path: "/aboutus",
  keywords: ["About Aryu Agency", "Chennai Creative Studio", "Aryu Enterprises"],
});

export default function AboutUsPage() {
  return <AboutUsView />;
}
