import type { Metadata } from "next";
import ContactUsView from "@/components/contactus/ContactUsView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us | Start Your Project With Aryu Agency",
  description:
    "Get in touch with Aryu Agency in Chennai, India. Let's collaborate on branding, UI/UX design, digital marketing, or video production worldwide.",
  path: "/contactus",
  keywords: ["Contact Aryu Agency", "Chennai Creative Agency Contact", "Hire Design Agency"],
});

export default function ContactUsPage() {
  return <ContactUsView />;
}
