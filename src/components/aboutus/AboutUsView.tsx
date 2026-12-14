"use client";

import { useEffect } from "react";
import Link from "next/link";
import { GoArrowUpRight } from "react-icons/go";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LazyVideo from "@/components/LazyVideo";
import contactusHeroImg from "@/assets/contactus_hero_image.svg";
import biokosmetics from "@/assets/biokosmetics.svg";
import urban from "@/assets/urban.svg";
import gadgetmart from "@/assets/gadgetmart.png";
import delta from "@/assets/delta.svg";
import conversion from "@/assets/conversion.svg";
import skincare from "@/assets/skincare-usa.svg";
import OptimizedImage from "@/components/OptimizedImage";
import GlowOrb from "@/components/GlowOrb";

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHTS = [
  { value: "150+", label: "Projects Delivered" },
  { value: "50+", label: "Global Brands Elevated" },
  { value: "360°", label: "Creative Studio" },
  { value: "99%", label: "Client Satisfaction" },
];

const CLIENT_LOGOS = [
  { src: biokosmetics, alt: "Biokosmetics" },
  { src: urban, alt: "Urban" },
  { src: gadgetmart, alt: "Gadget Mart" },
  { src: delta, alt: "Delta" },
  { src: conversion, alt: "Conversion" },
  { src: skincare, alt: "Skincare USA" },
];

const CORE_VALUES = [
  {
    number: "01",
    title: "Bold Creativity",
    description:
      "We challenge ordinary conventions with daring ideas, memorable visual systems, and stories that cut through digital noise.",
    tags: ["Originality", "Visual Craft", "Brand Voice"],
  },
  {
    number: "02",
    title: "Human-Centered Strategy",
    description:
      "Every design, campaign, and video is rooted in audience psychology so your brand builds genuine, lasting relationships.",
    tags: ["Audience Insight", "UX Thinking", "Clarity"],
  },
  {
    number: "03",
    title: "Measurable Impact",
    description:
      "Creativity should perform. We pair aesthetic excellence with data-backed execution to drive engagement, leads, and global growth.",
    tags: ["Performance", "Conversion", "Scale"],
  },
];

const WHY_ARYU = [
  "End-to-End Creative, Marketing & Video Under One Roof",
  "Chennai-Based Studio Serving Clients Across 12+ Countries",
  "Fast, Transparent Collaboration & Dedicated Support",
  "Consistent Brand Language Across Print, Web & Social",
];

