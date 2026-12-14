import type { Metadata } from "next";
import ServicesView from "@/components/services/ServicesView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Services | Creative Design, Digital Marketing & Video Production",
  description:
    "Explore Aryu Agency's full-stack creative services: Brand Identity, UI/UX Design, Digital Design, Brand Promotion, Digital Marketing, and Video Production.",
  path: "/services",
  keywords: ["Creative Design Services", "Digital Marketing Chennai", "UI UX Design Studio"],
});

export default function ServicesPage() {
  return <ServicesView />;
}
