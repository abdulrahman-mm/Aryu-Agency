"use client";

import { useEffect } from "react";
import Link from "next/link";
import { IoIosArrowDroprightCircle } from "react-icons/io";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import LazyVideo from "@/components/LazyVideo";

gsap.registerPlugin(ScrollTrigger);

export default function Home_BeginYourCreativeJourney() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "#creative-journey",
        { scale: 0.92, borderRadius: "32px" },
        {
          scale: 1.04,
          borderRadius: "24px",
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#creative-journey",
            start: "top 80%",
            end: "bottom 20%",
            scrub: 1.5,
          },
        }
      );

      gsap.fromTo(
        "#text-div .journey-line",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#creative-journey",
            start: "top 75%",
            once: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="overflow-hidden my-12 px-4 sm:px-8">
      <div
        id="creative-journey"
        className="relative h-96 sm:h-[420px] w-full sm:w-11/12 lg:w-[74vw] mx-auto rounded-3xl overflow-hidden bg-[#1a0133] shadow-2xl"
      >
        <div className="absolute inset-0 bg-black/55 rounded-3xl z-10" />

        <LazyVideo
          src="/Video/home_The_Art_of_Bold_Disruption_video_compressed.mp4"
          className="absolute inset-0 w-full h-full object-cover rounded-3xl"
        />

        <div
          id="text-div"
          className="relative z-20 text-white w-full h-full flex flex-col items-center justify-center px-4 text-center"
        >
          <p className="journey-line text-2xl md:text-4xl lg:text-5xl font-bold">
            BEGIN YOUR
          </p>
          <p className="journey-line text-4xl md:text-5xl lg:text-6xl font-extrabold font-pinyon text-violet-200">
            Creative
          </p>
          <p className="journey-line text-2xl md:text-4xl lg:text-5xl font-bold">
            JOURNEY NOW
          </p>

          <div className="journey-line flex flex-col sm:flex-row items-center gap-5 mt-8">
            <Link
              href="/contactus"
              className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-full hover:bg-violet-100 hover:scale-105 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white shadow-lg"
            >
              <span className="text-black text-xs sm:text-sm font-semibold">
                START PROJECT
              </span>
              <IoIosArrowDroprightCircle
                className="text-black text-lg"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/aboutus"
              className="hover:underline text-xs sm:text-sm underline-offset-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded px-1"
            >
              LEARN MORE ABOUT US
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
