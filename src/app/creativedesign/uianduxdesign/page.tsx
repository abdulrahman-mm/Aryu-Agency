import type { Metadata } from "next";
import ServiceDetailView from "@/components/services/ServiceDetailView";
import { buildPageMetadata } from "@/lib/seo";
import heroImg from "@/assets/uiuxdesign_hero_image.svg";
import websiteImg from "@/assets/uianduxdesign_websitedesign.svg";
import mobileImg from "@/assets/uianduxdesign_mobileappdesign.svg";
import dashboardImg from "@/assets/uianduxdesign_dashboarddesign.svg";

export const metadata: Metadata = buildPageMetadata({
  title: "UI & UX Design Services | Web, Mobile App & Dashboard Design",
  description:
    "Human-centered UI/UX design for websites, mobile apps, and SaaS dashboards crafted in Chennai for global digital products.",
  path: "/creativedesign/uianduxdesign",
});

export default function UiAndUxDesignPage() {
  return (
    <ServiceDetailView
      eyebrow="CREATIVE DESIGN"
      titlePrefix="UI and UX"
      titleHighlight="Design"
      heroImage={heroImg.src}
      heroImageAlt="UI and UX Design"
      tags={[
        "Website Design",
        "Mobile App Design",
        "Dashboard Design",
        "Design Systems",
        "Prototyping",
      ]}
      heroVideos={[
        "/Video/video_1.mp4",
        "/Video/video1.mp4",
        "/Video/video2.mp4",
        "/Video/video3.mp4",
      ]}
      sectionHeading="UI & UX Capabilities"
      cards={[
        {
          title: "Website Design",
          description:
            "Responsive, fast, and conversion-oriented website interfaces tailored to elevate your brand credibility and user engagement.",
          media: websiteImg.src,
        },
        {
          title: "Mobile App Design",
          description:
            "Intuitive iOS and Android product experiences designed for seamless navigation, retention, and delight.",
          media: mobileImg.src,
        },
        {
          title: "Dashboard Design",
          description:
            "Clean, data-rich SaaS and enterprise dashboards that turn complex workflows into effortless decisions.",
          media: dashboardImg.src,
        },
      ]}
    />
  );
}
