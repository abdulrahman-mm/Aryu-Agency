import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: "Privacy Policy for Aryu Agency (https://www.aryu.agency/).",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1 px-5 py-12 sm:px-10 md:px-20 max-w-4xl mx-auto">
        <p className="tracking-[8px] text-purple-900 font-poppins text-xs font-semibold uppercase mb-2">
          LEGAL
        </p>
        <h1 className="text-3xl sm:text-5xl font-semibold text-gray-900 mb-6">
          Privacy Policy
        </h1>
        <div className="space-y-5 text-gray-700 leading-relaxed">
          <p>
            Aryu Enterprises Private Limited (&ldquo;Aryu Agency&rdquo;) respects your
            privacy and is committed to protecting personal information shared
            through https://www.aryu.agency/.
          </p>
          <p>
            Information submitted via our contact forms (such as name, email,
            phone number, company name, and project details) is used solely to
            respond to your inquiries and deliver requested creative services.
          </p>
          <p>
            For any privacy questions, contact us at +91 99947 15106 or visit
            our Chennai office at No 33/14, Ground floor, Jayammal St, Ayyavoo
            Colony, Aminjikarai, Chennai, Tamil Nadu 600029, India.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
