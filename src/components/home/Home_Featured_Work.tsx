"use client";

import { useEffect } from "react";
import Link from "next/link";
import { GoArrowUpRight } from "react-icons/go";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LazyVideo from "@/components/LazyVideo";

gsap.registerPlugin(ScrollTrigger);

const FEATURED_PROJECTS = [
  {
    title: "Biokosmetics Global Rebrand",
    category: "Brand Identity & Packaging",
    metric: "+180% Brand Recall",
    video: "/Video/ourservice_creativedesign_compressed_1.mp4",
    href: "/work",
    span: "md:col-span-2",
  },
  {
    title: "Gadget Mart Growth Engine",
    category: "Performance Marketing & SEO",
    metric: "3.4x ROAS",
    video: "/Video/ourservice_digitalmarketing.mp4",
    href: "/work",
    span: "",
  },
  {
    title: "Delta Enterprise Launch Film",
    category: "Video Production & Motion",
    metric: "1.2M+ Views",
    video: "/Video/ourservice_videoproduction.mp4",
    href: "/work",
    span: "",
  },
  {
    title: "Skincare USA Digital Experience",
    category: "UI/UX & Conversion Design",
    metric: "+64% Checkout Rate",
    video: "/Video/home_herovideo1_compressed.mp4",
    href: "/work",
    span: "md:col-span-2",
  },
];

export default function Home_Featured_Work() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".featured-work-card",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".featured-work-grid",
            start: "top 82%",
            once: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="bg-[#fbfbfb] px-5 py-14 sm:px-10 sm:py-16 md:px-20 md:py-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div>
          <p className="text-xs sm:text-sm uppercase tracking-[8px] text-purple-900 font-poppins font-semibold mb-2">
            SELECTED WORK
          </p>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-gray-900">
            Campaigns Built to Perform
          </h2>
        </div>

        <Link
          href="/work"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-purple-900 text-purple-950 font-semibold hover:bg-purple-900 hover:text-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-700"
        >
          <span>View All Case Studies</span>
          <GoArrowUpRight className="w-5 h-5" aria-hidden="true" />
        </Link>
      </div>

      <div className="featured-work-grid grid grid-cols-1 md:grid-cols-3 gap-6">
        {FEATURED_PROJECTS.map((project) => (
          <Link
            key={project.title}
            href={project.href}
            className={`featured-work-card group relative rounded-3xl overflow-hidden h-72 sm:h-80 bg-[#1a0133] shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 ${project.span}`}
          >
            <LazyVideo
              playOn="hover"
              src={project.video}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-6 sm:p-8 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-violet-200 text-xs font-medium border border-white/15">
                  {project.category}
                </span>
                <span className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-violet-600 group-hover:rotate-12 transition-all duration-300">
                  <GoArrowUpRight className="w-5 h-5" aria-hidden="true" />
                </span>
              </div>

              <div>
                <p className="text-violet-300 font-poppins font-semibold text-sm mb-1">
                  {project.metric}
                </p>
                <h3 className="text-white text-2xl sm:text-3xl font-semibold">
                  {project.title}
                </h3>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
