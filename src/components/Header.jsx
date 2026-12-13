import { useEffect, useRef, useState } from "react";
import aryu_logo from "../assets/aryulogo.svg";
import { Link, useLocation } from "react-router-dom";
import { gsap } from "gsap";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "About Us", to: "/aboutus" },
  { label: "Contact Us", to: "/contactus" },
];

const Header = () => {
  const location = useLocation();
  const headerRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !headerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: -30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
      );
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (isMenuOpen && mobileMenuRef.current) {
      gsap.fromTo(
        mobileMenuRef.current,
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }
      );
    }
  }, [isMenuOpen]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <header
      ref={headerRef}
      className="bg-[url('././assets/header_background.png')] bg-[#2a014f] bg-cover bg-center px-6 lg:px-20 py-3 shadow-md"
    >
      <div className="flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          onClick={scrollToTop}
          aria-label="Aryu Agency Home"
          className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
        >
          <img
            src={aryu_logo}
            alt="Aryu Agency"
            width="120"
            height="48"
            className="h-10 lg:h-12 w-auto transition-transform duration-300 hover:scale-105"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="relative max-md:hidden flex gap-8 lg:gap-10 border text-white px-6 py-3 bg-white/10 backdrop-blur-md border-white/15 rounded-full overflow-hidden shadow-lg"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -left-full w-20 h-full bg-gradient-to-r from-transparent via-white to-transparent opacity-50 animate-shine"
          />

          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={scrollToTop}
                aria-current={isActive ? "page" : undefined}
                className={`group relative z-10 inline-flex overflow-hidden font-medium transition-colors duration-300 rounded-md px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 ${
                  isActive ? "text-violet-200 underline underline-offset-4" : "text-white hover:text-violet-200"
                }`}
              >
                <span className="relative inline-flex overflow-hidden">
                  <span className="inline-block translate-y-0 skew-y-0 transition duration-500 group-hover:translate-y-[-160%] group-hover:skew-y-12">
                    {item.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-block absolute translate-y-[164%] skew-y-12 transition duration-500 group-hover:translate-y-0 group-hover:skew-y-0"
                  >
                    {item.label}
                  </span>
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Get Started CTA */}
        <Link
          to="/contactus"
          onClick={scrollToTop}
          className="max-md:hidden group relative z-10 inline-flex w-fit overflow-hidden rounded-full bg-white px-5 py-2.5 text-black font-semibold shadow-sm hover:bg-violet-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
        >
          <span className="relative inline-flex overflow-hidden">
            <span className="inline-block translate-y-0 skew-y-0 transition duration-500 group-hover:translate-y-[-160%] group-hover:skew-y-12">
              Get Started
            </span>
            <span
              aria-hidden="true"
              className="inline-block absolute translate-y-[164%] skew-y-12 transition duration-500 group-hover:translate-y-0 group-hover:skew-y-0"
            >
              Get Started
            </span>
          </span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden text-white p-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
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
              d={
                isMenuOpen
                  ? "M6 18L18 6M6 6l12 12"
                  : "M4 6h16M4 12h16m-7 6h7"
              }
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav
          id="mobile-nav-menu"
          ref={mobileMenuRef}
          aria-label="Mobile navigation"
          className="md:hidden mt-4 bg-white text-gray-900 rounded-2xl shadow-xl p-5 space-y-3"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="block py-1.5 font-medium hover:text-violet-800 transition-colors"
              onClick={() => {
                setIsMenuOpen(false);
                scrollToTop();
              }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/contactus"
            className="block text-center bg-violet-800 text-white font-semibold py-2.5 rounded-full hover:bg-violet-900 transition-colors"
            onClick={() => {
              setIsMenuOpen(false);
              scrollToTop();
            }}
          >
            Get Started
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
