import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description: "Terms and Conditions for Aryu Agency (https://www.aryu.agency/).",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1 px-5 py-12 sm:px-10 md:px-20 max-w-4xl mx-auto">
        <p className="tracking-[8px] text-purple-900 font-poppins text-xs font-semibold uppercase mb-2">
          LEGAL
        </p>
        <h1 className="text-3xl sm:text-5xl font-semibold text-gray-900 mb-6">
          Terms &amp; Conditions
        </h1>
        <div className="space-y-5 text-gray-700 leading-relaxed">
          <p>
            By accessing https://www.aryu.agency/, you agree to use this
            website lawfully and respect all intellectual property, visual
            assets, and brand materials owned by Aryu Enterprises Private
            Limited.
          </p>
          <p>
            Project scopes, deliverables, timelines, and commercial terms for
            creative design, digital marketing, and video production are
            governed by individual client agreements.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
