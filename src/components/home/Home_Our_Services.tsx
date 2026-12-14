"use client";

import { useEffect } from "react";
import Link from "next/link";
import { GoArrowUpRight } from "react-icons/go";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LazyVideo from "@/components/LazyVideo";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    index: "01",
    title: "Creative Design",
    subtitle: "Brand Identity • UI/UX • Digital Design",
    description:
      "Creative design transforms your brand with captivating visuals and impactful solutions. From branding to unique product experiences, we bring your vision to life.",
    video: "/Video/ourservice_creativedesign_compressed_1.mp4",
    href: "/creativedesign",
    tags: ["Brand Identity Design", "UI and UX Design", "Digital Design"],
  },
  {
    index: "02",
    title: "Digital Marketing",
    subtitle: "SEO • Performance Ads • Content Strategy",
    description:
      "Digital marketing goes beyond metrics—it is about creating meaningful relationships. We craft data-backed campaigns that connect, engage, and scale globally.",
    video: "/Video/ourservice_digitalmarketing.mp4",
    href: "/digitalmarketing",
    tags: ["Social Media Marketing", "Content Marketing", "Email Marketing"],
  },
  {
    index: "03",
    title: "Video Production",
    subtitle: "Commercials • Motion Graphics • Brand Films",
    description:
      "Bringing ideas to life with captivating visuals and cinematic storytelling. Engaging videos engineered to elevate your brand across every screen.",
    video: "/Video/ourservice_videoproduction.mp4",
    href: "/videoproduction",
    tags: ["Corporate Video", "TV Commercial", "Video Editing"],
  },
];

export default function Home_Our_Services() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Smooth section background shift into deep studio violet
      ScrollTrigger.create({
        trigger: "#home-services-section",
        start: "top 45%",
        end: "bottom 20%",
        onEnter: () => {
          gsap.to("#home-services-section", {
            backgroundColor: "#2a014f",
            color: "#ffffff",
            duration: 0.7,
            ease: "power2.out",
          });
        },
        onLeaveBack: () => {
          gsap.to("#home-services-section", {
            backgroundColor: "#ffffff",
            color: "#111827",
            duration: 0.7,
            ease: "power2.out",
          });
        },
      });

      // Awwwards-style 3D depth-stacking cards on desktop
      if (window.innerWidth >= 768) {
        const cards = gsap.utils.toArray<HTMLElement>(".awwwards-service-card");
        cards.forEach((card, i) => {
          if (i < cards.length - 1) {
            gsap.to(card, {
              scale: 0.92 - i * 0.02,
              y: -20,
              opacity: 0.65,
              ease: "none",
              scrollTrigger: {
                trigger: cards[i + 1],
                start: "top 75%",
                end: "top 20%",
                scrub: true,
              },
            });
          }

          gsap.fromTo(
            card.querySelectorAll(".service-card-stagger"),
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.08,
              duration: 0.6,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 80%",
                once: true,
              },
            }
          );
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home-services-section"
      className="px-5 py-14 sm:px-10 sm:py-16 md:px-20 md:py-24 transition-colors"
    >
      <div className="flex items-center justify-between mb-14 md:mb-20">
        <div className="flex flex-col">
          <p className="text-xs sm:text-sm uppercase tracking-[8px] text-violet-400 font-poppins mb-2">
            WHAT WE CRAFT
          </p>
          <h2 className="text-3xl md:text-5xl lg:text-7xl font-semibold leading-none">
            OUR <span className="block ms-8 md:ms-14 mt-1">SERVICES</span>
          </h2>
        </div>

        <Link
          href="/services"
          aria-label="Explore all Aryu Agency services"
          className="h-12 w-12 md:h-16 md:w-16 lg:h-24 lg:w-24 relative rounded-full bg-white shadow-lg hover:scale-110 hover:rotate-12 transition-all duration-300 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        >
          <GoArrowUpRight
            className="w-7 h-7 md:w-9 md:h-9 lg:w-12 lg:h-12 text-violet-700"
            aria-hidden="true"
          />
        </Link>
      </div>

      {/* Stacking Deck Container */}
      <div className="flex flex-col gap-12 md:gap-16 pb-10">
        {SERVICES.map((service, idx) => (
          <article
            key={service.title}
            style={{ top: `${72 + idx * 20}px` }}
            className="awwwards-service-card md:sticky will-change-transform rounded-[36px] md:rounded-[50px] rounded-tr-[100px] md:rounded-tr-[150px] min-h-[72vh] text-black flex flex-col-reverse md:flex-row justify-between gap-8 items-center bg-white shadow-[0_25px_70px_-15px_rgba(0,0,0,0.45)] border border-violet-100 overflow-hidden"
          >
            {/* Left Content */}
            <div className="flex flex-col py-8 px-6 sm:px-12 lg:px-16 gap-5 sm:gap-7 basis-full md:basis-[54%] justify-between">
              <div className="service-card-stagger flex items-center gap-3">
                <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-violet-100 text-violet-900 font-poppins font-bold text-xs tracking-wider">
                  {service.index} / 03
                </span>
                <span className="text-xs sm:text-sm uppercase tracking-widest text-gray-500 font-medium">
                  {service.subtitle}
                </span>
              </div>

              <h3 className="service-card-stagger text-3xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 leading-tight">
                {service.title}
              </h3>

              <div className="service-card-stagger flex gap-2.5 flex-wrap">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-gray-800 hover:text-white hover:bg-violet-800 hover:border-violet-800 rounded-full transition-colors duration-200 px-3.5 py-1.5 text-gray-700 text-xs sm:text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="service-card-stagger text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">
                {service.description}
              </p>

              <div className="service-card-stagger flex items-center gap-4 pt-2">
                <Link
                  href={service.href}
                  className="relative inline-flex items-center gap-2 h-12 sm:h-14 w-fit px-6 sm:px-8 rounded-2xl text-white text-sm sm:text-base lg:text-lg font-semibold bg-violet-800 hover:bg-violet-900 hover:scale-105 overflow-hidden shadow-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <span>FIND OUT MORE</span>
                  <GoArrowUpRight className="w-5 h-5" aria-hidden="true" />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -left-full w-24 h-full bg-gradient-to-r from-transparent via-white to-transparent opacity-60 animate-shine"
                  />
                </Link>
              </div>
            </div>

            {/* Right Video */}
            <div className="w-full md:w-[340px] lg:w-[440px] xl:w-[580px] h-64 sm:h-80 md:h-[520px] shrink-0 overflow-hidden group">
              <LazyVideo
                className="w-full h-full object-cover rounded-tr-[100px] md:rounded-tr-[150px] bg-[#1a0133] transition-transform duration-700 group-hover:scale-105"
                src={service.video}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
