"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { GoArrowUpRight } from "react-icons/go";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LazyVideo from "@/components/LazyVideo";
import creativeDesignHeroImg from "@/assets/creative_design_hero_image.svg";
import brandIdentityImg from "@/assets/creativedesign_brandidentitydesign.svg";
import uiuxImg from "@/assets/creativedesign_uiuxdesign.svg";
import digitalDesignImg from "@/assets/creativedesign_digitaldesign.svg";
import brandPromotionImg from "@/assets/creativedesign_brandpromotiondesign.svg";
import OptimizedImage from "@/components/OptimizedImage";

gsap.registerPlugin(ScrollTrigger);

const SERVICE_CATEGORIES = [
  { id: "all", label: "All Services" },
  { id: "creative", label: "Creative Design" },
  { id: "marketing", label: "Digital Marketing" },
  { id: "video", label: "Video Production" },
  { id: "uiux", label: "UI & UX Design" },
  { id: "brand", label: "Brand Identity" },
  { id: "promotion", label: "Brand Promotion" },
];

const CORE_SERVICES = [
  {
    id: "creative",
    title: "Creative Design",
    description:
      "Creative design transforms your brand with captivating visuals and impactful solutions. From branding to unique ideas, we bring your vision to life.",
    video: "/Video/ourservice_creativedesign_compressed_1.mp4",
    href: "/creativedesign",
    tags: ["Brand Identity Design", "UI and UX Design", "Digital Design"],
  },
  {
    id: "marketing",
    title: "Digital Marketing",
    description:
      "Digital marketing goes beyond metrics—it is about creating meaningful relationships. We craft strategies that connect, engage, and scale globally.",
    video: "/Video/ourservice_digitalmarketing.mp4",
    href: "/digitalmarketing",
    tags: ["Social Media Marketing", "Content Marketing", "Email Marketing"],
  },
  {
    id: "video",
    title: "Video Production",
    description:
      "Bringing ideas to life with captivating visuals and storytelling. Engaging videos that enhance your brand's impact across every platform.",
    video: "/Video/ourservice_videoproduction.mp4",
    href: "/videoproduction",
    tags: ["Corporate Video", "TV Commercial", "Video Editing"],
  },
];

const SPECIALIZED_SERVICES = [
  {
    id: "brand",
    title: "Brand Identity Design",
    description:
      "Logos, business cards, ID cards, letterheads, and cohesive visual systems that define your brand's essence.",
    image: brandIdentityImg.src,
    href: "/creativedesign/brandidentitydesign",
  },
  {
    id: "uiux",
    title: "UI and UX Design",
    description:
      "User-friendly websites, mobile apps, and intuitive dashboards crafted to turn visitors into loyal customers.",
    image: uiuxImg.src,
    href: "/creativedesign/uianduxdesign",
  },
  {
    id: "creative",
    title: "Digital Design",
    description:
      "Scroll-stopping web banners, Google Ads creatives, and campaign visuals engineered to convert.",
    image: digitalDesignImg.src,
    href: "/creativedesign/digitaldesign",
  },
  {
    id: "promotion",
    title: "Brand Promotion Design",
    description:
      "Brochures, flyers, standees, billboards, and print ads that command attention offline and online.",
    image: brandPromotionImg.src,
    href: "/creativedesign/brandpromotiondesign",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    description:
      "Deep-dive research into your brand, audience, competitors, and global market opportunities.",
  },
  {
    step: "02",
    title: "Strategize",
    description:
      "A tailored creative and growth roadmap aligned with measurable business goals.",
  },
  {
    step: "03",
    title: "Create",
    description:
      "High-craft design, video, and campaign execution built with precision and speed.",
  },
  {
    step: "04",
    title: "Launch & Scale",
    description:
      "Continuous optimization, performance tracking, and creative iteration for lasting growth.",
  },
];

