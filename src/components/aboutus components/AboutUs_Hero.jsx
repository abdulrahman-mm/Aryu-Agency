import { useEffect } from "react";
import gsap from "gsap";
import contactus_hero_image from "../../assets/contactus_hero_image.svg";
import LazyVideo from "../LazyVideo";

const HIGHLIGHTS = [
  { value: "150+", label: "Projects Delivered" },
  { value: "50+", label: "Brands Elevated" },
  { value: "360°", label: "Creative Studio" },
  { value: "99%", label: "Client Satisfaction" },
];

const AboutUs_Hero = () => {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-hero-text",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
      );
      gsap.fromTo(
        ".about-hero-visual",
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.8, delay: 0.15, ease: "power3.out" }
      );
      gsap.fromTo(
        ".about-stat-card",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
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
        <div className="flex about-hero-text flex-col basis-full md:basis-[60%] text-center md:text-left">
          <p className="tracking-[10px] sm:tracking-[12px] text-purple-900 font-poppins text-xs sm:text-sm font-semibold uppercase mb-3">
            ABOUT US
          </p>
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-sans leading-tight text-gray-900">
            <span>The Art of</span>{" "}
            <span className="font-semibold text-purple-900">
              Bold Disruption
            </span>
          </h1>
          <p className="text-gray-600 font-lato text-base sm:text-lg mt-5 max-w-2xl mx-auto md:mx-0">
            Aryu Agency is a multidisciplinary creative, digital marketing, and
            video production studio based in Chennai. When creativity meets
            ambition, we build brands that engage, resonate, and perform.
          </p>
        </div>

        <img
          src={contactus_hero_image}
          alt="Aryu Agency creative studio emblem"
          width="360"
          height="360"
          decoding="async"
          className="about-hero-visual w-52 sm:w-64 md:w-80 lg:w-96 h-auto"
        />
      </div>

      {/* Metrics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 my-12 md:my-16">
        {HIGHLIGHTS.map((stat) => (
          <div
            key={stat.label}
            className="about-stat-card rounded-3xl border border-gray-200 bg-white p-6 text-center shadow-sm hover:border-violet-700 hover:shadow-md transition-all duration-200"
          >
            <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-purple-900 font-poppins">
              {stat.value}
            </p>
            <p className="text-gray-600 text-sm sm:text-base mt-2 font-medium">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Studio Reel Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="relative rounded-3xl overflow-hidden shadow-lg bg-[#1a0133] h-64 sm:h-80">
          <LazyVideo
            src="/Video/home_herovideo1_compressed.mp4"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex flex-col justify-end p-6">
            <span className="text-xs uppercase tracking-widest text-violet-300 font-semibold">
              Our Craft
            </span>
            <p className="text-white text-xl sm:text-2xl font-semibold mt-1">
              Designing Tomorrow’s Iconic Brands
            </p>
          </div>
        </div>

        <div className="relative rounded-3xl overflow-hidden shadow-lg bg-[#1a0133] h-64 sm:h-80">
          <LazyVideo
            src="/Video/home_The_Art_of_Bold_Disruption_video_compressed.mp4"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex flex-col justify-end p-6">
            <span className="text-xs uppercase tracking-widest text-violet-300 font-semibold">
              Our Vision
            </span>
            <p className="text-white text-xl sm:text-2xl font-semibold mt-1">
              Where Strategy Meets Storytelling
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs_Hero;
