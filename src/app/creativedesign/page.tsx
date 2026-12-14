import type { Metadata } from "next";
import ServiceDetailView from "@/components/services/ServiceDetailView";
import { buildPageMetadata } from "@/lib/seo";
import heroImg from "@/assets/creative_design_hero_image.svg";
import brandIdentityImg from "@/assets/creativedesign_brandidentitydesign.svg";
import uiuxImg from "@/assets/creativedesign_uiuxdesign.svg";
import digitalDesignImg from "@/assets/creativedesign_digitaldesign.svg";
import brandPromotionImg from "@/assets/creativedesign_brandpromotiondesign.svg";
import packagingImg from "@/assets/creativedesign_packagingdesign.svg";
import interiorImg from "@/assets/creativedesign_interiorspacedesign.svg";

export const metadata: Metadata = buildPageMetadata({
  title: "Creative Design Services | Branding, UI/UX & Packaging",
  description:
    "Transform your brand with Aryu Agency's creative design services: brand identity, UI/UX, digital design, packaging, and brand promotion.",
  path: "/creativedesign",
});

export default function CreativeDesignPage() {
  return (
    <ServiceDetailView
      eyebrow="CREATIVE DESIGN"
      titlePrefix="Brand"
      titleHighlight="Creative Design"
      heroImage={heroImg.src}
      heroImageAlt="Creative Design Studio"
      tags={[
        "Graphic Design",
        "Content Creation",
        "Web Design",
        "Video Production",
        "Advertising Campaigns",
        "Market Research",
        "Motion Graphics",
      ]}
      heroVideos={[
        "/Video/video_1.mp4",
        "/Video/video1.mp4",
        "/Video/video2.mp4",
        "/Video/video3.mp4",
      ]}
      sectionHeading="Creative Design Disciplines"
      sectionSubheading="Visual systems crafted to make your brand unmistakable across digital and print."
      cards={[
        {
          title: "Brand Identity Design",
          description:
            "Every brand has a unique story. It begins with a logo, vibrant colours, typography, and imagery that reflect your brand's essence across Logo, Business Cards, ID Cards, and Letterheads.",
          media: brandIdentityImg.src,
          href: "/creativedesign/brandidentitydesign",
        },
        {
          title: "UI and UX Design",
          description:
            "We craft user-friendly website designs, mobile app designs, and dashboard designs that turn visitors into loyal customers through thoughtful creative design.",
          media: uiuxImg.src,
          href: "/creativedesign/uianduxdesign",
        },
        {
          title: "Digital Design",
          description:
            "A striking design stops the scroll, while a dynamic web banner pulls them in. From curiosity to loyalty, our digital design turns moments into lasting connections.",
          media: digitalDesignImg.src,
          href: "/creativedesign/digitaldesign",
        },
        {
          title: "Brand Promotion Design",
          description:
            "Brochures highlight uniqueness, flyers spark interest, standees grab attention, and billboards serve as invitations that expand reach and fuel growth.",
          media: brandPromotionImg.src,
          href: "/creativedesign/brandpromotiondesign",
        },
        {
          title: "Packaging Design",
          description:
            "By using vibrant colors and unique shapes, our packaging designs make products stand out on shelves, engaging customers and driving sales.",
          media: packagingImg.src,
        },
        {
          title: "Interior & Space Design",
          description:
            "Our designs combine style and functionality, creating layouts tailored to your needs—whether a cozy home or vibrant commercial space.",
          media: interiorImg.src,
        },
      ]}
    />
  );
}
