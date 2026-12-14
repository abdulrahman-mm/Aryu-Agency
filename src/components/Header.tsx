"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import aryuLogo from "@/assets/aryulogo.svg";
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
 * Inner-page header.
 * Smart behaviour: hides while scrolling down, reappears the moment you
 * scroll up (always visible near the top / while the menu is open).
 * Glass violet bar — the old header_background.png is gone, so one less
 * heavy image on every page.
 */
export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { hidden, scrolled } = useSmartHeader();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 px-6 lg:px-20 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          hidden && !isMenuOpen ? "-translate-y-[110%]" : "translate-y-0"
        } ${scrolled ? "py-2" : "py-3"}`}
        style={{
          background:
            "linear-gradient(100deg, rgba(18,0,36,0.94), rgba(42,1,79,0.92) 55%, rgba(58,4,105,0.9))",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          boxShadow: scrolled
            ? "0 18px 45px -18px rgba(42,1,79,0.65)"
            : "0 8px 30px -18px rgba(42,1,79,0.5)",
        }}
      >
        <div className="flex justify-between items-center">
          <Link
            href="/"
            aria-label="Aryu Agency Home"
            className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
          >
            <OptimizedImage
              src={aryuLogo}
              alt="Aryu Agency"
              width={120}
              height={48}
              priority
              className={`w-auto transition-all duration-300 hover:scale-105 ${
                scrolled ? "h-9 lg:h-10" : "h-10 lg:h-12"
              }`}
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
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`group relative z-10 inline-flex overflow-hidden text-sm xl:text-base font-medium transition-colors duration-300 rounded-md px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 ${
                  isActive(item.href)
                    ? "text-violet-200 underline decoration-fuchsia-400 decoration-2 underline-offset-4"
                    : "text-white hover:text-violet-200"
                }`}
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
            aria-controls="mobile-nav-menu"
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
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            className="header-menu-in lg:hidden mt-4 bg-white text-gray-900 rounded-2xl shadow-xl p-5 space-y-2"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`block py-2 px-3 rounded-xl font-medium transition-colors ${
                  isActive(item.href)
                    ? "bg-violet-50 text-violet-900 font-semibold"
                    : "hover:bg-gray-50 hover:text-violet-800"
                }`}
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
      {/* Spacer: header is fixed now, keep page content below it */}
      <div aria-hidden="true" className="h-[64px] lg:h-[72px] bg-[#2a014f]" />
    </>
  );
}
