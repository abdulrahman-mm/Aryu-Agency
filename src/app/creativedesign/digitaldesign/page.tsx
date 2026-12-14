import type { Metadata } from "next";
import ServiceDetailView from "@/components/services/ServiceDetailView";
import { buildPageMetadata } from "@/lib/seo";
import heroImg from "@/assets/digitaldesign_hero_image.svg";
import webBannersImg from "@/assets/digitaldesign_webbanners.svg";
import googleAdsImg from "@/assets/digitaldesign_googleadsdesign.svg";

export const metadata: Metadata = buildPageMetadata({
  title: "Digital Design Services | Web Banners & Ad Creatives",
  description:
    "High-converting web banners, Google Ads visuals, and social creatives designed by Aryu Agency.",
  path: "/creativedesign/digitaldesign",
});

export default function DigitalDesignPage() {
  return (
    <ServiceDetailView
      eyebrow="CREATIVE DESIGN"
      titlePrefix="Digital"
      titleHighlight="Design"
      heroImage={heroImg.src}
      heroImageAlt="Digital Design"
      tags={["Web Banners", "Google Ads Design", "Social Creatives", "Display Ads"]}
      heroVideos={[
        "/Video/video_1.mp4",
        "/Video/video1.mp4",
        "/Video/video2.mp4",
        "/Video/video3.mp4",
      ]}
      sectionHeading="Digital Design Solutions"
      cards={[
        {
          title: "Web Banners",
          description:
            "Dynamic, scroll-stopping web banners engineered to capture attention and drive qualified traffic.",
          media: webBannersImg.src,
        },
        {
          title: "Google Ads Design",
          description:
            "Precision-crafted display ad sets built for high click-through rates and consistent brand recall.",
          media: googleAdsImg.src,
        },
      ]}
    />
  );
}
