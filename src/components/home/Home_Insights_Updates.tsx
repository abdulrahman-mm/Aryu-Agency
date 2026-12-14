"use client";

import Link from "next/link";
import { FaRegCalendar } from "react-icons/fa";
import { GoArrowUpRight } from "react-icons/go";
import insightsupdates_image1 from "@/assets/insightsupdates_image1.svg";
import insightsupdates_image2 from "@/assets/insightsupdates_image2.svg";
import insightsupdates_image3 from "@/assets/insightsupdates_image3.svg";
import OptimizedImage from "@/components/OptimizedImage";

export default function Home_Insights_Updates() {
  return (
    <section
      id="home-insights-updates-section"
      className="px-5 py-12 sm:px-10 sm:py-16 md:px-20 md:py-24 bg-white"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <p className="text-xs sm:text-sm uppercase tracking-[8px] text-purple-900 font-poppins font-semibold mb-2">
            JOURNAL
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-gray-900">
            Insights &amp; Updates
          </h2>
        </div>

        <Link
          href="/insights"
          className="inline-flex items-center gap-2 text-purple-950 font-semibold hover:text-violet-700 transition-colors"
        >
          <span>Read All Insights</span>
          <GoArrowUpRight className="w-5 h-5" aria-hidden="true" />
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 my-10 md:my-16">
        <article className="group flex flex-col gap-4 lg:gap-5 basis-full lg:basis-1/2">
          <Link href="/insights" className="overflow-hidden rounded-2xl block">
            <OptimizedImage
              src={insightsupdates_image1.src}
              alt="Innovation Beyond Imagination editorial visual"
              loading="lazy"
              decoding="async"
              width={800}
              height={520}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="w-full h-auto rounded-2xl transition-transform duration-500 group-hover:scale-105"
            />
          </Link>
          <h3 className="text-2xl sm:text-3xl font-semibold text-gray-900">
            Innovation Beyond Imagination
          </h3>
          <div className="flex items-center gap-2 text-sm sm:text-base text-gray-600">
            <FaRegCalendar aria-hidden="true" />
            <p>July 22, 2024</p>
          </div>
        </article>

        <div className="flex flex-col gap-6 basis-full lg:basis-1/2 justify-center">
          {[
            {
              img: insightsupdates_image2.src,
              title: "Turning Bold Ideas Into Reality",
            },
            {
              img: insightsupdates_image3.src,
              title: "Where Design Reimagines the Future",
            },
          ].map((article) => (
            <article
              key={article.title}
              className="group flex flex-col md:flex-row gap-4 lg:gap-6 p-3 rounded-2xl hover:bg-[#fbfbfb] transition-colors"
            >
              <Link
                href="/insights"
                className="overflow-hidden rounded-2xl shrink-0 block"
              >
                <OptimizedImage
                  src={article.img}
                  alt={article.title}
                  loading="lazy"
                  decoding="async"
                  width={512}
                  height={340}
                  sizes="(max-width: 768px) 100vw, 256px"
                  className="w-full md:w-64 h-auto rounded-2xl transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-col justify-center gap-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FaRegCalendar aria-hidden="true" />
                  <p>July 22, 2024</p>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-900">
                  {article.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
