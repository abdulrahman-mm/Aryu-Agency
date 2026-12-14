"use client";

import { useState } from "react";
import Link from "next/link";
import { FaRegCalendar } from "react-icons/fa";
import { GoArrowUpRight } from "react-icons/go";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import img1 from "@/assets/insightsupdates_image1.svg";
import img2 from "@/assets/insightsupdates_image2.svg";
import img3 from "@/assets/insightsupdates_image3.svg";
import OptimizedImage from "@/components/OptimizedImage";

const TOPICS = ["All", "Branding", "Design", "Marketing", "Video"];

const ARTICLES = [
  {
    title: "Innovation Beyond Imagination",
    topic: "Branding",
    date: "July 22, 2024",
    readTime: "4 min read",
    excerpt:
      "How daring creative direction and cohesive brand systems help emerging companies compete on the global stage.",
    image: img1.src,
  },
  {
    title: "Turning Bold Ideas Into Reality",
    topic: "Marketing",
    date: "July 22, 2024",
    readTime: "5 min read",
    excerpt:
      "Bridging storytelling and performance analytics to turn attention into measurable customer growth.",
    image: img2.src,
  },
  {
    title: "Where Design Reimagines the Future",
    topic: "Design",
    date: "July 22, 2024",
    readTime: "6 min read",
    excerpt:
      "Why human-centered UI/UX and accessible motion design are defining the next generation of digital products.",
    image: img3.src,
  },
  {
    title: "Cinematic Storytelling for Global Social Feeds",
    topic: "Video",
    date: "August 14, 2024",
    readTime: "4 min read",
    excerpt:
      "Structuring short-form brand films and product commercials that hook viewers in the first three seconds.",
    image: img1.src,
  },
];

export default function InsightsView() {
  const [topic, setTopic] = useState("All");

  const filtered =
    topic === "All"
      ? ARTICLES
      : ARTICLES.filter((a) => a.topic === topic);

  return (
    <div className="overflow-hidden min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1 px-5 py-10 sm:px-10 sm:py-14 md:px-20 md:py-16">
        <div className="max-w-3xl">
          <p className="tracking-[10px] sm:tracking-[12px] text-purple-900 font-poppins text-xs sm:text-sm font-semibold uppercase mb-3">
            INSIGHTS &amp; UPDATES
          </p>
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-sans leading-tight text-gray-900">
            Ideas Shaping{" "}
            <span className="font-semibold text-purple-900">
              Tomorrow&apos;s Brands
            </span>
          </h1>
          <p className="text-gray-600 font-lato text-base sm:text-lg mt-5">
            Perspectives on brand strategy, UI/UX craft, video storytelling, and
            global digital growth from our studio in Chennai.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter articles by topic"
          className="flex gap-2 sm:gap-3 flex-wrap my-10"
        >
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={topic === t}
              onClick={() => setTopic(t)}
              className={`px-5 py-2.5 rounded-3xl border text-sm sm:text-base font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 ${
                topic === t
                  ? "bg-violet-800 text-white border-violet-800 shadow-md"
                  : "bg-white text-gray-700 border-gray-300 hover:border-violet-800 hover:text-violet-800"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((article) => (
            <article
              key={article.title}
              className="group rounded-3xl border border-gray-200 bg-white overflow-hidden shadow-sm hover:shadow-xl hover:border-violet-300 transition-all duration-300 flex flex-col"
            >
              <div className="overflow-hidden h-64 bg-gray-100">
                <OptimizedImage
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={500}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 gap-4">
                <div>
                  <div className="flex items-center justify-between text-xs sm:text-sm text-gray-600 mb-3">
                    <span className="px-3 py-1 rounded-full bg-violet-100 text-purple-900 font-semibold">
                      {article.topic}
                    </span>
                    <span className="flex items-center gap-2">
                      <FaRegCalendar aria-hidden="true" />
                      {article.date} • {article.readTime}
                    </span>
                  </div>

                  <h2 className="text-2xl font-semibold text-gray-900">
                    {article.title}
                  </h2>
                  <p className="text-gray-600 mt-3 text-sm sm:text-base leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <Link
                  href="/contactus"
                  className="inline-flex items-center gap-2 text-violet-800 font-semibold hover:text-purple-950 transition-colors pt-2"
                >
                  <span>Discuss This With Our Team</span>
                  <GoArrowUpRight className="w-5 h-5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
