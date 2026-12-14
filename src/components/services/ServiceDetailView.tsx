"use client";

import { useEffect } from "react";
import Link from "next/link";
import { GoArrowUpRight } from "react-icons/go";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LazyVideo from "@/components/LazyVideo";
import OptimizedImage from "@/components/OptimizedImage";

gsap.registerPlugin(ScrollTrigger);

export interface ServiceCardItem {
  title: string;
  description: string;
  media: string;
  isVideo?: boolean;
  href?: string;
}

export interface ServiceDetailProps {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  heroImage: string;
  heroImageAlt: string;
  tags: string[];
  heroVideos: [string, string, string, string];
  sectionHeading: string;
  sectionSubheading?: string;
  cards: ServiceCardItem[];
}

export default function ServiceDetailView({
  eyebrow,
  titlePrefix,
  titleHighlight,
  heroImage,
  heroImageAlt,
  tags,
  heroVideos,
  sectionHeading,
  sectionSubheading,
  cards,
}: ServiceDetailProps) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".detail-hero-stagger",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, stagger: 0.08, duration: 0.6, ease: "power3.out" }
      );

      gsap.utils.toArray<HTMLElement>(".detail-card-item").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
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
    <div className="overflow-hidden min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="px-5 py-8 sm:px-10 sm:py-12 md:px-20 md:py-16">
          <div className="flex flex-col-reverse gap-8 md:flex-row items-center md:justify-between">
            <div className="flex flex-col basis-full md:basis-[60%] text-center md:text-left">
              <p className="detail-hero-stagger tracking-[10px] sm:tracking-[12px] text-purple-900 font-poppins text-xs sm:text-sm font-semibold uppercase mb-3">
                {eyebrow}
              </p>
              <h1 className="detail-hero-stagger text-3xl sm:text-5xl lg:text-7xl font-sans leading-tight text-gray-900">
                <span>{titlePrefix}</span>{" "}
                <span className="font-semibold text-purple-900">
                  {titleHighlight}
                </span>
              </h1>
            </div>

            <OptimizedImage
              priority
              src={heroImage}
              alt={heroImageAlt}
              width={360}
              height={360}
              decoding="async"
              className="detail-hero-stagger w-48 sm:w-64 md:w-80 h-auto"
            />
          </div>

          {/* Tags */}
          <div className="flex gap-2.5 sm:gap-3 items-center flex-wrap my-12">
            {tags.map((tag) => (
              <span
                key={tag}
                className="detail-hero-stagger px-4 py-2.5 sm:px-5 sm:py-3 hover:text-white hover:bg-violet-800 hover:border-violet-800 text-gray-700 border border-gray-300 rounded-3xl text-sm sm:text-base font-medium transition-all duration-200"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* 4-Video Showcase Grid */}
          <div className="flex flex-col gap-5 md:flex-row">
            <div className="flex flex-grow justify-center md:basis-1/5">
              <LazyVideo
                src={heroVideos[0]}
                className="h-64 w-full rounded-3xl object-cover md:h-full bg-[#1a0133]"
              />
            </div>

            <div className="flex flex-grow flex-col gap-5 md:basis-3/4">
              <LazyVideo
                playOn="hover"
                src={heroVideos[1]}
                className="w-full h-60 flex-grow object-cover rounded-3xl shadow-lg bg-[#1a0133]"
              />
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <LazyVideo
                  playOn="hover"
                src={heroVideos[2]}
                  className="w-full h-60 object-cover rounded-3xl shadow-lg bg-[#1a0133]"
                />
                <LazyVideo
                  playOn="hover"
                src={heroVideos[3]}
                  className="w-full h-60 object-cover rounded-3xl shadow-lg bg-[#1a0133]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Main Showcase Cards */}
        <section className="px-5 py-12 sm:px-10 md:px-20 md:py-20 bg-[#fbfbfb]">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-5xl font-semibold text-gray-900">
              {sectionHeading}
            </h2>
            {sectionSubheading && (
              <p className="text-gray-600 max-w-md text-base sm:text-lg">
                {sectionSubheading}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-12 md:gap-16">
            {cards.map((item, index) => (
              <article
                key={item.title}
                className={`detail-card-item bg-white rounded-[36px] p-6 sm:p-10 shadow-sm border border-gray-200 hover:shadow-xl hover:border-violet-300 transition-all duration-300 gap-8 flex flex-col-reverse md:flex-row ${
                  index % 2 === 0 ? "" : "md:flex-row-reverse"
                } items-center`}
              >
                <div className="basis-full md:basis-1/2 flex flex-col gap-4 md:gap-6 items-start">
                  <span className="text-xs font-poppins font-bold tracking-widest text-violet-800 uppercase">
                    0{index + 1}
                  </span>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                  {item.href && (
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-violet-800 text-white font-semibold hover:bg-violet-900 hover:scale-105 transition-all duration-300 shadow-md"
                    >
                      <span>FIND OUT MORE</span>
                      <GoArrowUpRight className="w-5 h-5" aria-hidden="true" />
                    </Link>
                  )}
                </div>

                <div className="basis-full md:basis-1/2 flex justify-center w-full">
                  {item.isVideo || item.media.endsWith(".gif") ? (
                    <LazyVideo
                      playOn="hover"
                      src={item.media.replace(/\.gif$/i, ".mp4")}
                      fallbackSrc={
                        item.media.endsWith(".gif") ? item.media : undefined
                      }
                      className={`h-[250px] sm:h-[340px] md:h-[400px] w-full object-cover bg-[#1a0133] ${
                        index % 2 === 0
                          ? "rounded-tl-[100px] rounded-br-3xl"
                          : "rounded-br-[100px] rounded-tl-3xl"
                      }`}
                    />
                  ) : (
                    <OptimizedImage
                      src={item.media}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      width={720}
                      height={520}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className={`h-[240px] sm:h-[320px] md:h-[380px] w-full object-contain ${
                        index % 2 === 0
                          ? "rounded-tl-[100px]"
                          : "rounded-br-[100px]"
                      }`}
                    />
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              href="/contactus"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#2a014f] text-white font-semibold hover:bg-violet-800 hover:scale-105 transition-all duration-300 shadow-lg"
            >
              <span>Start a Project With Us</span>
              <GoArrowUpRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
