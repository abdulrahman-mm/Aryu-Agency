import type { Metadata } from "next";
import WorkView from "@/components/work/WorkView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Work & Case Studies | Global Brand Transformations",
  description:
    "Explore Aryu Agency's portfolio across brand identity, UI/UX design, performance marketing, and video production for global clients.",
  path: "/work",
  keywords: ["Aryu Agency Portfolio", "Creative Case Studies", "Branding Work"],
});

export default function WorkPage() {
  return <WorkView />;
}
