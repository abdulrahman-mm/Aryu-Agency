import { useEffect } from "react";
import { IoIosArrowDroprightCircle } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import LazyVideo from "../LazyVideo";

gsap.registerPlugin(ScrollTrigger);

const Home_BeginYourCreativeJourney = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to("#creative-journey", {
        scale: 1.5,
        transformOrigin: "center center",
        scrollTrigger: {
          trigger: "#creative-journey",
          start: "top center",
          end: "bottom top",
          scrub: 4,
          onUpdate: () => {
            const scale = gsap.getProperty("#creative-journey", "scale");
            if (scale < 1) {
              gsap.set("#creative-journey", { scale: 1 });
            } else if (scale > 1.5) {
              gsap.set("#creative-journey", { scale: 1.5 });
            }
          },
        },
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: "#text-div p",
          start: "bottom bottom",
          end: "bottom 20%",
        },
      });

      timeline
        .fromTo(
          "#text-div p",
          { opacity: 0, x: 50 },
          {
            opacity: 1,
            x: 0,
            stagger: 0.2,
            duration: 0.5,
            ease: "power2.out",
          }
        )
        .fromTo(
          "#text-div .cta-actions",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
        );
    });

    return () => ctx.revert();
  }, []);

  const navigateTo = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <div className="overflow-hidden my-10">
      <div
        id="creative-journey"
        className="relative h-96 mt-10 mb-10 w-full sm:w-3/4 lg:w-[70vw] mx-auto rounded-3xl overflow-hidden bg-[#1a0133]"
      >
        <div className="absolute inset-0 bg-black/50 rounded-3xl z-10" />

        <LazyVideo
          src="/Video/home_The_Art_of_Bold_Disruption_video_compressed.mp4"
          className="absolute inset-0 w-full h-full object-cover rounded-3xl"
        />

        <div
          id="text-div"
          className="relative z-20 text-white w-full h-full flex flex-col items-center justify-center px-4 text-center"
        >
          <p className="text-2xl md:text-4xl lg:text-5xl font-bold">
            BEGIN YOUR
          </p>
          <p className="text-3xl md:text-4xl lg:text-5xl font-extrabold font-pinyon">
            Creative
          </p>
          <p className="text-2xl md:text-4xl lg:text-5xl font-bold">
            JOURNEY NOW
          </p>

          <div className="cta-actions flex flex-col md:flex-row items-center gap-5 mt-10">
            <button
              type="button"
              onClick={() => navigateTo("/contactus")}
              className="cursor-pointer flex items-center gap-2 bg-white px-4 py-2 rounded-full hover:bg-violet-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span className="text-black text-xs font-semibold">
                START PROJECT
              </span>
              <IoIosArrowDroprightCircle
                className="text-black text-lg"
                aria-hidden="true"
              />
            </button>
            <Link
              to="/aboutus"
              onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
              className="hover:underline text-xs underline-offset-4 cursor-pointer font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded px-1"
            >
              LEARN MORE ABOUT US
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home_BeginYourCreativeJourney;
