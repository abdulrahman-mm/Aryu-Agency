import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Open_Sans, Poppins, Lato, Pinyon_Script } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-open-sans",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
  display: "swap",
  preload: false,
});

const pinyonScript = Pinyon_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-pinyon",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#2a014f",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Aryu Agency | Global Creative Design, Digital Marketing & Video Production",
    template: "%s | Aryu Agency",
  },
  description:
    "Aryu Agency is a Chennai-based creative design, UI/UX, digital marketing, and video production studio partnering with ambitious brands worldwide.",
  keywords: [
    "Aryu Agency",
    "Creative Agency Chennai",
    "Global Branding Agency",
    "UI UX Design",
    "Digital Marketing",
    "Video Production",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: "/Layer_1.svg",
  },
  openGraph: {
    title: "Aryu Agency | Shaping Tomorrow's Brands",
    description:
      "Chennai-based creative design, digital marketing, and video production agency serving ambitious brands globally.",
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aryu Agency | Shaping Tomorrow's Brands",
    description:
      "Chennai-based creative design, digital marketing, and video production agency serving ambitious brands globally.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Aryu Agency",
  legalName: "Aryu Enterprises Private Limited",
  url: SITE_URL,
  telephone: "+91-99947-15106",
  address: {
    "@type": "PostalAddress",
    streetAddress: "No 33/14, Ground floor, Jayammal St, Ayyavoo Colony, Aminjikarai",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600029",
    addressCountry: "IN",
  },
  areaServed: "Worldwide",
  sameAs: [
    "https://www.facebook.com/aryu.agency/",
    "https://www.linkedin.com/company/aryu-agency/posts/?feedView=all",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${openSans.variable} ${poppins.variable} ${lato.variable} ${pinyonScript.variable}`}
    >
      <body className="font-sans antialiased bg-white text-gray-900 selection:bg-violet-700 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-violet-800 focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        {/* <ScrollProgress />////// */}
        <SmoothScroll>{children}</SmoothScroll>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-ES2F8Y47SN"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-ES2F8Y47SN');
          `}
        </Script>
      </body>
    </html>
  );
}
