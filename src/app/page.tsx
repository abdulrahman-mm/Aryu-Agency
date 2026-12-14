import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Home_Header from "@/components/Home_Header";
import Home_Hero from "@/components/home/Home_Hero";
import {
  Home_ServicesMarquee,
  Home_Process,
  Home_WhyAryu,
  Home_FAQ,
  Home_FinalCTA,
} from "@/components/home/Home_PremiumSections";
import { buildPageMetadata } from "@/lib/seo";

/**
 * Below-the-fold sections are code-split with next/dynamic so the hero
 * (the LCP) ships with the smallest possible JS bundle. They still
 * server-render (SEO + no layout shift), the JS just loads lazily.
 */
const Home_The_Art_Of_Bold_Disruption = dynamic(
  () => import("@/components/home/Home_The_Art_Of_Bold_Disruption")
);
const Home_BeginYourCreativeJourney = dynamic(
  () => import("@/components/home/Home_BeginYourCreativeJourney")
);
const Home_How_Can_I_Assist_You = dynamic(
  () => import("@/components/home/Home_How_Can_I_Assist_You")
);
const Home_Our_Services = dynamic(
  () => import("@/components/home/Home_Our_Services")
);
const Home_Featured_Work = dynamic(
  () => import("@/components/home/Home_Featured_Work")
);
const Home_Global_Impact = dynamic(
  () => import("@/components/home/Home_Global_Impact")
);
const Home_Testimonials = dynamic(
  () => import("@/components/home/Home_Testimonials")
);
const Home_Insights_Updates = dynamic(
  () => import("@/components/home/Home_Insights_Updates")
);
const Footer = dynamic(() => import("@/components/Footer"));

export const metadata: Metadata = buildPageMetadata({
  title: "Aryu Agency | Global Creative Design, Digital Marketing & Video Production",
  description:
    "Chennai-based creative agency serving brands globally. Specialized in brand identity, UI/UX design, digital marketing, and cinematic video production.",
  path: "/",
});

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden min-h-[100dvh] bg-gradient-to-br from-[#120024] via-[#2a014f] to-[#1a0033]">
        <Home_Header />
        <Home_Hero />
      </section>

      <main id="main-content">
        <Home_The_Art_Of_Bold_Disruption />
        <Home_ServicesMarquee />
        <Home_BeginYourCreativeJourney />
        <Home_How_Can_I_Assist_You />
        <Home_Our_Services />
        <Home_Process />
        <Home_Featured_Work />
        <Home_WhyAryu />
        <Home_Global_Impact />
        <Home_Testimonials />
        <Home_Insights_Updates />
        <Home_FAQ />
        <Home_FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
