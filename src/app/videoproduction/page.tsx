import type { Metadata } from "next";
import ServiceDetailView from "@/components/services/ServiceDetailView";
import { buildPageMetadata } from "@/lib/seo";
import heroImg from "@/assets/video_production_hero_image.svg";

export const metadata: Metadata = buildPageMetadata({
  title: "Video Production Services | Commercials, Corporate & Motion",
  description:
    "Cinematic video production, corporate films, ad shoots, motion graphics, product photoshoots, and editing by Aryu Agency.",
  path: "/videoproduction",
});

export default function VideoProductionPage() {
  return (
    <ServiceDetailView
      eyebrow="VIDEO PRODUCTION"
      titlePrefix="Cinematic"
      titleHighlight="Video Production"
      heroImage={heroImg.src}
      heroImageAlt="Video Production"
      tags={[
        "Social Media Video",
        "Corporate Video",
        "Ad Film Shoot",
        "Motion Graphics",
        "Product Photoshoot",
        "TV Commercial",
      ]}
      heroVideos={[
        "/Video/video_2.mp4",
        "/Video/ourservice_videoproduction.mp4",
        "/Video/video6.mp4",
        "/Video/video7.mp4",
      ]}
      sectionHeading="Production Services"
      cards={[
        {
          title: "Social Media Video",
          description:
            "Scroll-stopping short-form videos tailored for Instagram, YouTube, and LinkedIn feeds.",
          media: "/Video/videoproduction_socialmediavideo.gif",
        },
        {
          title: "Corporate Video",
          description:
            "Authentic brand stories highlighting your mission, culture, and leadership.",
          media: "/Video/videoproduction_corporatelife.mp4",
          isVideo: true,
        },
        {
          title: "Ad Film Shoot",
          description:
            "Visually stunning, emotionally engaging commercial shoots that elevate your brand message.",
          media: "/Video/videoproduction_adfileshoot.mp4",
          isVideo: true,
        },
        {
          title: "Motion Graphics",
          description:
            "Dynamic animated explainers and visual graphics that simplify complex ideas.",
          media: "/Video/videoproduction_motiongraphics.gif",
        },
        {
          title: "Typography Videos",
          description:
            "Kinetic typography storytelling designed for high retention and clarity.",
          media: "/Video/videoproduction_typographyvideo.mp4",
          isVideo: true,
        },
        {
          title: "Product Photoshoot",
          description:
            "Studio-grade product photography and video that showcase craftsmanship and detail.",
          media: "/Video/videoproduction_productphotoshoot.mp4",
          isVideo: true,
        },
        {
          title: "Event Video",
          description:
            "High-energy conference, launch, and corporate event coverage preserved in crisp detail.",
          media: "/Video/videoproduction_eventvideo.mp4",
          isVideo: true,
        },
        {
          title: "TV Commercial",
          description:
            "Broadcast-ready commercials crafted to reach mass audiences with memorable storytelling.",
          media: "/Video/videoproduction_tvcommercials.gif",
        },
        {
          title: "Branded Content",
          description:
            "Narrative-driven branded entertainment that builds lasting audience loyalty.",
          media: "/Video/videoproduction_brandedcontent.mp4",
          isVideo: true,
        },
        {
          title: "Editing",
          description:
            "Polished post-production, pacing, color grading, and sound design that bring footage to life.",
          media: "/Video/videoproduction_editing.mp4",
          isVideo: true,
        },
      ]}
    />
  );
}
