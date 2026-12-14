import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/services",
    "/aboutus",
    "/work",
    "/insights",
    "/contactus",
    "/creativedesign",
    "/creativedesign/brandidentitydesign",
    "/creativedesign/uianduxdesign",
    "/creativedesign/digitaldesign",
    "/creativedesign/brandpromotiondesign",
    "/digitalmarketing",
    "/videoproduction",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/services" || route === "/aboutus" ? 0.9 : 0.8,
  }));
}
