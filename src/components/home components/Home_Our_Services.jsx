/* eslint-disable react/prop-types */
import { useEffect } from "react";
import { GoArrowUpRight } from "react-icons/go";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link, useNavigate } from "react-router-dom";
import LazyVideo from "../LazyVideo";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    title: "Creative Design",
    description:
      "Creative design transforms your brand with captivating visuals and impactful solutions. From branding to unique ideas, we bring your vision to life.",
    video: "/Video/ourservice_creativedesign_compressed_1.mp4",
    path: "/creativedesign",
    tags: ["Brand Identity Design", "UI and UX Design", "Digital Design"],
  },
  {
    title: "Digital Marketing",
    description:
      "Digital marketing goes beyond metrics—it’s about creating meaningful relationships. Let’s craft strategies that connect, engage, and leave a lasting impact.",
    video: "/Video/ourservice_digitalmarketing.mp4",
    path: "/digitalmarketing",
    tags: ["Social Media Marketing", "Content Marketing", "Email Marketing"],
  },
  {
    title: "Video Production",
    description:
      "Bringing ideas to life with captivating visuals and storytelling. Engaging videos that enhance your brand's impact.",
    video: "/Video/ourservice_videoproduction.mp4",
    path: "/videoproduction",
    tags: ["Corporate Video", "TV Commercial", "Video Editing"],
  },
];

function Home_Our_Services({ ourServicesRef }) {
  const navigate = useNavigate();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (window.innerWidth >= 768) {
        const triggers = document.querySelectorAll(".service-item");
        triggers.forEach((trigger) => {
          gsap
            .timeline({
              scrollTrigger: {
                trigger,
                start: "top top",
                end: "+=600",
                scrub: 3,
                pin: true,
              },
            })
            .to(trigger, {
              opacity: 0,
              y: 100,
              scale: 0.9,
              duration: 1,
            });
        });
      }

      ScrollTrigger.create({
        trigger: "#home-services-section",
        start: "top 10%",
        onEnter: () => {
          gsap.to("#home-services-section", {
            backgroundColor: "#2a014f",
            duration: 1,
            color: "white",
          });
        },
        onLeaveBack: () => {
          gsap.to("#home-services-section", {
            backgroundColor: "white",
            duration: 1,
            color: "black",
          });
        },
      });
    });

    return () => ctx.revert();
  }, []);

  function onClickCard(path) {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  return (
    <section
      id="home-services-section"
      className="px-5 py-10 sm:px-10 sm:py-12 md:px-20 md:py-20 overflow-x-hidden"
    >
      <div className="flex items-center justify-between">
        <div
          ref={ourServicesRef}
          className="flex flex-col text-2xl md:text-4xl lg:text-7xl font-semibold"
        >
          <h2>OUR</h2>
          <p className="ms-8 md:ms-12">SERVICES</p>
        </div>

        <Link
          to="/services"
          onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
          aria-label="View all services"
          className="h-12 w-12 md:h-16 md:w-16 lg:h-24 lg:w-24 relative rounded-full bg-white shadow-md hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
        >
          <GoArrowUpRight
            className="absolute w-full h-full p-3 text-violet-700"
            aria-hidden="true"
          />
        </Link>
      </div>

      <div className="flex flex-col gap-14 mt-24 md:mt-36 mb-16">
        {SERVICES.map((service) => (
          <div
            key={service.title}
            className="service-item rounded-tr-[100px] md:rounded-tr-[150px] min-h-[80vh] max-h-max text-black flex flex-col-reverse md:flex-row justify-between gap-10 items-center bg-white rounded-[40px] md:rounded-[50px] shadow-xl overflow-hidden"
          >
            {/* Left Section */}
            <div className="flex flex-col py-6 gap-6 sm:gap-8 lg:gap-10 px-6 sm:ps-14 basis-full lg:basis-[55%] justify-between">
              <h3 className="flex flex-col text-4xl sm:text-5xl lg:text-6xl font-medium">
                {service.title.split(" ").map((word, i) => (
                  <span key={i}>{word}</span>
                ))}
              </h3>

              <div className="flex gap-3 flex-wrap">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border-2 hover:text-white border-gray-800 hover:bg-violet-800 hover:border-violet-800 rounded-full transition-all ease-in-out duration-150 px-3 py-1 sm:px-5 sm:py-2 text-gray-700 text-sm sm:text-base"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-gray-600 text-sm sm:text-base lg:text-lg">
                {service.description}
              </p>

              <button
                type="button"
                onClick={() => onClickCard(service.path)}
                className="relative h-12 sm:h-14 w-fit px-5 sm:px-8 rounded-2xl text-white text-sm sm:text-base lg:text-xl font-semibold bg-violet-800 hover:bg-violet-900 hover:scale-105 overflow-hidden shadow-lg cursor-pointer transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                FIND OUT MORE
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -left-full w-24 h-full bg-gradient-to-r from-transparent via-white to-transparent opacity-60 animate-shine"
                />
              </button>
            </div>

            {/* Right Section */}
            <LazyVideo
              className="h-64 sm:h-80 md:h-[500px] w-full md:w-[320px] lg:w-[420px] xl:w-[580px] object-cover rounded-tr-[100px] md:rounded-tr-[150px] bg-[#1a0133]"
              src={service.video}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Home_Our_Services;
