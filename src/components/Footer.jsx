import { useEffect } from "react";
import { gsap } from "gsap";
import { Link, useNavigate } from "react-router-dom";
import aryulogo from "../assets/aryulogo.svg";
import facebook_white from "../assets/facebook_white.svg";
import linkedin_white from "../assets/linkedin_white.svg";
import LazyVideo from "./LazyVideo";

const FOOTER_SERVICES = [
  { name: "All Services", path: "/services" },
  { name: "Video Production", path: "/videoproduction" },
  { name: "Digital Marketing", path: "/digitalmarketing" },
  { name: "Creative Design", path: "/creativedesign" },
  { name: "UI and UX Design", path: "/creativedesign/uianduxdesign" },
  { name: "Brand Promotion Design", path: "/creativedesign/brandpromotiondesign" },
];

const MARQUEE_LOGOS = Array(10).fill(aryulogo);

function Footer() {
  const navigate = useNavigate();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const tween = gsap.to("#heart_beat", {
      scale: 1.2,
      duration: 1,
      yoyo: true,
      repeat: -1,
      ease: "power1.inOut",
    });

    return () => tween.kill();
  }, []);

  const onClickRoute = (location) => {
    navigate(location);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <footer className="bg-black">
      <div className="relative h-[260px] md:h-[480px] overflow-hidden bg-[#130026]">
        <LazyVideo
          src="/Video/footer_video.mp4"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div
          aria-hidden="true"
          className="relative overflow-hidden w-full flex h-full items-center"
        >
          <div className="flex gap-8 px-8 md:px-20 whitespace-nowrap animate-marquee">
            {[...MARQUEE_LOGOS, ...MARQUEE_LOGOS].map((logo, index) => (
              <img
                key={index}
                src={logo}
                alt=""
                loading="lazy"
                decoding="async"
                width="120"
                height="96"
                className="h-16 md:h-24 w-auto object-contain flex-shrink-0"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap px-5 md:px-14 flex-col md:flex-row items-start justify-between pt-12 md:pt-20 gap-10 md:gap-16">
        {/* Services Section */}
        <div className="flex flex-col gap-5 flex-1">
          <p className="text-white font-semibold text-lg">SERVICES</p>
          <ul className="flex flex-col text-white/75 gap-2.5">
            {FOOTER_SERVICES.map((service) => (
              <li key={service.path}>
                <button
                  type="button"
                  onClick={() => onClickRoute(service.path)}
                  className="text-left cursor-pointer hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded"
                >
                  {service.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Company & Address Section */}
        <div className="flex flex-col gap-5 flex-1">
          <p className="text-white font-semibold text-lg">ADDRESS</p>
          <address className="not-italic text-white/75 leading-relaxed">
            <p>Aryu Enterprises Private Limited</p>
            <p>No 33/ 14, Ground floor, Jayammal St,</p>
            <p>Ayyavoo Colony, Aminjikarai,</p>
            <p>Chennai, India.</p>
            <p className="mt-1">Contact no: 99947 15106</p>
          </address>
          <div className="flex gap-5 text-white/80 text-sm font-medium">
            <Link
              to="/aboutus"
              onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
              className="hover:text-white underline underline-offset-4"
            >
              About Us
            </Link>
            <Link
              to="/contactus"
              onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
              className="hover:text-white underline underline-offset-4"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Social Section */}
        <div className="social-section flex flex-col gap-7">
          <p className="text-white font-semibold text-lg">OUR SOCIAL</p>
          <div className="text-white flex gap-5 font-semibold text-lg">
            <a
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Aryu Agency on Facebook"
              href="https://www.facebook.com/aryu.agency/"
              className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <img
                src={facebook_white}
                alt="Facebook"
                loading="lazy"
                width="40"
                height="40"
                className="w-10 h-10 hover:scale-110 transition-transform"
              />
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Aryu Agency on LinkedIn"
              href="https://www.linkedin.com/company/aryu-agency/posts/?feedView=all"
              className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <img
                src={linkedin_white}
                alt="LinkedIn"
                loading="lazy"
                width="40"
                height="40"
                className="w-10 h-10 hover:scale-110 transition-transform"
              />
            </a>
          </div>
        </div>

        {/* Brand Summary */}
        <div className="flex flex-col gap-5 flex-1">
          <div className="flex gap-5 items-center">
            <div
              id="heart_beat"
              aria-hidden="true"
              className="w-14 h-14 rounded-full bg-white/40 flex justify-center items-center"
            >
              <div className="w-8 h-8 rounded-full bg-white" />
            </div>

            <p className="text-2xl font-bold text-white">
              Aryu <span className="text-violet-400">Agency</span>
            </p>
          </div>
          <p className="text-white/75 text-sm md:text-base">
            Creative design, smart marketing, and engaging videos – all in one
            place to make your brand stand out with Aryu Agency.
          </p>
        </div>
      </div>

      <div className="flex flex-col-reverse px-5 md:px-14 md:flex-row items-center justify-between text-white/75 py-6 md:py-14 gap-4">
        <p className="text-center md:text-left text-sm md:text-base">
          Copyright © ARYU AGENCY 2025
        </p>
        <div className="flex gap-3 sm:gap-5 text-center md:text-left text-xs md:text-base items-center">
          <span>Privacy Policy</span>
          <span aria-hidden="true">|</span>
          <span>Terms &amp; Condition</span>
          <span aria-hidden="true">|</span>
          <a
            href="https://aryu.agency/sitemap.xml"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Site Map
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
