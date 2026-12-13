/* eslint-disable react/prop-types */
import { useEffect } from "react";
import gsap from "gsap";
import creative_design_hero_image from "../../assets/creative_design_hero_image.svg";
import LazyVideo from "../LazyVideo";

const SERVICE_CATEGORIES = [
  { id: "all", label: "All Services" },
  { id: "creative", label: "Creative Design" },
  { id: "marketing", label: "Digital Marketing" },
  { id: "video", label: "Video Production" },
  { id: "uiux", label: "UI & UX Design" },
  { id: "brand", label: "Brand Identity" },
  { id: "promotion", label: "Brand Promotion" },
];

const Services_Hero = ({ activeCategory, onSelectCategory }) => {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".services-hero-text",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
      );
      gsap.fromTo(
        ".services-hero-visual",
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.8, delay: 0.15, ease: "power3.out" }
      );
      gsap.fromTo(
        ".services-pill-item",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.06,
          duration: 0.5,
          delay: 0.2,
          ease: "power3.out",
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="px-5 py-8 sm:px-10 sm:py-12 md:px-20 md:py-16">
      <div className="flex flex-col-reverse gap-8 md:flex-row items-center md:justify-between">
        <div className="flex services-hero-text flex-col basis-full md:basis-[60%] text-center md:text-left">
          <p className="tracking-[10px] sm:tracking-[12px] text-purple-900 font-poppins text-xs sm:text-sm font-semibold uppercase mb-3">
            OUR SERVICES
          </p>
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-sans leading-tight text-gray-900">
            <span>Crafting</span>{" "}
            <span className="font-semibold text-purple-900">
              Digital Excellence
            </span>{" "}
            <span>That Scales</span>
          </h1>
          <p className="text-gray-600 font-lato text-base sm:text-lg mt-5 max-w-2xl mx-auto md:mx-0">
            From bold brand identities and high-converting digital campaigns to
            cinematic video production, we deliver end-to-end creative solutions
            built to make your brand unforgettable.
          </p>
        </div>

        <img
          src={creative_design_hero_image}
          alt="Aryu Agency creative services illustration"
          width="380"
          height="380"
          decoding="async"
          className="services-hero-visual w-52 sm:w-64 md:w-80 lg:w-96 h-auto"
        />
      </div>

      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter services by category"
        className="flex gap-2 sm:gap-3 items-center flex-wrap my-10 md:my-14"
      >
        {SERVICE_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectCategory(cat.id)}
              className={`services-pill-item px-4 py-2.5 sm:px-5 sm:py-3 rounded-3xl border text-sm sm:text-base font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 ${
                isActive
                  ? "bg-violet-800 text-white border-violet-800 shadow-md"
                  : "text-gray-700 border-gray-300 hover:text-violet-800 hover:border-violet-800 bg-white"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Showcase Video Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="md:col-span-2 relative rounded-3xl overflow-hidden shadow-lg bg-[#1a0133] h-64 sm:h-80">
          <LazyVideo
            src="/Video/ourservice_creativedesign_compressed_1.mp4"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex flex-col justify-end p-6">
            <span className="text-xs uppercase tracking-widest text-violet-300 font-semibold">
              360° Creative Studio
            </span>
            <p className="text-white text-xl sm:text-2xl font-semibold mt-1">
              Strategy, Design & Motion Under One Roof
            </p>
          </div>
        </div>
        <div className="relative rounded-3xl overflow-hidden shadow-lg bg-[#1a0133] h-64 sm:h-80">
          <LazyVideo
            src="/Video/ourservice_videoproduction.mp4"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex flex-col justify-end p-6">
            <span className="text-xs uppercase tracking-widest text-violet-300 font-semibold">
              Visual Storytelling
            </span>
            <p className="text-white text-xl font-semibold mt-1">
              Built for Modern Brands
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services_Hero;
