import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GoArrowUpRight } from "react-icons/go";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LazyVideo from "../LazyVideo";
import biokosmetics from "../../assets/biokosmetics.svg";
import urban from "../../assets/urban.svg";
import gadgetmart from "../../assets/gadgetmart.png";
import delta from "../../assets/delta.svg";
import conversion from "../../assets/conversion.svg";
import skincare from "../../assets/skincare-usa.svg";

gsap.registerPlugin(ScrollTrigger);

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
      "Creativity should perform. We pair aesthetic excellence with data-backed execution to drive engagement, leads, and growth.",
    tags: ["Performance", "Conversion", "Scale"],
  },
];

const WHY_ARYU = [
  "End-to-End Creative, Marketing & Video Under One Roof",
  "Tailored Strategies for Startups & Growing Enterprises",
  "Fast, Transparent Collaboration & Dedicated Support",
  "Consistent Brand Language Across Print, Web & Social",
];

const AboutUs_Main = () => {
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".about-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              once: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div>
      {/* Story & Creative Potential Section */}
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
            ambitious businesses to transform ideas into impactful brand
            experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="about-reveal bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm flex items-center gap-6">
            <LazyVideo
              src="/Video/glowingball.mp4"
              className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl object-contain shrink-0 bg-black"
            />
            <div>
              <h3 className="text-2xl sm:text-3xl font-lato font-semibold text-gray-900">
                Crafting Ideas
              </h3>
              <p className="text-gray-600 font-lato mt-2 text-sm sm:text-base">
                Creative strategies that bring your vision to life and set your
                brand apart in competitive markets.
              </p>
            </div>
          </div>

          <div className="about-reveal bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm flex items-center gap-6">
            <LazyVideo
              src="/Video/glowingball.mp4"
              className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl object-contain shrink-0 bg-black"
            />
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

      {/* Trusted By Brands Marquee */}
      <section
        aria-label="Brands we have worked with"
        className="overflow-hidden bg-[#2a014f] w-full flex items-center py-6 sm:py-8"
      >
        <div className="flex gap-16 sm:gap-20 px-5 sm:px-20 animate-marquee whitespace-nowrap items-center">
          {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, index) => (
            <img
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

      {/* Core Values Section (Deep Violet Theme) */}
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
            className="h-12 w-12 md:h-16 md:w-16 lg:h-20 lg:w-20 relative rounded-full bg-white flex items-center justify-center shrink-0"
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

      {/* Why Partner With Us + CTA */}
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
              <button
                type="button"
                onClick={() => handleNavigate("/services")}
                className="relative h-12 sm:h-14 px-7 rounded-2xl text-white font-semibold bg-violet-800 hover:bg-violet-900 hover:scale-105 transition-all duration-300 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                Explore Services
              </button>
              <button
                type="button"
                onClick={() => handleNavigate("/contactus")}
                className="h-12 sm:h-14 px-7 rounded-2xl text-purple-950 font-semibold border-2 border-purple-900 hover:bg-purple-900 hover:text-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-700"
              >
                Contact Us
              </button>
            </div>
          </div>

          <div className="about-reveal rounded-[40px] bg-gradient-to-br from-[#2a014f] via-purple-900 to-violet-800 text-white p-8 sm:p-12 shadow-xl">
            <p className="font-pinyon text-4xl sm:text-5xl text-violet-200 mb-2">
              Let’s Create
            </p>
            <h3 className="text-2xl sm:text-4xl font-bold leading-snug">
              Have an ambitious idea? Let’s turn it into your brand’s next
              chapter.
            </h3>
            <p className="text-violet-100 mt-4 text-sm sm:text-base leading-relaxed">
              Visit us in Chennai or reach out online to schedule a discovery
              call with our creative and strategy team.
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
    </div>
  );
};

export default AboutUs_Main;
