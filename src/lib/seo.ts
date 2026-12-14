import type { Metadata } from "next";

export const SITE_URL = "https://www.aryu.agency";
export const SITE_NAME = "Aryu Agency";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageSeoOptions): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;

  return {
    title,
    description,
    keywords: [
      "Aryu Agency",
      "Creative Agency Chennai",
      "Global Digital Marketing Agency",
      "Brand Identity Design",
      "UI UX Design Agency",
      "Video Production Chennai",
      ...keywords,
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
