"use client";

import { useEffect } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CAPABILITIES = [
  { label: "PRODUCT PHOTOSHOOT", href: "/videoproduction" },
  { label: "Corporate Video", href: "/videoproduction" },
  { label: "TV Commercial", href: "/videoproduction" },
  { label: "Ad Film Shoot", href: "/videoproduction" },
  { label: "Pay-Per-Click Advertising", href: "/digitalmarketing" },
  { label: "Content Marketing", href: "/digitalmarketing" },
  { label: "Brand Promotion Design", href: "/creativedesign/brandpromotiondesign" },
  { label: "UI and UX Design", href: "/creativedesign/uianduxdesign" },
  { label: "Search Engine Optimization", href: "/digitalmarketing" },
  { label: "Digital Design", href: "/creativedesign/digitaldesign" },
  { label: "Video Editing", href: "/videoproduction" },
  { label: "Social Media Video", href: "/videoproduction" },
  { label: "Email Marketing", href: "/digitalmarketing" },
];

export default function Home_How_Can_I_Assist_You() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".assist-pill",
        { y: 26, opacity: 0, scale: 0.94 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.04,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#assist-box",
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".assist-heading",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".assist-heading",
            start: "top 85%",
            once: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="overflow-hidden bg-white">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col md:flex-row px-5 py-8 sm:px-10 sm:py-12 md:px-20 md:py-16 items-center justify-between gap-6">
          <h2 className="assist-heading text-3xl sm:text-4xl lg:text-5xl font-sans font-semibold text-gray-900 basis-[35%] text-center md:text-left">
            How can we assist you?
          </h2>
          <p className="assist-heading text-gray-600 basis-[40%] font-poppins text-base sm:text-lg lg:text-xl text-center md:text-left">
            Your vision, our mission. We transform ideas into a compelling brand
            story that resonates globally.
          </p>
        </div>

        <div
          id="assist-box"
          className="flex flex-wrap justify-center gap-3 px-5 pb-12 sm:px-10 sm:pb-16 md:px-28 md:pb-24"
        >
          {CAPABILITIES.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="assist-pill px-5 py-3.5 uppercase cursor-pointer bg-white hover:bg-[#2a014f] hover:text-white hover:border-[#2a014f] hover:-translate-y-1 hover:rotate-[-1.5deg] hover:shadow-lg text-gray-700 border border-gray-300 rounded-3xl text-xs sm:text-sm lg:text-base font-medium text-center transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
