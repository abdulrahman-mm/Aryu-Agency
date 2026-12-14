import Link from "next/link";
import { GoArrowUpRight } from "react-icons/go";

/**
 * New premium sections for the home page.
 * Server components + CSS reveal (zero extra JS, zero images/videos),
 * styled in the existing deep-violet theme.
 */

/* ---------------- Services marquee strip ---------------- */

const MARQUEE_ITEMS = [
  "Brand Identity",
  "UI/UX Design",
  "Digital Marketing",
  "Video Production",
  "Motion Graphics",
  "SEO & Performance Ads",
  "Packaging Design",
  "Social Media",
];

export function Home_ServicesMarquee() {
  const row = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <section
      aria-label="Aryu Agency capabilities"
      className="overflow-hidden bg-[#2a014f] py-5 sm:py-6 border-y border-white/10"
    >
      <div className="flex w-max items-center gap-10 whitespace-nowrap animate-marquee-slow px-5">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-10">
            <span className="font-poppins text-sm sm:text-base font-semibold uppercase tracking-[4px] text-white/90">
              {item}
            </span>
            <span aria-hidden="true" className="text-gradient-aryu text-lg">
              ✦
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    description:
      "We dig into your brand, audience and competitors to find the sharpest possible angle before a single pixel is placed.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Identity, UI/UX and campaign visuals crafted in our Chennai studio — bold, premium and unmistakably yours.",
  },
  {
    step: "03",
    title: "Produce",
    description:
      "Films, motion graphics and content produced end-to-end, cut for every screen your audience actually uses.",
  },
  {
    step: "04",
    title: "Grow",
    description:
      "SEO, performance ads and social campaigns measured against real numbers, then refined month after month.",
  },
];

