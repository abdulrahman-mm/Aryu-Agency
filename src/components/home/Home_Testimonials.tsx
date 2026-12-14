"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIALS = [
  {
    quote:
      "Aryu Agency completely transformed our visual identity and digital campaigns. Their Chennai team operates with true global speed and precision.",
    author: "Ananya Krishnan",
    role: "Founder, Biokosmetics",
  },
  {
    quote:
      "From UI/UX redesign to performance ads, our conversion rate jumped within the first 60 days. A rare blend of bold design and measurable ROI.",
    author: "David Chen",
    role: "Head of Growth, Skincare USA",
  },
  {
    quote:
      "Their video production and motion storytelling gave our product launch the exact cinematic edge we needed to stand out internationally.",
    author: "Rohan Mehta",
    role: "Marketing Director, Gadget Mart",
  },
];

export default function Home_Testimonials() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".testimonial-card",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".testimonials-grid",
            start: "top 85%",
            once: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="bg-white px-5 py-14 sm:px-10 sm:py-16 md:px-20 md:py-24 border-b border-gray-100">
      <div className="max-w-2xl mb-12">
        <p className="text-xs sm:text-sm uppercase tracking-[8px] text-purple-900 font-poppins font-semibold mb-2">
          CLIENT VOICES
        </p>
        <h2 className="text-3xl sm:text-5xl font-semibold text-gray-900">
          Trusted by Ambitious Teams
        </h2>
      </div>

      <div className="testimonials-grid grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((item) => (
          <blockquote
            key={item.author}
            className="testimonial-card rounded-3xl border border-gray-200 bg-[#fbfbfb] p-8 flex flex-col justify-between gap-6 hover:border-violet-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
              &ldquo;{item.quote}&rdquo;
            </p>
            <footer className="pt-4 border-t border-gray-200">
              <p className="font-semibold text-gray-900">{item.author}</p>
              <p className="text-sm text-purple-900">{item.role}</p>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
