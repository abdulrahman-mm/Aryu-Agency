import type { Metadata } from "next";
import ServiceDetailView from "@/components/services/ServiceDetailView";
import { buildPageMetadata } from "@/lib/seo";
import heroImg from "@/assets/digital_marketing_hero_image.svg";
import seoImg from "@/assets/digitalmarketing_seo.svg";
import localSeoImg from "@/assets/digitalmarketing_localseo.svg";
import ppcImg from "@/assets/digitalmarketing_payperclick.svg";
import smmImg from "@/assets/digitalmarketing_socialmediamarketing.svg";
import contentImg from "@/assets/digitalmarketing_contentmarketing.svg";
import emailImg from "@/assets/digitalmarketing_emailmarketing.svg";
import influencerImg from "@/assets/digitalmarketing_influencermarketing.svg";
import targetAdImg from "@/assets/digitalmarketing_targetadcampaign.svg";

export const metadata: Metadata = buildPageMetadata({
  title: "Digital Marketing Services | SEO, PPC & Social Media Growth",
  description:
    "Full-funnel digital marketing from Chennai to the world: SEO, Local SEO, Pay-Per-Click, Social Media, Content, and Email Marketing.",
  path: "/digitalmarketing",
});

export default function DigitalMarketingPage() {
  return (
    <ServiceDetailView
      eyebrow="DIGITAL MARKETING"
      titlePrefix="Growth-Driven"
      titleHighlight="Digital Marketing"
      heroImage={heroImg.src}
      heroImageAlt="Digital Marketing"
      tags={[
        "SEO",
        "Local SEO",
        "Pay-Per-Click",
        "Social Media Marketing",
        "Content Marketing",
        "Email Marketing",
        "Influencer Marketing",
      ]}
      heroVideos={[
        "/Video/video_1.mp4",
        "/Video/ourservice_digitalmarketing.mp4",
        "/Video/video4.mp4",
        "/Video/video5.mp4",
      ]}
      sectionHeading="Marketing Capabilities"
      cards={[
        {
          title: "Search Engine Optimization (SEO)",
          description:
            "Technical, on-page, and authority SEO strategies designed to rank your brand across competitive global search terms.",
          media: seoImg.src,
        },
        {
          title: "Local SEO",
          description:
            "Dominate local map packs and regional discovery to capture high-intent nearby customers.",
          media: localSeoImg.src,
        },
        {
          title: "Pay-Per-Click Advertising",
          description:
            "ROI-focused Google and social ad campaigns continuously optimized for lower acquisition costs.",
          media: ppcImg.src,
        },
        {
          title: "Social Media Marketing",
          description:
            "Community-building content calendars and paid social strategies that turn followers into advocates.",
          media: smmImg.src,
        },
        {
          title: "Content Marketing",
          description:
            "Thought-leadership articles, storytelling, and editorial assets that build long-term organic trust.",
          media: contentImg.src,
        },
        {
          title: "Email Marketing",
          description:
            "Automated lifecycle sequences and newsletters engineered for open rates and repeat conversions.",
          media: emailImg.src,
        },
        {
          title: "Influencer Marketing",
          description:
            "Authentic creator partnerships that expand your reach to niche, high-trust audiences.",
          media: influencerImg.src,
        },
        {
          title: "Targeted Ad Campaigns",
          description:
            "Precision audience segmentation and retargeting funnels built for measurable scale.",
          media: targetAdImg.src,
        },
      ]}
    />
  );
}
