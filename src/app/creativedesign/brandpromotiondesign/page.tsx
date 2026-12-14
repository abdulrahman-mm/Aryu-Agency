import type { Metadata } from "next";
import ServiceDetailView from "@/components/services/ServiceDetailView";
import { buildPageMetadata } from "@/lib/seo";
import heroImg from "@/assets/brandpromotiondesign_hero.svg";
import brochureImg from "@/assets/brandpromotiondesign_BrochureDesign.svg";
import flyersImg from "@/assets/brandpromotiondesign_flyers.svg";
import standeeImg from "@/assets/brandpromotiondesign_standeedesign.svg";
import billboardImg from "@/assets/brandpromotiondesign_billboarddesign.svg";
import magazineImg from "@/assets/brandpromotiondesign_magazinecoverletter.svg";
import newspaperImg from "@/assets/brandpromotiondesign_newspaperads.svg";

export const metadata: Metadata = buildPageMetadata({
  title: "Brand Promotion Design | Brochures, Billboards & Print Ads",
  description:
    "Command attention offline and online with brochures, flyers, standees, billboards, and magazine ads by Aryu Agency.",
  path: "/creativedesign/brandpromotiondesign",
});

export default function BrandPromotionDesignPage() {
  return (
    <ServiceDetailView
      eyebrow="CREATIVE DESIGN"
      titlePrefix="Brand"
      titleHighlight="Promotion Design"
      heroImage={heroImg.src}
      heroImageAlt="Brand Promotion Design"
      tags={["Brochures", "Flyers", "Standees", "Billboards", "Magazine Covers", "Newspaper Ads"]}
      heroVideos={[
        "/Video/video_1.mp4",
        "/Video/video1.mp4",
        "/Video/video2.mp4",
        "/Video/video3.mp4",
      ]}
      sectionHeading="Promotional Collateral"
      cards={[
        {
          title: "Brochure Design",
          description:
            "Structured, visually compelling brochures that communicate your products and value proposition clearly.",
          media: brochureImg.src,
        },
        {
          title: "Flyers Design",
          description:
            "High-impact flyers built to spark immediate curiosity and local or event engagement.",
          media: flyersImg.src,
        },
        {
          title: "Standee Design",
          description:
            "Bold event and retail standees engineered to draw foot traffic from across the room.",
          media: standeeImg.src,
        },
        {
          title: "Billboard Design",
          description:
            "Large-format outdoor creatives designed for instant readability at highway speed.",
          media: billboardImg.src,
        },
        {
          title: "Magazine Cover Design",
          description:
            "Editorial layouts and covers that elevate brand authority and storytelling.",
          media: magazineImg.src,
        },
        {
          title: "Newspaper Ads",
          description:
            "Crisp print advertisements tailored for broad regional and national reach.",
          media: newspaperImg.src,
        },
      ]}
    />
  );
}
