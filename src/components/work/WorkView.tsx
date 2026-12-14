"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { GoArrowUpRight } from "react-icons/go";
import { gsap } from "gsap";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LazyVideo from "@/components/LazyVideo";
import creativeDesignHeroImg from "@/assets/creative_design_hero_image.svg";
import OptimizedImage from "@/components/OptimizedImage";

const CATEGORIES = ["All", "Creative Design", "Digital Marketing", "Video Production", "UI/UX"];

const CASE_STUDIES = [
  {
    title: "Biokosmetics Global Rebrand",
    category: "Creative Design",
    region: "India & Europe",
    metric: "+180% Brand Recall",
    summary:
      "Complete visual identity, luxury packaging system, and brand guidelines engineered for international retail expansion.",
    video: "/Video/ourservice_creativedesign_compressed_1.mp4",
    href: "/creativedesign/brandidentitydesign",
  },
  {
    title: "Gadget Mart Growth Engine",
    category: "Digital Marketing",
    region: "India & Middle East",
    metric: "3.4x Return on Ad Spend",
    summary:
      "Full-funnel performance marketing, SEO architecture, and conversion-focused ad creatives scaling e-commerce revenue.",
    video: "/Video/ourservice_digitalmarketing.mp4",
    href: "/digitalmarketing",
  },
  {
    title: "Delta Enterprise Launch Film",
    category: "Video Production",
    region: "Global",
    metric: "1.2M+ Organic & Paid Views",
    summary:
      "High-impact commercial shoot, 3D motion graphics, and multi-format social cutdowns for a global product launch.",
    video: "/Video/ourservice_videoproduction.mp4",
    href: "/videoproduction",
  },
  {
    title: "Skincare USA Digital Storefront",
    category: "UI/UX",
    region: "United States",
    metric: "+64% Checkout Conversion",
    summary:
      "End-to-end UX research, interactive product discovery, and mobile-first checkout redesign.",
    video: "/Video/home_herovideo1_compressed.mp4",
    href: "/creativedesign/uianduxdesign",
  },
  {
    title: "Urban Lifestyle Campaign",
    category: "Creative Design",
    region: "Singapore & India",
    metric: "2.8x Engagement Lift",
    summary:
      "Outdoor billboards, standees, brochures, and synchronized digital banners for a multi-city retail rollout.",
    video: "/Video/video1.mp4",
    href: "/creativedesign/brandpromotiondesign",
  },
  {
    title: "Conversion SaaS Dashboard",
    category: "UI/UX",
    region: "United Kingdom",
    metric: "-42% Onboarding Drop-off",
    summary:
      "Clean analytics dashboard UI and design system built for clarity, speed, and enterprise usability.",
    video: "/Video/video2.mp4",
    href: "/creativedesign/uianduxdesign",
  },
];

export default function WorkView() {
  const [selected, setSelected] = useState("All");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".work-card",
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, duration: 0.55, ease: "power3.out" }
      );
    });

    return () => ctx.revert();
  }, [selected]);

  const filtered =
    selected === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === selected);

  return (
    <div className="overflow-hidden min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <section className="px-5 py-10 sm:px-10 sm:py-14 md:px-20 md:py-16">
          <div className="flex flex-col-reverse gap-8 md:flex-row items-center md:justify-between">
            <div className="flex flex-col basis-full md:basis-[60%] text-center md:text-left">
              <p className="tracking-[10px] sm:tracking-[12px] text-purple-900 font-poppins text-xs sm:text-sm font-semibold uppercase mb-3">
                OUR WORK
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-7xl font-sans leading-tight text-gray-900">
                <span>Selected</span>{" "}
                <span className="font-semibold text-purple-900">
                  Case Studies
                </span>
              </h1>
              <p className="text-gray-600 font-lato text-base sm:text-lg mt-5 max-w-2xl mx-auto md:mx-0">
                Explore how our Chennai studio partners with ambitious brands
                around the world to craft standout identities, campaigns, and
                films.
              </p>
            </div>

            <OptimizedImage
              priority
              src={creativeDesignHeroImg.src}
              alt="Aryu Agency portfolio showcase"
              width={340}
              height={340}
              decoding="async"
              className="w-48 sm:w-64 md:w-80 h-auto"
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter case studies by discipline"
            className="flex gap-2 sm:gap-3 flex-wrap my-10"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selected === cat}
                onClick={() => setSelected(cat)}
                className={`px-5 py-2.5 rounded-3xl border text-sm sm:text-base font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 ${
                  selected === cat
                    ? "bg-violet-800 text-white border-violet-800 shadow-md"
                    : "bg-white text-gray-700 border-gray-300 hover:border-violet-800 hover:text-violet-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((study) => (
              <article
                key={study.title}
                className="work-card group rounded-[32px] border border-gray-200 bg-white overflow-hidden shadow-sm hover:shadow-xl hover:border-violet-300 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-64 sm:h-72 bg-[#1a0133] overflow-hidden">
                  <LazyVideo
                    playOn="hover"
                    src={study.video}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-medium">
                      {study.category}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-violet-700/80 backdrop-blur-md text-white text-xs font-medium">
                      {study.region}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 gap-4">
                  <div>
                    <p className="text-violet-800 font-poppins font-semibold text-sm">
                      {study.metric}
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mt-1">
                      {study.title}
                    </h2>
                    <p className="text-gray-600 mt-3 text-sm sm:text-base leading-relaxed">
                      {study.summary}
                    </p>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={study.href}
                      className="inline-flex items-center gap-2 text-violet-800 font-semibold hover:text-purple-950 transition-colors"
                    >
                      <span>Explore Related Service</span>
                      <GoArrowUpRight className="w-5 h-5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