export function Home_Process() {
  return (
    <section className="bg-white px-5 py-14 sm:px-10 sm:py-16 md:px-20 md:py-24">
      <div className="reveal-up flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div>
          <p className="text-xs sm:text-sm uppercase tracking-[8px] text-purple-900 font-poppins font-semibold mb-2">
            HOW WE WORK
          </p>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-gray-900">
            From Idea to <span className="text-gradient-aryu">Impact</span>
          </h2>
        </div>
        <p className="text-gray-600 font-lato text-base sm:text-lg max-w-md leading-relaxed">
          One senior team across strategy, design, film and marketing — no
          hand-offs, no dilution, no agency telephone game.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {PROCESS_STEPS.map((item) => (
          <article
            key={item.step}
            className="reveal-up premium-card group rounded-[32px] border border-gray-200 bg-[#fbfbfb] p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-400 hover:shadow-[0_28px_60px_-28px_rgba(42,1,79,0.5)]"
          >
            <p className="font-poppins text-4xl sm:text-5xl font-bold text-gradient-aryu">
              {item.step}
            </p>
            <h3 className="mt-5 text-xl sm:text-2xl font-semibold text-gray-900">
              {item.title}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
              {item.description}
            </p>
            <span
              aria-hidden="true"
              className="mt-6 block h-1 w-10 rounded-full bg-gradient-to-r from-[#632bff] to-[#ff26e6] transition-all duration-500 group-hover:w-full"
            />
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Why Aryu (bento) ---------------- */

const WHY_CARDS = [
  {
    title: "Design, Marketing & Film — One Roof",
    description:
      "Brand identity, UI/UX, performance marketing and cinematic video from a single accountable team, so every touchpoint tells the same story.",
    href: "/services",
    span: "lg:col-span-2",
    dark: true,
  },
  {
    title: "Chennai HQ, Global Delivery",
    description:
      "Rooted in Chennai, partnering with ambitious brands across North America, the UK, UAE, Singapore and Australia.",
    href: "/aboutus",
    span: "",
    dark: false,
  },
  {
    title: "Data-Backed Creativity",
    description:
      "Campaigns and designs measured against recall, ROAS and conversion — creativity that has to prove itself.",
    href: "/work",
    span: "",
    dark: false,
  },
  {
    title: "Built to Perform on Every Screen",
    description:
      "From billboards to 9:16 social cuts, every asset is engineered for the exact screen and moment it will be seen in.",
    href: "/videoproduction",
    span: "lg:col-span-2",
    dark: false,
  },
];

export function Home_WhyAryu() {
  return (
    <section className="bg-[#fbfbfb] px-5 py-14 sm:px-10 sm:py-16 md:px-20 md:py-24">
      <div className="reveal-up max-w-2xl mb-12">
        <p className="text-xs sm:text-sm uppercase tracking-[8px] text-purple-900 font-poppins font-semibold mb-2">
          WHY ARYU
        </p>
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-gray-900">
          A Studio Built for <span className="text-gradient-aryu">Bold Brands</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {WHY_CARDS.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className={`reveal-up premium-card group rounded-[36px] rounded-tr-[90px] p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 ${card.span} ${
              card.dark
                ? "bg-gradient-to-br from-[#16002b] via-[#2a014f] to-[#3a0469] text-white shadow-[0_30px_70px_-30px_rgba(42,1,79,0.8)]"
                : "bg-white border border-gray-200 text-gray-900 hover:border-violet-400 hover:shadow-[0_28px_60px_-28px_rgba(42,1,79,0.45)]"
            }`}
          >
            <div className="flex items-start justify-between gap-6">
              <h3 className="text-2xl sm:text-3xl font-semibold leading-tight">
                {card.title}
              </h3>
              <span
                aria-hidden="true"
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:rotate-12 ${
                  card.dark
                    ? "bg-white/15 text-white group-hover:bg-fuchsia-500"
                    : "bg-violet-100 text-violet-800 group-hover:bg-violet-800 group-hover:text-white"
                }`}
              >
                <GoArrowUpRight className="h-5 w-5" />
              </span>
            </div>
            <p
              className={`mt-4 text-sm sm:text-base leading-relaxed max-w-xl ${
                card.dark ? "text-violet-100" : "text-gray-600"
              }`}
            >
              {card.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */

const FAQS = [
  {
    q: "What services does Aryu Agency offer?",
    a: "Creative design (brand identity, UI/UX, digital and packaging design), digital marketing (SEO, performance ads, social media, content and email), and video production (commercials, corporate films, motion graphics and editing) — all from one team in Chennai.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. Aryu partners with brands across North America, the United Kingdom, the UAE, Singapore and Australia, with discovery calls and reviews scheduled around your timezone.",
  },
  {
    q: "How does a project usually start?",
    a: "With a short discovery call to understand your goals, audience and timeline. From there we share a tailored proposal with scope, deliverables and pricing before any work begins.",
  },
  {
    q: "Can you handle design, marketing and video together?",
    a: "That is exactly how we are built. Keeping identity, campaigns and film under one roof means your brand looks, sounds and performs consistently everywhere.",
  },
  {
    q: "How is pricing decided?",
    a: "Every engagement is scoped to your goals — a brand identity, a campaign or a film each carry different effort. You receive a clear, itemised quote up front, with no hidden add-ons later.",
  },
];

export function Home_FAQ() {
  return (
    <section className="bg-white px-5 py-14 sm:px-10 sm:py-16 md:px-20 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16">
        <div className="reveal-up">
          <p className="text-xs sm:text-sm uppercase tracking-[8px] text-purple-900 font-poppins font-semibold mb-2">
            QUESTIONS
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold text-gray-900 leading-tight">
            Everything Brands <span className="text-gradient-aryu">Ask Us</span>
          </h2>
          <p className="mt-5 text-gray-600 font-lato text-base sm:text-lg leading-relaxed max-w-md">
            Something else on your mind? Reach out and the team will get back
            with a straight answer.
          </p>
          <Link
            href="/contactus"
            className="mt-7 inline-flex items-center gap-2 rounded-full border-2 border-purple-900 px-6 py-3 font-semibold text-purple-950 transition-all duration-300 hover:bg-purple-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-700"
          >
            Ask a Question
            <GoArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>

        <div className="flex flex-col gap-4">
          {FAQS.map((faq) => (
            <details
              key={faq.q}
              className="faq-item reveal-up rounded-3xl border border-gray-200 bg-[#fbfbfb] px-6 py-5 transition-all duration-300"
            >
              <summary className="flex items-center justify-between gap-6 text-base sm:text-lg font-semibold text-gray-900">
                {faq.q}
                <span
                  aria-hidden="true"
                  className="faq-chevron flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-800 text-xl leading-none"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Final CTA ---------------- */

export function Home_FinalCTA() {
  return (
    <section className="px-4 pb-16 pt-4 sm:px-8 sm:pb-20 bg-white">
      <div className="reveal-up premium-card relative mx-auto w-full sm:w-11/12 lg:w-[86vw] overflow-hidden rounded-[40px] rounded-tr-[110px] bg-gradient-to-br from-[#120024] via-[#2a014f] to-[#3a0469] px-6 py-16 sm:px-12 sm:py-20 text-center text-white shadow-[0_40px_90px_-35px_rgba(42,1,79,0.85)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-fuchsia-500/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-violet-500/30 blur-3xl"
        />
        <div className="relative">
          <p className="font-pinyon text-4xl sm:text-5xl text-violet-200">
            Let&apos;s Create
          </p>
          <h2 className="mx-auto mt-3 max-w-3xl font-poppins text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.08]">
            Your Brand&apos;s Next Chapter Starts Here
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base text-violet-100 leading-relaxed">
            Tell us where you want your brand to go. We will bring the design,
            marketing and film craft to get it there.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contactus"
              className="inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold text-white shadow-lg shadow-fuchsia-900/40 transition-all duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              style={{
                background:
                  "linear-gradient(95deg, #632bff, #a855f7 55%, #ff26e6)",
              }}
            >
              Start a Project
              <GoArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <a
              href="tel:+919994715106"
              className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-purple-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              +91 99947 15106
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
