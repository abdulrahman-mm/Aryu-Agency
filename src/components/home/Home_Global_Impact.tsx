"use client";

import { useEffect } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 150, suffix: "+", label: "Projects Delivered" },
  { value: 50, suffix: "+", label: "Global Brands Elevated" },
  { value: 12, suffix: "+", label: "Countries Served" },
  { value: 99, suffix: "%", label: "Client Satisfaction" },
];

const REGIONS = ["Chennai HQ", "North America", "United Kingdom", "UAE", "Singapore", "Australia"];

export default function Home_Global_Impact() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".impact-counter").forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const suffix = el.dataset.suffix || "";
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${suffix}`;
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="bg-gradient-to-br from-[#16002b] via-[#2a014f] to-[#120024] text-white px-5 py-16 sm:px-10 md:px-20 md:py-24">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-14">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm uppercase tracking-[8px] text-violet-300 font-poppins mb-3">
            CHENNAI TO THE WORLD
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold leading-tight">
            Crafted in Chennai.{" "}
            <span className="text-violet-300">Built for Global Scale.</span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-2 max-w-md">
          {REGIONS.map((region) => (
            <span
              key={region}
              className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs sm:text-sm text-violet-100"
            >
              {region}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="rounded-3xl bg-white/5 backdrop-blur-md border border-white/15 p-6 sm:p-8 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300"
          >
            <p
              className="impact-counter text-4xl sm:text-5xl lg:text-6xl font-bold font-poppins text-white"
              data-target={stat.value}
              data-suffix={stat.suffix}
            >
              {stat.value}
              {stat.suffix}
            </p>
            <p className="text-violet-200 mt-3 text-sm sm:text-base font-medium">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 flex justify-center lg:justify-start">
        <Link
          href="/aboutus"
          className="px-7 py-3.5 rounded-full bg-white text-purple-950 font-semibold hover:bg-violet-100 hover:scale-105 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Discover Our Story
        </Link>
      </div>
    </section>
  );
}
