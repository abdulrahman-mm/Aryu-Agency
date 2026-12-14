import type { Metadata } from "next";
import ServiceDetailView from "@/components/services/ServiceDetailView";
import { buildPageMetadata } from "@/lib/seo";
import heroImg from "@/assets/brandidentitydesign_hero_image.svg";
import logoImg from "@/assets/brandidentitydesign_logoidentity.svg";
import businessCardImg from "@/assets/brandidentitydesign_businesscard.svg";
import idCardImg from "@/assets/brandidentitydesign_idcard.svg";
import letterheadImg from "@/assets/brandidentitydesign_letterhead.svg";

export const metadata: Metadata = buildPageMetadata({
  title: "Brand Identity Design | Logo, Stationery & Visual Systems",
  description:
    "Build a memorable brand identity with custom logos, business cards, ID cards, and letterheads from Aryu Agency.",
  path: "/creativedesign/brandidentitydesign",
});

export default function BrandIdentityDesignPage() {
  return (
    <ServiceDetailView
      eyebrow="CREATIVE DESIGN"
      titlePrefix="Brand Identity"
      titleHighlight="Design"
      heroImage={heroImg.src}
      heroImageAlt="Brand Identity Design"
      tags={["Logo Identity", "Business Cards", "ID Cards", "Letterheads", "Brand Guidelines"]}
      heroVideos={[
        "/Video/video_1.mp4",
        "/Video/video1.mp4",
        "/Video/video2.mp4",
        "/Video/video3.mp4",
      ]}
      sectionHeading="Identity Deliverables"
      cards={[
        {
          title: "Logo Identity",
          description:
            "Distinctive, timeless marks and typography systems that anchor your brand across every touchpoint.",
          media: logoImg.src,
        },
        {
          title: "Business Card Design",
          description:
            "Tactile, memorable business cards that leave a lasting first impression.",
          media: businessCardImg.src,
        },
        {
          title: "ID Card Design",
          description:
            "Cohesive corporate ID cards aligned with your brand's visual language.",
          media: idCardImg.src,
        },
        {
          title: "Letterhead Design",
          description:
            "Polished corporate stationery that reinforces trust in every official communication.",
          media: letterheadImg.src,
        },
      ]}
    />
  );
}
