"use client";

import { useEffect, useState, type FormEvent } from "react";
import axios from "axios";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LazyVideo from "@/components/LazyVideo";
import contactusHeroImg from "@/assets/contactus_hero_image.svg";
import facebookLogo from "@/assets/facebook_logo.svg";
import linkedinLogo from "@/assets/linkedin_logo.svg";
import OptimizedImage from "@/components/OptimizedImage";

const INTEREST_OPTIONS = [
  "A new website",
  "Branding",
  "E-Commerce",
  "Development",
  "UI/UX Design",
  "SEO",
  "App from Scratch",
  "On-going Support",
];

const TIME_ZONES = [
  { label: "CHENNAI (HQ)", zone: "Asia/Kolkata" },
  { label: "LONDON", zone: "Europe/London" },
  { label: "NEW YORK", zone: "America/New_York" },
  { label: "DUBAI", zone: "Asia/Dubai" },
  { label: "SINGAPORE", zone: "Asia/Singapore" },
  { label: "TOKYO", zone: "Asia/Tokyo" },
];

export default function ContactUsView() {
  const [times, setTimes] = useState<Record<string, string>>({});
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [interestedIn, setInterestedIn] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("Send Message");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const next: Record<string, string> = {};
      TIME_ZONES.forEach(({ label, zone }) => {
        next[label] = now.toLocaleTimeString("en-US", {
          timeZone: zone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });
      });
      setTimes(next);
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("Sending...");
    setErrors({});

    try {
      await axios.post(
        "https://backoffice.aryuacademy.com/api/v1/agency-contact",
        {
          first_name: firstName,
          last_name: lastName,
          email,
          phone: phoneNo,
          company_name: companyName,
          website_url: websiteUrl,
          interested_in: interestedIn,
          message,
        }
      );
      setStatus("Message Sent!");
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhoneNo("");
      setCompanyName("");
      setWebsiteUrl("");
      setInterestedIn("");
      setMessage("");

      setTimeout(() => setStatus("Send Message"), 2500);
    } catch (err: unknown) {
      const apiErrors =
        (err as { response?: { data?: { errors?: Record<string, string> } } })
          ?.response?.data?.errors || {};
      setErrors(apiErrors);
      setStatus("Please Retry");
    }
  };

  return (
    <div className="overflow-hidden min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="px-5 py-10 sm:px-10 sm:py-14 md:px-20 md:py-16">
          <div className="flex flex-col-reverse gap-8 md:flex-row items-center md:justify-between">
            <div className="flex flex-col basis-full md:basis-[60%] text-center md:text-left">
              <p className="tracking-[10px] sm:tracking-[12px] text-purple-900 font-poppins text-xs sm:text-sm font-semibold uppercase mb-3">
                CONTACT US
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-7xl font-sans leading-tight text-gray-900">
                <span className="text-purple-900 font-semibold">Good things</span>{" "}
                happen when you say{" "}
                <span className="text-purple-900 font-semibold">hey</span>
              </h1>
            </div>

            <OptimizedImage
              priority
              src={contactusHeroImg.src}
              alt="Contact Aryu Agency"
              width={320}
              height={320}
              decoding="async"
              className="w-48 sm:w-64 md:w-80 h-auto"
            />
          </div>
        </section>

        {/* Global World Clock */}
        <section className="px-5 pb-12 sm:px-10 md:px-20">
          <h2 className="font-lato font-semibold text-2xl sm:text-3xl text-gray-900 mb-6">
            Who&apos;s When? <span className="text-sm font-normal text-gray-600">(Global Collaboration Hours)</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {TIME_ZONES.map(({ label }) => (
              <div
                key={label}
                className="rounded-2xl border border-gray-200 bg-[#fbfbfb] p-4 hover:border-violet-600 transition-colors"
              >
                <p className="font-poppins font-semibold text-xs text-purple-900 tracking-wider">
                  {label}
                </p>
                <p className="text-gray-900 font-mono text-base sm:text-lg mt-1 font-medium">
                  {times[label] || "--:--:--"}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Form Section */}
        <section className="relative min-h-screen bg-[#140028]">
          <LazyVideo
            className="absolute inset-0 w-full h-full object-cover"
            src="/Video/im_interestedin.mp4"
          />
          <div className="relative z-10 bg-black/50 text-white flex flex-col items-center justify-center px-5 py-12 sm:px-10 md:px-20 md:py-20">
            <h2 className="font-lato text-3xl md:text-5xl font-semibold text-center">
              I&apos;m Interested in:
            </h2>

            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-8 w-full max-w-4xl">
              {INTEREST_OPTIONS.map((item) => {
                const active = interestedIn === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setInterestedIn(item)}
                    className={`border backdrop-blur-lg text-sm sm:text-lg rounded-full px-5 py-2.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 ${
                      active
                        ? "bg-violet-700 border-violet-400 text-white shadow-lg scale-105"
                        : "bg-black/65 border-white/30 text-white hover:border-white"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <form
              onSubmit={handleSubmit}
              className="border backdrop-blur-xl bg-black/75 border-white/30 px-5 sm:px-12 md:px-16 py-10 mt-12 rounded-3xl max-w-5xl w-full"
            >
              <h3 className="font-lato text-2xl md:text-4xl font-semibold">
                My contact info:
              </h3>

              <div className="flex flex-col gap-7 mt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="sr-only">
                      First Name
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      placeholder="First Name *"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                      className="outline-none border-b border-gray-500 focus:border-violet-400 placeholder-white/75 text-base md:text-lg bg-transparent w-full py-2"
                    />
                    {errors.first_name && (
                      <p className="text-red-400 text-xs mt-1">{errors.first_name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lastName" className="sr-only">
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      placeholder="Last Name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="outline-none border-b border-gray-500 focus:border-violet-400 placeholder-white/75 text-base md:text-lg bg-transparent w-full py-2"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="sr-only">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="Email Address *"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="outline-none border-b border-gray-500 focus:border-violet-400 placeholder-white/75 text-base md:text-lg bg-transparent w-full py-2"
                    />
                    {errors.email && (
                      <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="sr-only">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="Phone Number"
                      value={phoneNo}
                      onChange={(e) => setPhoneNo(e.target.value)}
                      className="outline-none border-b border-gray-500 focus:border-violet-400 placeholder-white/75 text-base md:text-lg bg-transparent w-full py-2"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="companyName" className="sr-only">
                      Company Name
                    </label>
                    <input
                      id="companyName"
                      type="text"
                      placeholder="Company Name"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="outline-none border-b border-gray-500 focus:border-violet-400 placeholder-white/75 text-base md:text-lg bg-transparent w-full py-2"
                    />
                  </div>

                  <div>
                    <label htmlFor="websiteUrl" className="sr-only">
                      Website URL
                    </label>
                    <input
                      id="websiteUrl"
                      type="url"
                      placeholder="Website URL (https://...)"
                      value={websiteUrl}
                      onChange={(e) => setWebsiteUrl(e.target.value)}
                      className="outline-none border-b border-gray-500 focus:border-violet-400 placeholder-white/75 text-base md:text-lg bg-transparent w-full py-2"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="sr-only">
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Tell us about your project, timeline, and goals..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="outline-none border-b border-gray-500 focus:border-violet-400 placeholder-white/75 text-base md:text-lg bg-transparent w-full py-2 resize-y"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="bg-white text-purple-950 font-semibold px-8 py-3.5 rounded-full hover:bg-violet-100 hover:scale-105 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white shadow-lg"
                  >
                    {status}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </section>

        {/* Our Office */}
        <section className="px-5 py-12 sm:px-10 md:px-20 md:py-16">
          <h2 className="font-bold text-4xl md:text-6xl font-lato text-purple-900">
            Our <span className="font-normal text-black">Office</span>
          </h2>

          <div className="relative h-64 sm:h-80 md:h-96 w-full mt-8 rounded-[30px] sm:rounded-[48px] overflow-hidden bg-[#140028] shadow-xl">
            <LazyVideo
              className="absolute inset-0 w-full h-full object-cover"
              src="/Video/earth.mp4"
            />
            <div className="relative z-10 w-full h-full flex items-end justify-end p-6 sm:p-8 bg-gradient-to-t from-black/50 to-transparent">
              <a
                href="https://maps.app.goo.gl/gCx45i9DYfguftFM8"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white bg-black/50 backdrop-blur-md border border-white/60 px-6 py-3 rounded-full text-sm md:text-lg font-medium hover:bg-white hover:text-black transition-all duration-300"
              >
                Visit our Chennai Office
              </a>
            </div>
          </div>
        </section>

        {/* Address & Social */}
        <section className="flex flex-col flex-wrap gap-10 md:flex-row justify-between font-lato px-5 pb-16 sm:px-10 md:px-20">
          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-2xl sm:text-3xl tracking-widest text-gray-900">
              ADDRESS
            </h3>
            <address className="not-italic flex flex-col gap-1.5 font-medium text-base sm:text-lg text-gray-700">
              <p>Aryu Enterprises Pvt Limited</p>
              <p>No 33/14, Ground floor, Jayammal St,</p>
              <p>Ayyavoo Colony, Aminjikarai, Chennai</p>
              <p>Tamil Nadu 600029, India</p>
            </address>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-2xl sm:text-3xl tracking-widest text-gray-900">
              SOCIAL
            </h3>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/aryu.agency/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aryu Agency on Facebook"
              >
                <OptimizedImage
                  src={facebookLogo.src}
                  alt="Facebook"
                  loading="lazy"
                  width={40}
                  height={40}
                  className="w-10 h-10 hover:scale-110 transition-transform"
                />
              </a>
              <a
                href="https://www.linkedin.com/company/aryu-agency/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aryu Agency on LinkedIn"
              >
                <OptimizedImage
                  src={linkedinLogo.src}
                  alt="LinkedIn"
                  loading="lazy"
                  width={40}
                  height={40}
                  className="w-10 h-10 hover:scale-110 transition-transform"
                />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-2xl sm:text-3xl tracking-widest text-gray-900">
              DIRECT CONTACT
            </h3>
            <p className="text-lg font-medium text-gray-700">
              Phone:{" "}
              <a href="tel:+919994715106" className="text-purple-900 hover:underline">
                +91 99947 15106
              </a>
            </p>
            <p className="text-lg font-medium text-gray-700">
              Web:{" "}
              <a
                href="https://www.aryu.agency/"
                className="text-purple-900 hover:underline"
              >
                https://www.aryu.agency/
              </a>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
