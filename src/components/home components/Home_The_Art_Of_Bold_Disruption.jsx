import { useEffect } from "react";
import biokosmetics from "../../assets/biokosmetics.svg";
import urban from "../../assets/urban.svg";
import gadgetmart from "../../assets/gadgetmart.png";
import delta from "../../assets/delta.svg";
import conversion from "../../assets/conversion.svg";
import skincare from "../../assets/skincare-usa.svg";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LazyVideo from "../LazyVideo";

gsap.registerPlugin(ScrollTrigger);

const CLIENT_LOGOS = [
  { src: biokosmetics, alt: "Biokosmetics" },
  { src: urban, alt: "Urban" },
  { src: gadgetmart, alt: "Gadget Mart" },
  { src: delta, alt: "Delta" },
  { src: conversion, alt: "Conversion" },
  { src: skincare, alt: "Skincare USA" },
];

function Home_The_Art_Of_Bold_Disruption() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".text-1",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: ".text-1",
            start: "top 85%",
            end: "top 25%",
            scrub: 1,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="bg-[#fbfbfb]">
      <div className="flex flex-col px-5 py-8 sm:px-10 sm:py-12 md:px-20 md:py-20 gap-16">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          <h2 className="text-4xl text-1 sm:text-6xl font-sans basis-[100%] md:basis-[55%] text-center md:text-left">
            The Power of Daring Ideas
          </h2>
          <p className="text-gray-600 text-1 font-lato text-lg text-center md:text-left basis-[100%] md:basis-[30%]">
            When creativity meets ambition, we build brands that engage and
            deliver. We blend innovation with strategy to create brands that
            resonate and perform.
          </p>
        </div>

        <div className="flex text-1 flex-col xl:flex-row items-center lg:items-start lg:justify-between gap-5 sm:gap-10 md:gap-16">
          <LazyVideo
            className="h-48 sm:h-72 w-full rounded-3xl object-cover lg:basis-[40%] bg-[#1a0133]"
            src="/Video/home_herovideo1_compressed.mp4"
          />

          <div className="flex flex-col justify-between gap-8 w-full">
            <div className="flex flex-row items-center xl:justify-end gap-8">
              <div className="flex flex-col gap-3 text-center md:text-left">
                <h3 className="text-2xl text-1 sm:text-4xl font-lato font-medium">
                  Crafting Ideas
                </h3>
                <p className="text-gray-600 text-1 font-lato">
                  Creative strategies that bring your vision to life and set
                  your brand apart.
                </p>
              </div>
              <LazyVideo
                className="h-20 w-32 text-1 md:h-24 md:w-40 rounded-3xl object-contain bg-black"
                src="/Video/glowingball.mp4"
              />
            </div>

            <div className="flex items-center xl:justify-end gap-8">
              <LazyVideo
                className="h-28 w-32 text-1 md:h-36 md:w-40 rounded-3xl object-contain bg-black"
                src="/Video/glowingball.mp4"
              />

              <div className="flex flex-col gap-3 text-center md:text-left">
                <h3 className="text-2xl text-1 sm:text-4xl font-lato font-medium">
                  Creative Potential
                </h3>
                <p className="text-gray-600 text-1 font-lato">
                  Driving your brand forward with creativity that sparks
                  innovation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-hidden bg-[url('././assets/header_background.png')] bg-[#2a014f] bg-cover bg-center w-full flex items-center mb-5 sm:mb-10 md:mb-20 py-4">
        <div className="flex gap-20 px-5 sm:px-20 animate-marquee whitespace-nowrap items-center">
          {CLIENT_LOGOS.map((logo, index) => (
            <img
              key={index}
              src={logo.src}
              alt={logo.alt}
              loading="lazy"
              decoding="async"
              className="h-12 sm:h-14 w-auto object-contain shrink-0"
            />
          ))}
          {CLIENT_LOGOS.map((logo, index) => (
            <img
              key={`dup-${index}`}
              src={logo.src}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="h-12 sm:h-14 w-auto object-contain shrink-0"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Home_The_Art_Of_Bold_Disruption;