export default function ServicesView() {
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".services-hero-stagger",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, stagger: 0.08, duration: 0.65, ease: "power3.out" }
      );
      gsap.utils.toArray<HTMLElement>(".services-reveal-card").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 85%", once: true },
          }
        );
      });
    });

    return () => ctx.revert();
  }, [activeCategory]);

  const filteredCore =
    activeCategory === "all" ||
    ["creative", "marketing", "video"].includes(activeCategory)
      ? activeCategory === "all"
        ? CORE_SERVICES
        : CORE_SERVICES.filter((s) => s.id === activeCategory)
      : CORE_SERVICES;

  const filteredSpecialized =
    activeCategory === "all" ||
    ["brand", "uiux", "promotion", "creative"].includes(activeCategory)
      ? activeCategory === "all"
        ? SPECIALIZED_SERVICES
        : SPECIALIZED_SERVICES.filter((s) => s.id === activeCategory)
      : SPECIALIZED_SERVICES;

  return (
    <div className="overflow-hidden min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="px-5 py-10 sm:px-10 sm:py-14 md:px-20 md:py-16">
          <div className="flex flex-col-reverse gap-8 md:flex-row items-center md:justify-between">
            <div className="flex flex-col basis-full md:basis-[60%] text-center md:text-left">
              <p className="services-hero-stagger tracking-[10px] sm:tracking-[12px] text-purple-900 font-poppins text-xs sm:text-sm font-semibold uppercase mb-3">
                OUR SERVICES
              </p>
              <h1 className="services-hero-stagger text-3xl sm:text-5xl lg:text-7xl font-sans leading-tight text-gray-900">
                <span>Crafting</span>{" "}
                <span className="font-semibold text-purple-900">
                  Digital Excellence
                </span>{" "}
                <span>That Scales</span>
              </h1>
              <p className="services-hero-stagger text-gray-600 font-lato text-base sm:text-lg mt-5 max-w-2xl mx-auto md:mx-0">
                From bold brand identities and high-converting digital campaigns
                to cinematic video production, we deliver end-to-end creative
                solutions from Chennai for brands worldwide.
              </p>
            </div>

            <OptimizedImage
              priority
              src={creativeDesignHeroImg.src}
              alt="Aryu Agency creative services illustration"
              width={360}
              height={360}
              decoding="async"
              className="services-hero-stagger w-52 sm:w-64 md:w-80 lg:w-96 h-auto"
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex gap-2 sm:gap-3 items-center flex-wrap my-10 md:my-14"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2.5 sm:px-5 sm:py-3 rounded-3xl border text-sm sm:text-base font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 ${
                    isActive
                      ? "bg-violet-800 text-white border-violet-800 shadow-md"
                      : "text-gray-700 border-gray-300 hover:text-violet-800 hover:border-violet-800 bg-white"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="md:col-span-2 relative rounded-3xl overflow-hidden shadow-lg bg-[#1a0133] h-64 sm:h-80">
              <LazyVideo
                src="/Video/ourservice_creativedesign_compressed_1.mp4"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex flex-col justify-end p-6">
                <span className="text-xs uppercase tracking-widest text-violet-300 font-semibold">
                  360° Creative Studio
                </span>
                <p className="text-white text-xl sm:text-2xl font-semibold mt-1">
                  Strategy, Design &amp; Motion Under One Roof
                </p>
              </div>
            </div>
            <div className="relative rounded-3xl overflow-hidden shadow-lg bg-[#1a0133] h-64 sm:h-80">
              <LazyVideo
                src="/Video/ourservice_videoproduction.mp4"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex flex-col justify-end p-6">
                <span className="text-xs uppercase tracking-widest text-violet-300 font-semibold">
                  Visual Storytelling
                </span>
                <p className="text-white text-xl font-semibold mt-1">
                  Built for Modern Brands
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Pillars */}
        <section className="bg-[#2a014f] text-white px-5 py-14 sm:px-10 sm:py-16 md:px-20 md:py-24">
          <div className="flex items-center justify-between mb-12 md:mb-16">
            <div>
              <p className="text-xs sm:text-sm uppercase tracking-[8px] text-violet-300 font-poppins mb-2">
                CORE PILLARS
              </p>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-semibold">
                What We Do Best
              </h2>
            </div>
            <div
              aria-hidden="true"
              className="h-12 w-12 md:h-16 md:w-16 lg:h-20 lg:w-20 rounded-full bg-white flex items-center justify-center shrink-0"
            >
              <GoArrowUpRight className="w-7 h-7 md:w-9 md:h-9 text-violet-700" />
            </div>
          </div>

          <div className="flex flex-col gap-12">
            {filteredCore.map((service) => (
              <article
                key={service.id}
                className="services-reveal-card rounded-[40px] md:rounded-[50px] rounded-tr-[100px] md:rounded-tr-[150px] text-black flex flex-col-reverse md:flex-row justify-between gap-8 items-center bg-white overflow-hidden shadow-2xl"
              >
                <div className="flex flex-col py-8 px-6 sm:px-12 lg:px-14 gap-6 basis-full md:basis-[55%]">
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900">
                    {service.title}
                  </h3>

                  <div className="flex gap-2.5 flex-wrap">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border-2 border-gray-800 rounded-full px-3 py-1 sm:px-4 sm:py-1.5 text-gray-700 text-xs sm:text-sm font-medium hover:text-white hover:bg-violet-800 hover:border-violet-800 transition-colors duration-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">
                    {service.description}
                  </p>

                  <Link
                    href={service.href}
                    className="relative inline-flex items-center gap-2 h-12 sm:h-14 w-fit px-6 sm:px-8 rounded-2xl text-white text-sm sm:text-base lg:text-lg font-semibold bg-violet-800 hover:bg-violet-900 hover:scale-105 overflow-hidden shadow-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    <span>FIND OUT MORE</span>
                    <GoArrowUpRight className="w-5 h-5" aria-hidden="true" />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -left-full w-24 h-full bg-gradient-to-r from-transparent via-white to-transparent opacity-60 animate-shine"
                    />
                  </Link>
                </div>

                <div className="w-full md:w-[320px] lg:w-[420px] xl:w-[540px] h-64 sm:h-80 md:h-[420px] shrink-0">
                  <LazyVideo
                    playOn="hover"
                    src={service.video}
                    className="w-full h-full object-cover rounded-tr-[100px] md:rounded-tr-[150px]"
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Specialized Capabilities */}
        <section className="bg-[#fbfbfb] px-5 py-16 sm:px-10 md:px-20 md:py-24">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <p className="text-xs sm:text-sm uppercase tracking-[8px] text-purple-900 font-poppins font-semibold mb-2">
                SPECIALIZED CAPABILITIES
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900">
                Tailored Design Disciplines
              </h2>
            </div>
            <p className="text-gray-600 font-lato text-base sm:text-lg max-w-md">
              Explore our dedicated design practices built to solve specific
              brand and product challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredSpecialized.map((item) => (
              <article
                key={item.title}
                className="services-reveal-card group bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl hover:border-violet-300 transition-all duration-300 flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <OptimizedImage
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    width={140}
                    height={140}
                    className="w-32 h-32 sm:w-36 sm:h-36 object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="flex flex-col gap-3 text-center sm:text-left">
                    <h3 className="text-2xl font-semibold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex justify-center sm:justify-end">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-violet-800 font-semibold hover:text-purple-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-lg px-2 py-1"
                  >
                    <span>Explore {item.title}</span>
                    <GoArrowUpRight className="w-5 h-5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Process & CTA */}
        <section className="bg-white px-5 py-16 sm:px-10 md:px-20 md:py-20 border-t border-gray-100">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[8px] text-purple-900 font-poppins font-semibold mb-2">
              HOW WE WORK
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900">
              Our Creative Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="services-reveal-card rounded-3xl border border-gray-200 p-6 sm:p-8 hover:border-violet-700 hover:shadow-lg transition-all duration-300 bg-[#fbfbfb]"
              >
                <span className="inline-block text-3xl font-bold text-violet-800 font-poppins mb-4">
                  {item.step}
                </span>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-[40px] bg-gradient-to-r from-[#2a014f] via-purple-900 to-violet-800 text-white p-8 sm:p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
            <div className="text-center md:text-left">
              <h2 className="text-2xl sm:text-4xl font-semibold">
                Ready to elevate your brand?
              </h2>
              <p className="text-violet-100 mt-2 text-base sm:text-lg max-w-xl">
                Let&apos;s collaborate on your next creative design, marketing, or
                video production project.
              </p>
            </div>
            <Link
              href="/contactus"
              className="bg-white text-purple-950 font-semibold px-8 py-4 rounded-full hover:bg-violet-100 hover:scale-105 transition-all duration-300 shadow-md shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Start a Project
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