export default function AboutUsView() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-hero-stagger",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, stagger: 0.08, duration: 0.65, ease: "power3.out" }
      );
      gsap.utils.toArray<HTMLElement>(".about-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="overflow-hidden min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="px-5 py-10 sm:px-10 sm:py-14 md:px-20 md:py-16">
          <div className="flex flex-col-reverse gap-8 md:flex-row items-center md:justify-between">
            <div className="flex flex-col basis-full md:basis-[60%] text-center md:text-left">
              <p className="about-hero-stagger tracking-[10px] sm:tracking-[12px] text-purple-900 font-poppins text-xs sm:text-sm font-semibold uppercase mb-3">
                ABOUT US
              </p>
              <h1 className="about-hero-stagger text-3xl sm:text-5xl lg:text-7xl font-sans leading-tight text-gray-900">
                <span>The Art of</span>{" "}
                <span className="font-semibold text-purple-900">
                  Bold Disruption
                </span>
              </h1>
              <p className="about-hero-stagger text-gray-600 font-lato text-base sm:text-lg mt-5 max-w-2xl mx-auto md:mx-0">
                Aryu Agency is a multidisciplinary creative, digital marketing,
                and video production studio headquartered in Chennai, India,
                helping ambitious brands scale worldwide.
              </p>
            </div>

            <OptimizedImage
              priority
              src={contactusHeroImg.src}
              alt="Aryu Agency creative studio emblem"
              width={360}
              height={360}
              decoding="async"
              className="about-hero-stagger w-52 sm:w-64 md:w-80 lg:w-96 h-auto"
            />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 my-12 md:my-16">
            {HIGHLIGHTS.map((stat) => (
              <div
                key={stat.label}
                className="about-hero-stagger rounded-3xl border border-gray-200 bg-white p-6 text-center shadow-sm hover:border-violet-700 hover:shadow-md transition-all duration-200"
              >
                <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-purple-900 font-poppins">
                  {stat.value}
                </p>
                <p className="text-gray-600 text-sm sm:text-base mt-2 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative rounded-3xl overflow-hidden shadow-lg bg-[#1a0133] h-64 sm:h-80">
              <LazyVideo
                src="/Video/home_herovideo1_compressed.mp4"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex flex-col justify-end p-6">
                <span className="text-xs uppercase tracking-widest text-violet-300 font-semibold">
                  Our Craft
                </span>
                <p className="text-white text-xl sm:text-2xl font-semibold mt-1">
                  Designing Tomorrow&apos;s Iconic Brands
                </p>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden shadow-lg bg-[#1a0133] h-64 sm:h-80">
              <LazyVideo
                src="/Video/home_The_Art_of_Bold_Disruption_video_compressed.mp4"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex flex-col justify-end p-6">
                <span className="text-xs uppercase tracking-widest text-violet-300 font-semibold">
                  Our Vision
                </span>
                <p className="text-white text-xl sm:text-2xl font-semibold mt-1">
                  Where Strategy Meets Storytelling
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Story & Creative Potential */}
        <section className="bg-[#fbfbfb] px-5 py-14 sm:px-10 md:px-20 md:py-20">
          <div className="flex flex-col md:flex-row items-start justify-between gap-8 mb-14">
            <h2 className="text-3xl sm:text-5xl font-sans font-semibold text-gray-900 basis-full md:basis-[50%]">
              Creative design, smart marketing, and engaging videos – all in one
              place.
            </h2>
            <p className="text-gray-600 font-lato text-base sm:text-lg basis-full md:basis-[42%] leading-relaxed">
              At Aryu Enterprises Private Limited, we believe great brands are
              built at the intersection of daring imagination and disciplined
              strategy. From our studio in Aminjikarai, Chennai, we partner with
              ambitious businesses globally to transform ideas into impactful
              brand experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="about-reveal bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm flex items-center gap-6">
              <GlowOrb className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl shrink-0 bg-black" />
              <div>
                <h3 className="text-2xl sm:text-3xl font-lato font-semibold text-gray-900">
                  Crafting Ideas
                </h3>
                <p className="text-gray-600 font-lato mt-2 text-sm sm:text-base">
                  Creative strategies that bring your vision to life and set
                  your brand apart in competitive global markets.
                </p>
              </div>
            </div>

            <div className="about-reveal bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm flex items-center gap-6">
              <GlowOrb className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl shrink-0 bg-black" />
              <div>
                <h3 className="text-2xl sm:text-3xl font-lato font-semibold text-gray-900">
                  Creative Potential
                </h3>
                <p className="text-gray-600 font-lato mt-2 text-sm sm:text-base">
                  Driving your brand forward with creativity that sparks
                  innovation, loyalty, and measurable growth.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Marquee */}
        <section
          aria-label="Brands we have worked with"
          className="overflow-hidden bg-[#2a014f] w-full flex items-center py-6 sm:py-8"
        >
          <div className="flex gap-16 sm:gap-20 px-5 sm:px-20 animate-marquee whitespace-nowrap items-center">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, index) => (
              <OptimizedImage
                key={`${logo.alt}-${index}`}
                src={logo.src}
                alt={index < CLIENT_LOGOS.length ? logo.alt : ""}
                aria-hidden={index >= CLIENT_LOGOS.length}
                loading="lazy"
                decoding="async"
                className="h-10 sm:h-12 w-auto object-contain shrink-0"
              />
            ))}
          </div>
        </section>

        {/* Core Values */}
        <section className="bg-[#2a014f] text-white px-5 py-16 sm:px-10 md:px-20 md:py-24">
          <div className="flex items-center justify-between mb-12 md:mb-16">
            <div>
              <p className="text-xs sm:text-sm uppercase tracking-[8px] text-violet-300 font-poppins mb-2">
                OUR PHILOSOPHY
              </p>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-semibold">
                What Drives Us
              </h2>
            </div>
            <div
              aria-hidden="true"
              className="h-12 w-12 md:h-16 md:w-16 lg:h-20 lg:w-20 rounded-full bg-white flex items-center justify-center shrink-0"
            >
              <GoArrowUpRight className="w-7 h-7 md:w-9 md:h-9 text-violet-700" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {CORE_VALUES.map((val) => (
              <article
                key={val.number}
                className="about-reveal bg-white text-gray-900 rounded-[36px] rounded-tr-[90px] p-8 flex flex-col justify-between gap-6 shadow-xl"
              >
                <div>
                  <span className="text-violet-800 font-poppins font-bold text-2xl">
                    {val.number}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-semibold mt-3">
                    {val.title}
                  </h3>
                  <p className="text-gray-600 mt-4 text-sm sm:text-base leading-relaxed">
                    {val.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {val.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-gray-800 rounded-full px-3 py-1 text-xs font-medium text-gray-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Why Aryu + CTA */}
        <section className="bg-white px-5 py-16 sm:px-10 md:px-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="about-reveal">
              <p className="text-xs sm:text-sm uppercase tracking-[8px] text-purple-900 font-poppins font-semibold mb-2">
                WHY ARYU AGENCY
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900 mb-6">
                Built for Brands Ready to Stand Out
              </h2>
              <ul className="space-y-4">
                {WHY_ARYU.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-gray-700 text-base sm:text-lg"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 w-3 h-3 rounded-full bg-violet-700 shrink-0"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-4 mt-8">
                <Link
                  href="/services"
                  className="inline-flex items-center h-12 sm:h-14 px-7 rounded-2xl text-white font-semibold bg-violet-800 hover:bg-violet-900 hover:scale-105 transition-all duration-300 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  Explore Services
                </Link>
                <Link
                  href="/contactus"
                  className="inline-flex items-center h-12 sm:h-14 px-7 rounded-2xl text-purple-950 font-semibold border-2 border-purple-900 hover:bg-purple-900 hover:text-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-700"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="about-reveal rounded-[40px] bg-gradient-to-br from-[#2a014f] via-purple-900 to-violet-800 text-white p-8 sm:p-12 shadow-xl">
              <p className="font-pinyon text-4xl sm:text-5xl text-violet-200 mb-2">
                Let&apos;s Create
              </p>
              <h3 className="text-2xl sm:text-4xl font-bold leading-snug">
                Have an ambitious idea? Let&apos;s turn it into your brand&apos;s
                next chapter.
              </h3>
              <p className="text-violet-100 mt-4 text-sm sm:text-base leading-relaxed">
                Visit us in Chennai or reach out online to schedule a discovery
                call with our global creative and strategy team.
              </p>
              <div className="mt-8 pt-6 border-t border-white/20 text-sm text-violet-100 space-y-1">
                <p className="font-semibold text-white">
                  Aryu Enterprises Private Limited
                </p>
                <p>
                  No 33/14, Ground floor, Jayammal St, Ayyavoo Colony,
                  Aminjikarai, Chennai, India.
                </p>
                <p>Contact: +91 99947 15106</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
