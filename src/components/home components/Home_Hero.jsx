import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LazyVideo from "../LazyVideo";

gsap.registerPlugin(ScrollTrigger);

function Home_Hero() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".video",
        { width: "600px", height: "300px", borderRadius: "20px" },
        {
          width: "100vw",
          height: "100vh",
          scale: 1.1,
          transformOrigin: "center center",
          ease: "power3.out",
          borderRadius: 0,
          scrollTrigger: {
            trigger: ".video",
            start: "top 40%",
            end: "top top",
            scrub: 1.5,
          },
        }
      );

      gsap.fromTo(
        ".inverted-text",
        { opacity: 0.7, y: 20, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".video",
            start: "top 50%",
            end: "top 20%",
            scrub: 1.5,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative flex items-center justify-center h-full overflow-hidden">
      <LazyVideo
        eager
        className="video cursor-pointer object-cover rounded-xl md:rounded-3xl w-full h-[50vh] sm:h-[70vh] md:h-[85vh] lg:h-[100vh]"
        src="/Video/homevideo_compressed1.mp4"
      />

      <h1
        className="absolute inset-0 flex flex-col items-center justify-center text-center font-poppins font-bold leading-tight pointer-events-none px-4"
        style={{
          mixBlendMode: "difference",
          color: "white",
        }}
      >
        <span className="inverted-text text-4xl sm:text-5xl md:text-6xl lg:text-8xl xl:text-9xl">
          SHAPING
        </span>
        <span className="inverted-text text-4xl sm:text-5xl md:text-6xl lg:text-8xl xl:text-9xl">
          TOMORROW&apos;S BRANDS
        </span>
      </h1>
    </div>
  );
}

export default Home_Hero;
