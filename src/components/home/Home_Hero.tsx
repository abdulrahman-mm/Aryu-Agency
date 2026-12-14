"use client";

import { useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LazyVideo from "@/components/LazyVideo";

gsap.registerPlugin(ScrollTrigger);

export default function Home_Hero() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-video-frame",
        { width: "620px", height: "320px", borderRadius: "24px" },
        {
          width: "100vw",
          height: "100vh",
          scale: 1.06,
          transformOrigin: "center center",
          ease: "power3.out",
          borderRadius: 0,
          scrollTrigger: {
            trigger: ".hero-video-frame",
            start: "top 40%",
            end: "top top",
            scrub: 1.2,
          },
        }
      );

      gsap.fromTo(
        ".inverted-text",
        { opacity: 0.8, y: 24, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.1,
          duration: 0.9,
          ease: "power3.out",
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center h-full min-h-[100dvh] pt-24 pb-10 overflow-hidden">
      <LazyVideo
        eager
        className="hero-video-frame cursor-pointer object-cover rounded-2xl md:rounded-3xl w-[92vw] sm:w-[82vw] md:w-full h-[52vh] sm:h-[70vh] md:h-[85vh] lg:h-[95vh] shadow-2xl"
        src="/Video/homevideo_compressed1.mp4"
      />

      <div
        className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-4"
        style={{
          mixBlendMode: "difference",
          color: "white",
        }}
      >
        <p className="inverted-text text-xs sm:text-sm uppercase tracking-[6px] sm:tracking-[10px] font-poppins font-medium mb-4 opacity-90">
          Chennai HQ • Global Creative Studio
        </p>
        <h1 className="font-poppins font-bold leading-[1.02] flex flex-col items-center">
          <span className="inverted-text text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl">
            SHAPING
          </span>
          <span className="inverted-text text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl">
            TOMORROW&apos;S BRANDS
          </span>
        </h1>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4">
        <Link
          href="/services"
          className="px-5 py-2.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs sm:text-sm font-medium hover:bg-white hover:text-purple-950 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Explore Services
        </Link>
        <Link
          href="/work"
          className="px-5 py-2.5 rounded-full bg-violet-700/90 backdrop-blur-md border border-violet-400/30 text-white text-xs sm:text-sm font-medium hover:bg-violet-600 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          View Our Work
        </Link>
      </div>
    </div>
  );
}
