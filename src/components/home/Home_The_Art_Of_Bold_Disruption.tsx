"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LazyVideo from "@/components/LazyVideo";
import biokosmetics from "@/assets/biokosmetics.svg";
import urban from "@/assets/urban.svg";
import gadgetmart from "@/assets/gadgetmart.png";
import delta from "@/assets/delta.svg";
import conversion from "@/assets/conversion.svg";
import skincare from "@/assets/skincare-usa.svg";
import OptimizedImage from "@/components/OptimizedImage";
import GlowOrb from "@/components/GlowOrb";

gsap.registerPlugin(ScrollTrigger);

const CLIENT_LOGOS = [
  { src: biokosmetics, alt: "Biokosmetics" },
  { src: urban, alt: "Urban" },
  { src: gadgetmart, alt: "Gadget Mart" },
  { src: delta, alt: "Delta" },
  { src: conversion, alt: "Conversion" },
  { src: skincare, alt: "Skincare USA" },
];

export default function Home_The_Art_Of_Bold_Disruption() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".bold-disruption-reveal",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".bold-disruption-section",
            start: "top 80%",
            once: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="bold-disruption-section bg-[#fbfbfb]">
      <div className="flex flex-col px-5 py-12 sm:px-10 sm:py-16 md:px-20 md:py-24 gap-16">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          <h2 className="bold-disruption-reveal text-4xl sm:text-6xl font-sans font-semibold text-gray-900 basis-full md:basis-[55%] text-center md:text-left">
            The Power of Daring Ideas
          </h2>
          <p className="bold-disruption-reveal text-gray-600 font-lato text-lg text-center md:text-left basis-full md:basis-[34%] leading-relaxed">
            When creativity meets ambition, we build brands that engage and
            deliver. Rooted in Chennai and serving clients globally, we blend
            innovation with strategy to create brands that perform.
          </p>
        </div>

        <div className="bold-disruption-reveal flex flex-col xl:flex-row items-center lg:items-start lg:justify-between gap-8 sm:gap-10 md:gap-16">
          <LazyVideo
            className="h-52 sm:h-72 w-full rounded-3xl object-cover lg:basis-[42%] bg-[#1a0133] shadow-lg"
            src="/Video/home_herovideo1_compressed.mp4"
          />

          <div className="flex flex-col justify-between gap-8 w-full">
            <div className="flex flex-row items-center xl:justify-end gap-6 sm:gap-8 p-4 rounded-3xl hover:bg-white hover:shadow-md transition-all duration-300">
              <div className="flex flex-col gap-2 text-center md:text-left">
                <h3 className="text-2xl sm:text-4xl font-lato font-medium text-gray-900">
                  Crafting Ideas
                </h3>
                <p className="text-gray-600 font-lato">
                  Creative strategies that bring your vision to life and set
                  your brand apart.
                </p>
              </div>
              <GlowOrb className="h-20 w-28 md:h-24 md:w-36 rounded-3xl bg-black shrink-0" />
            </div>

            <div className="flex items-center xl:justify-end gap-6 sm:gap-8 p-4 rounded-3xl hover:bg-white hover:shadow-md transition-all duration-300">
              <GlowOrb className="h-24 w-28 md:h-32 md:w-36 rounded-3xl bg-black shrink-0" />

              <div className="flex flex-col gap-2 text-center md:text-left">
                <h3 className="text-2xl sm:text-4xl font-lato font-medium text-gray-900">
                  Creative Potential
                </h3>
                <p className="text-gray-600 font-lato">
                  Driving your brand forward with creativity that sparks
                  innovation across global markets.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-label="Global brands we partner with"
        className="overflow-hidden bg-[#2a014f] w-full flex items-center py-5 sm:py-7"
      >
        <div className="flex gap-16 sm:gap-20 px-5 sm:px-20 animate-marquee whitespace-nowrap items-center">
          {CLIENT_LOGOS.map((logo, index) => (
            <OptimizedImage
              key={index}
              src={logo.src}
              alt={logo.alt}
              loading="lazy"
              decoding="async"
              className="h-11 sm:h-14 w-auto object-contain shrink-0"
            />
          ))}
          {CLIENT_LOGOS.map((logo, index) => (
            <OptimizedImage
              key={`dup-${index}`}
              src={logo.src}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="h-11 sm:h-14 w-auto object-contain shrink-0"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
