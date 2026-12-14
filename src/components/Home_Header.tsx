"use client";

import { useState } from "react";
import Link from "next/link";
import aryulogo from "@/assets/aryulogo.svg";
import OptimizedImage from "@/components/OptimizedImage";
import { useSmartHeader } from "@/hooks/useSmartHeader";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About Us", href: "/aboutus" },
  { label: "Insights", href: "/insights" },
  { label: "Contact Us", href: "/contactus" },
];

function RollingLabel({ label }: { label: string }) {
  return (
    <span className="relative inline-flex overflow-hidden">
      <span className="inline-block translate-y-0 skew-y-0 transition duration-500 group-hover:translate-y-[-160%] group-hover:skew-y-12">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="inline-block absolute translate-y-[164%] skew-y-12 transition duration-500 group-hover:translate-y-0 group-hover:skew-y-0"
      >
        {label}
      </span>
    </span>
  );
}

/**
 * Home header: transparent over the hero video, turns into the glass
 * violet bar once you scroll, hides on scroll down, returns on scroll up.
 */
export default function Home_Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { hidden, scrolled } = useSmartHeader();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-6 lg:px-20 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        hidden && !isMenuOpen ? "-translate-y-[110%]" : "translate-y-0"
      } ${scrolled ? "py-2.5" : "py-4"}`}
      style={
        scrolled
          ? {
              background:
                "linear-gradient(100deg, rgba(18,0,36,0.92), rgba(42,1,79,0.9) 55%, rgba(58,4,105,0.88))",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 18px 45px -18px rgba(42,1,79,0.65)",
            }
          : { background: "transparent" }
      }
    >
      <div className="flex justify-between items-center">
        <Link
          href="/"
          aria-label="Aryu Agency Home"
          className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
        >
          <OptimizedImage
            src={aryulogo}
            alt="Aryu Agency"
            width={120}
            height={40}
            priority
            className="h-10 w-auto object-contain transition-transform duration-300 hover:scale-105"
          />
        </Link>

        <nav
          aria-label="Main navigation"
          className="relative max-lg:hidden flex gap-7 xl:gap-9 border text-white px-7 py-3 bg-white/10 backdrop-blur-md border-white/15 rounded-full overflow-hidden shadow-lg"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -left-full w-20 h-full bg-gradient-to-r from-transparent via-white to-transparent opacity-50 animate-shine"
          />
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative z-10 inline-flex overflow-hidden text-sm xl:text-base font-medium text-white hover:text-violet-200 transition-colors rounded-md px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
            >
              <RollingLabel label={item.label} />
            </Link>
          ))}
        </nav>

        <Link
          href="/contactus"
          className="max-lg:hidden group relative z-10 inline-flex w-fit overflow-hidden rounded-full px-5 py-2.5 text-white font-semibold shadow-lg shadow-fuchsia-900/30 transition-all duration-300 hover:scale-[1.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
          style={{
            background: "linear-gradient(95deg, #632bff, #a855f7 55%, #ff26e6)",
          }}
        >
          <RollingLabel label="Get Started" />
        </Link>

        <button
          type="button"
          className="lg:hidden text-white p-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="home-mobile-nav"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
            />
          </svg>
        </button>
      </div>

      {isMenuOpen && (
        <nav
          id="home-mobile-nav"
          aria-label="Mobile navigation"
          className="header-menu-in lg:hidden mt-4 bg-white text-gray-900 rounded-2xl shadow-xl p-5 space-y-2"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block py-2 px-3 rounded-xl font-medium hover:bg-gray-50 hover:text-violet-800 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contactus"
            className="block text-center text-white font-semibold py-2.5 rounded-full mt-2"
            style={{
              background: "linear-gradient(95deg, #632bff, #a855f7 55%, #ff26e6)",
            }}
            onClick={() => setIsMenuOpen(false)}
          >
            Get Started
          </Link>
        </nav>
      )}
    </header>
  );
}
