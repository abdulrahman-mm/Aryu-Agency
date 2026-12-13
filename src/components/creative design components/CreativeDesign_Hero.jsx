// import video_1 from "../../assets/Video/video_1.mp4";
// import video1 from "../../assets/Video/video1.mp4";
// import video2 from "../../assets/Video/video2.mp4";
// import video3 from "../../assets/Video/video3.mp4";
import creative_design_hero_image from '../../assets/creative_design_hero_image.svg'
import { useEffect } from "react";
import gsap from "gsap";
import LazyVideo from "../LazyVideo";

const CreativeDesign_Hero = () => {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".creative-design-text",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
      );

      gsap.fromTo(
        ".creative-design-circle",
        { opacity: 0, scale: 0.85 },
        { opacity: 1, scale: 1, duration: 0.7, delay: 0.15, ease: "power3.out" }
      );

      gsap.fromTo(
        ".animated-item",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          delay: 0.2,
          stagger: 0.06,
          duration: 0.5,
          ease: "power3.out",
        }
      );
    });

    return () => ctx.revert();
  }, []); 

  return (
    <section className="px-5 py-5 sm:px-10 sm:py-10  md:px-20  md:py-20  ">
      <div className="flex flex-col-reverse gap-5 md:flex-row items-center md:justify-between">
        <div className="flex creative-design-text flex-col basis-full md:basis-[60%] text-center md:text-left">
          <p style={{ letterSpacing: "12px" }} className="text-purple-900">
            CREATIVE DESIGN
          </p>
          <h1 className="text-2xl md:text-4xl lg:text-7xl">
            <span>Brand</span>{" "}
            <span className="font-semibold text-purple-900">
              Promotion Design
            </span>
          </h1>
        </div>

       <img src={creative_design_hero_image} alt="Creative Design illustration" decoding="async" className="creative-design-circle"/>
      </div>

      <div className="flex gap-y-1 items-center flex-wrap   my-16">
        {[
          "Graphic Design",
          "Content Creation",
          "Web Design",
          "Video Production",
          "Advertising Campaigns",
          "Market Research",
          "Motion Graphics",
        ].map((text, index) => (
          <p
            key={index}
            className="px-4 py-4 animated-item hover:text-violet-800 hover:border-violet-800 cursor-pointer text-gray-600 border border-gray-300 rounded-3xl text-xl"
          >
            {text}
          </p>
        ))}
      </div>

      <div className="flex flex-col gap-5 md:flex-row">
        {/* Left Video Section */}
        <div className="flex flex-grow justify-center md:basis-1/5">
          <LazyVideo
            src="/Video/video_1.mp4"
            className="h-64 w-full rounded-3xl object-cover md:h-full bg-[#1a0133]"
          />
        </div>

        {/* Right Content Section */}
        <div className="flex flex-grow flex-col gap-5 md:basis-3/4">
          {/* Main Top Video */}
          <LazyVideo
            src="/Video/video1.mp4"
            className="w-full h-60 flex-grow object-cover rounded-3xl shadow-lg bg-[#1a0133]"
          />

          {/* Bottom Video Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 ">
            <LazyVideo
              src="/Video/video2.mp4"
              className="w-full h-60 object-cover rounded-3xl shadow-lg bg-[#1a0133]"
            />
            <LazyVideo
              src="/Video/video3.mp4"
              className="w-full h-60 object-cover rounded-3xl shadow-lg bg-[#1a0133]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CreativeDesign_Hero;
