/* eslint-disable react/prop-types */
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GoArrowUpRight } from "react-icons/go";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LazyVideo from "../LazyVideo";
import creativedesign_brandidentitydesign from "../../assets/creativedesign_brandidentitydesign.svg";
import creativedesign_uiuxdesign from "../../assets/creativedesign_uiuxdesign.svg";
import creativedesign_digitaldesign from "../../assets/creativedesign_digitaldesign.svg";
import creativedesign_brandpromotiondesign from "../../assets/creativedesign_brandpromotiondesign.svg";

gsap.registerPlugin(ScrollTrigger);

const CORE_SERVICES = [
  {
    id: "creative",
    title: "Creative Design",
    description:
      "Creative design transforms your brand with captivating visuals and impactful solutions. From branding to unique ideas, we bring your vision to life.",
    video: "/Video/ourservice_creativedesign_compressed_1.mp4",
    path: "/creativedesign",
    tags: ["Brand Identity Design", "UI and UX Design", "Digital Design"],
  },
  {
    id: "marketing",
    title: "Digital Marketing",
    description:
      "Digital marketing goes beyond metrics—it’s about creating meaningful relationships. Let’s craft strategies that connect, engage, and leave a lasting impact.",
    video: "/Video/ourservice_digitalmarketing.mp4",
    path: "/digitalmarketing",
    tags: ["Social Media Marketing", "Content Marketing", "Email Marketing"],
  },
  {
    id: "video",
    title: "Video Production",
    description:
      "Bringing ideas to life with captivating visuals and storytelling. Engaging videos that enhance your brand's impact across every platform.",
    video: "/Video/ourservice_videoproduction.mp4",
    path: "/videoproduction",
    tags: ["Corporate Video", "TV Commercial", "Video Editing"],
  },
];

const SPECIALIZED_SERVICES = [
  {
    id: "brand",
    title: "Brand Identity Design",
    description:
      "Logos, business cards, ID cards, letterheads, and cohesive visual systems that define your brand's essence.",
    image: creativedesign_brandidentitydesign,
    path: "/creativedesign/brandidentitydesign",
  },
  {
    id: "uiux",
    title: "UI and UX Design",
    description:
      "User-friendly websites, mobile apps, and intuitive dashboards crafted to turn visitors into loyal customers.",
    image: creativedesign_uiuxdesign,
    path: "/creativedesign/uianduxdesign",
  },
  {
    id: "creative",
    title: "Digital Design",
    description:
      "Scroll-stopping web banners, Google Ads creatives, and campaign visuals engineered to convert.",
    image: creativedesign_digitaldesign,
    path: "/creativedesign/digitaldesign",
  },
  {
    id: "promotion",
    title: "Brand Promotion Design",
    description:
      "Brochures, flyers, standees, billboards, and print ads that command attention offline and online.",
    image: creativedesign_brandpromotiondesign,
    path: "/creativedesign/brandpromotiondesign",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    description:
      "Deep-dive research into your brand, audience, competitors, and market opportunities.",
  },
  {
    step: "02",
    title: "Strategize",
    description:
      "A tailored creative and growth roadmap aligned with measurable business goals.",
  },
  {
    step: "03",
    title: "Create",
    description:
      "High-craft design, video, and campaign execution built with precision and speed.",
  },
  {
    step: "04",
    title: "Launch & Scale",
    description:
      "Continuous optimization, performance tracking, and creative iteration for lasting growth.",
  },
];

