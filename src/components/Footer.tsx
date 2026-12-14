"use client";

import Link from "next/link";
import aryulogo from "@/assets/aryulogo.svg";
import facebookWhite from "@/assets/facebook_white.svg";
import linkedinWhite from "@/assets/linkedin_white.svg";
import LazyVideo from "@/components/LazyVideo";
import OptimizedImage from "@/components/OptimizedImage";

const FOOTER_SERVICES = [
  { name: "All Services", href: "/services" },
  { name: "Video Production", href: "/videoproduction" },
  { name: "Digital Marketing", href: "/digitalmarketing" },
  { name: "Creative Design", href: "/creativedesign" },
  { name: "UI and UX Design", href: "/creativedesign/uianduxdesign" },
  { name: "Brand Promotion Design", href: "/creativedesign/brandpromotiondesign" },
];

const FOOTER_COMPANY = [
  { name: "About Us", href: "/aboutus" },
  { name: "Our Work", href: "/work" },
  { name: "Insights & Blog", href: "/insights" },
  { name: "Contact Us", href: "/contactus" },
];

const MARQUEE_LOGOS = Array(8).fill(aryulogo.src);

export default function Footer() {

  return (
    <footer className="bg-black text-white">
      <div className="relative h-[240px] md:h-[440px] overflow-hidden bg-[#130026]">
        <LazyVideo
          src="/Video/footer_video.mp4"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div
          aria-hidden="true"
          className="relative overflow-hidden w-full flex h-full items-center"
        >
          <div className="flex gap-10 px-8 md:px-20 whitespace-nowrap animate-marquee">
            {[...MARQUEE_LOGOS, ...MARQUEE_LOGOS].map((logoSrc, index) => (
              <OptimizedImage
                key={index}
                src={logoSrc}
                alt=""
                loading="lazy"
                decoding="async"
                width={120}
                height={96}
                className="h-16 md:h-24 w-auto object-contain flex-shrink-0"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 px-5 md:px-14 pt-12 md:pt-20 gap-10">
        {/* Services Section */}
        <div className="flex flex-col gap-4">
          <p className="text-white font-semibold text-lg tracking-wide">
            SERVICES
          </p>
          <ul className="flex flex-col text-white/75 gap-2.5 text-sm md:text-base">
            {FOOTER_SERVICES.map((service) => (
              <li key={service.href}>
                <Link
                  href={service.href}
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company Links */}
        <div className="flex flex-col gap-4">
          <p className="text-white font-semibold text-lg tracking-wide">
            COMPANY
          </p>
          <ul className="flex flex-col text-white/75 gap-2.5 text-sm md:text-base">
            {FOOTER_COMPANY.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Address Section */}
        <div className="flex flex-col gap-4">
          <p className="text-white font-semibold text-lg tracking-wide">
            GLOBAL HQ
          </p>
          <address className="not-italic text-white/75 text-sm md:text-base leading-relaxed">
            <p className="font-medium text-white/90">
              Aryu Enterprises Private Limited
            </p>
            <p>No 33/14, Ground floor, Jayammal St,</p>
            <p>Ayyavoo Colony, Aminjikarai,</p>
            <p>Chennai, Tamil Nadu 600029, India.</p>
            <p className="mt-2">
              <a
                href="tel:+919994715106"
                className="hover:text-white transition-colors"
              >
                +91 99947 15106
              </a>
            </p>
          </address>
        </div>

        {/* Social Section */}
        <div className="social-section flex flex-col gap-5">
          <p className="text-white font-semibold text-lg tracking-wide">
            OUR SOCIAL
          </p>
          <div className="text-white flex gap-4">
            <a
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Aryu Agency on Facebook"
              href="https://www.facebook.com/aryu.agency/"
              className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <OptimizedImage
                src={facebookWhite.src}
                alt="Facebook"
                loading="lazy"
                width={40}
                height={40}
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
              <OptimizedImage
                src={linkedinWhite.src}
                alt="LinkedIn"
                loading="lazy"
                width={40}
                height={40}
                className="w-10 h-10 hover:scale-110 transition-transform"
              />
            </a>
          </div>
        </div>

        {/* Brand Summary */}
        <div className="flex flex-col gap-4">
          <div className="flex gap-4 items-center">
            <div
              
              aria-hidden="true"
              className="animate-heart w-12 h-12 rounded-full bg-white/30 flex justify-center items-center shrink-0"
            >
              <div className="w-7 h-7 rounded-full bg-white" />
            </div>

            <p className="text-2xl font-bold text-white">
              Aryu <span className="text-violet-400">Agency</span>
            </p>
          </div>
          <p className="text-white/75 text-sm leading-relaxed">
            Chennai-based creative studio partnering with brands worldwide.
            Creative design, smart marketing, and engaging videos in one place.
          </p>
        </div>
      </div>

      <div className="flex flex-col-reverse px-5 md:px-14 md:flex-row items-center justify-between text-white/75 py-8 md:py-12 mt-8 border-t border-white/10 gap-4">
        <p className="text-center md:text-left text-sm">
          Copyright © ARYU AGENCY {new Date().getFullYear()}
        </p>
        <div className="flex gap-3 sm:gap-5 text-center md:text-left text-xs md:text-sm items-center">
          <Link
            href="/privacy-policy"
            className="hover:text-white transition-colors"
          >
            Privacy Policy
          </Link>
          <span aria-hidden="true">|</span>
          <Link
            href="/terms-and-conditions"
            className="hover:text-white transition-colors"
          >
            Terms &amp; Conditions
          </Link>
          <span aria-hidden="true">|</span>
          <Link
            href="/sitemap.xml"
            className="hover:text-white transition-colors"
          >
            Site Map
          </Link>
        </div>
      </div>
    </footer>
  );
}