const Services_Main = ({ activeCategory }) => {
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".services-reveal-card").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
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
  }, [activeCategory]);

  const filteredCore =
    activeCategory === "all" ||
    ["creative", "marketing", "video"].includes(activeCategory)
      ? activeCategory === "all"
        ? CORE_SERVICES
        : CORE_SERVICES.filter((s) => s.id === activeCategory)
      : CORE_SERVICES;

  const filteredSpecialized =
    activeCategory === "all" ||
    ["brand", "uiux", "promotion", "creative"].includes(activeCategory)
      ? activeCategory === "all"
        ? SPECIALIZED_SERVICES
        : SPECIALIZED_SERVICES.filter((s) => s.id === activeCategory)
      : SPECIALIZED_SERVICES;

  return (
    <div>
      {/* Core Pillars Section (Dark Violet Theme matching Home_Our_Services) */}
      <section className="bg-[#2a014f] text-white px-5 py-14 sm:px-10 sm:py-16 md:px-20 md:py-24">
        <div className="flex items-center justify-between mb-12 md:mb-16">
          <div>
            <p className="text-xs sm:text-sm uppercase tracking-[8px] text-violet-300 font-poppins mb-2">
              CORE PILLARS
            </p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-semibold">
              What We Do Best
            </h2>
          </div>
          <div
            aria-hidden="true"
            className="h-12 w-12 md:h-16 md:w-16 lg:h-20 lg:w-20 relative rounded-full bg-white flex items-center justify-center shrink-0"
          >
            <GoArrowUpRight className="w-7 h-7 md:w-9 md:h-9 text-violet-700" />
          </div>
        </div>

        <div className="flex flex-col gap-12">
          {filteredCore.map((service) => (
            <article
              key={service.id}
              className="services-reveal-card rounded-[40px] md:rounded-[50px] rounded-tr-[100px] md:rounded-tr-[150px] text-black flex flex-col-reverse md:flex-row justify-between gap-8 items-center bg-white overflow-hidden shadow-2xl"
            >
              <div className="flex flex-col py-8 px-6 sm:px-12 lg:px-14 gap-6 basis-full md:basis-[55%]">
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900">
                  {service.title}
                </h3>

                <div className="flex gap-2.5 flex-wrap">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border-2 border-gray-800 rounded-full px-3 py-1 sm:px-4 sm:py-1.5 text-gray-700 text-xs sm:text-sm font-medium hover:text-white hover:bg-violet-800 hover:border-violet-800 transition-colors duration-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">
                  {service.description}
                </p>

                <button
                  type="button"
                  onClick={() => handleNavigate(service.path)}
                  className="relative h-12 sm:h-14 w-fit px-6 sm:px-8 rounded-2xl text-white text-sm sm:text-base lg:text-lg font-semibold bg-violet-800 hover:bg-violet-900 hover:scale-105 overflow-hidden shadow-lg cursor-pointer transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  FIND OUT MORE
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -left-full w-24 h-full bg-gradient-to-r from-transparent via-white to-transparent opacity-60 animate-shine"
                  />
                </button>
              </div>

              <div className="w-full md:w-[320px] lg:w-[420px] xl:w-[540px] h-64 sm:h-80 md:h-[420px] shrink-0">
                <LazyVideo
                  src={service.video}
                  className="w-full h-full object-cover rounded-tr-[100px] md:rounded-tr-[150px]"
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Specialized Design Capabilities */}
      <section className="bg-[#fbfbfb] px-5 py-16 sm:px-10 md:px-20 md:py-24">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <p className="text-xs sm:text-sm uppercase tracking-[8px] text-purple-900 font-poppins font-semibold mb-2">
              SPECIALIZED CAPABILITIES
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900">
              Tailored Design Disciplines
            </h2>
          </div>
          <p className="text-gray-600 font-lato text-base sm:text-lg max-w-md">
            Explore our dedicated design practices built to solve specific brand
            and product challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredSpecialized.map((item) => (
            <article
              key={item.title}
              className="services-reveal-card group bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl hover:border-violet-300 transition-all duration-300 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  width="140"
                  height="140"
                  className="w-32 h-32 sm:w-36 sm:h-36 object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
                />
                <div className="flex flex-col gap-3 text-center sm:text-left">
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="flex justify-center sm:justify-end">
                <button
                  type="button"
                  onClick={() => handleNavigate(item.path)}
                  className="inline-flex items-center gap-2 text-violet-800 font-semibold hover:text-purple-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-lg px-2 py-1"
                >
                  <span>Explore {item.title}</span>
                  <GoArrowUpRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Our 4-Step Process */}
      <section className="bg-white px-5 py-16 sm:px-10 md:px-20 md:py-20 border-t border-gray-100">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs sm:text-sm uppercase tracking-[8px] text-purple-900 font-poppins font-semibold mb-2">
            HOW WE WORK
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900">
            Our Creative Process
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="services-reveal-card rounded-3xl border border-gray-200 p-6 sm:p-8 hover:border-violet-700 hover:shadow-lg transition-all duration-300 bg-[#fbfbfb]"
            >
              <span className="inline-block text-3xl font-bold text-violet-800 font-poppins mb-4">
                {item.step}
              </span>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 rounded-[40px] bg-gradient-to-r from-[#2a014f] via-purple-900 to-violet-800 text-white p-8 sm:p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="text-center md:text-left">
            <h2 className="text-2xl sm:text-4xl font-semibold">
              Ready to elevate your brand?
            </h2>
            <p className="text-violet-100 mt-2 text-base sm:text-lg max-w-xl">
              Let’s collaborate on your next creative design, marketing, or video
              production project.
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleNavigate("/contactus")}
            className="bg-white text-purple-950 font-semibold px-8 py-4 rounded-full hover:bg-violet-100 hover:scale-105 transition-all duration-300 shadow-md shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Start a Project
          </button>
        </div>
      </section>
    </div>
  );
};

export default Services_Main;
