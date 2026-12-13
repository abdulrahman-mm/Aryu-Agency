import React, { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger"; // Import ScrollTrigger plugin
import axios from "axios";
// import im_interestedin from "../../assets/Video/im_interestedin.mp4";
gsap.registerPlugin(ScrollTrigger); // Register ScrollTrigger plugin
import { toast } from "react-toastify";

const ContactUs_Form = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [interestedIn, setInterestedIn] = useState("");
  const [message, setMessage] = useState("");
  const [uploadedFile, setUploadedFile] = useState("");
  const [fileUrl, setFileUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState("Send Message");

  useEffect(() => {
    // ScrollTrigger Animations

    gsap.fromTo(
      ".heading",
      { opacity: 0, y: -50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".heading",
          start: "top 80%",
          end: "bottom 20%",
          scrub: 2,
        },
      }
    );

    gsap.fromTo(
      ".contact-button",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-button",
          start: "top 80%",
          end: "bottom 20%",
          scrub: 2,
        },
      }
    );

    gsap.fromTo(
      ".form-input",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".form-input",
          start: "top 80%",
          end: "bottom 20%",
          scrub: 2,
        },
      }
    );
  }, []);

  const onClickSendMessage = async () => {
    setLoading("Sending");
    try {
      let payload = {
        first_name: firstName,
        last_name: lastName,
        email: email,
        phone: phoneNo,
        company_name: companyName,
        website_url: websiteUrl,
        interested_in: interestedIn,
        message: message,
      };
      let response = await axios.post(
        "https://backoffice.aryuacademy.com/api/v1/agency-contact",
        payload
      );
      setLoading("Message Send ");

      console.log(response.data);
      setError("");

      setTimeout(() => {
        setLastName("");
        setEmail("");
        setPhoneNo("");
        setCompanyName("");
        setWebsiteUrl("");
        setInterestedIn("");
        setMessage("");
        setUploadedFile("");
        setFileUrl("");
        setError("");

        setLoading("Send Message");
      }, 2000);
    } catch (error) {
      console.log(error);
      setError(error.response.data.errors);
      setLoading("Please Retry");
    }
  };

  const onChangeUploadedFile = (e) => {
    const file = e.target.files[0];

    if (file) {
      setUploadedFile(file);
      setFileUrl(URL.createObjectURL(file));
    }
  };

  return (
    <section className="relative min-h-screen">
      <video
        className="absolute inset-0 w-full h-full object-cover "
        src={"Video/im_interestedin.mp4"}
        muted
        autoPlay
        loopPlay
        loop
        playsInline
        preload="metadata"
        type="video/mp4"
      ></video>

      <div className="relative text-white flex flex-col items-center justify-center px-5 py-5 sm:px-10 sm:py-10 md:px-20 md:py-20">
        <p className="font-lato text-3xl md:text-5xl font-semibold text-center heading">
          I'm Interested in:
        </p>

        <div className="flex flex-wrap gap-5 mt-8 w-full max-w-4xl">
          {[
            "A new website",
            "Branding",
            "E-Commerce",
            "Development",
            "UI/UX Design",
            "SEO",
            "App from Scratch",
            "On-going Support",
          ].map((item, index) => (
            <button
              key={index}
              className="border w-fit backdrop-blur-lg bg-black/70 text-lg md:text-xl rounded-full px-5 py-3 text-center contact-button"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="border backdrop-blur-xl bg-black/70 border-white px-3 md:px-16 py-10 mt-14 rounded-3xl max-w-5xl w-full">
          <p className="font-lato text-2xl md:text-4xl">My contact info:</p>

          <div className="flex flex-col gap-8 mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  placeholder="First Name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="outline-none border-b border-gray-500 placeholder-white text-base md:text-lg bg-transparent w-full form-input"
                />
                {error.first_name && (
                  <p className="text-red-500 text-xs">{error.first_name}</p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  placeholder="Last Name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="outline-none border-b border-gray-500 placeholder-white text-base md:text-lg bg-transparent w-full form-input"
                />
                {error.last_name && (
                  <p className="text-red-500 text-xs">{error.last_name}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <input
                  type="email"
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="outline-none border-b border-gray-500 placeholder-white text-base md:text-lg bg-transparent w-full form-input"
                />
                {error.email && (
                  <p className="text-red-500 text-xs">{error.email}</p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <input
                  type="number"
                  placeholder="Phone"
                  value={phoneNo}
                  onChange={(e) => setPhoneNo(e.target.value)}
                  className="outline-none border-b border-gray-500 placeholder-white text-base md:text-lg bg-transparent w-full form-input [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />

                {error.phone && (
                  <p className="text-red-500 text-xs">{error.phone}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              <input
                type="text"
                placeholder="Company (optional)"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="outline-none border-b border-gray-500 placeholder-white text-base md:text-lg bg-transparent w-full form-input"
              />

              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  placeholder="Website URL (if available)"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  className="outline-none border-b border-gray-500 placeholder-white text-base md:text-lg bg-transparent w-full form-input"
                />
                {error.website_url && (
                  <p className="text-red-500 text-xs">{error.website_url}</p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <input
                type="text"
                placeholder="Interested in"
                value={interestedIn}
                onChange={(e) => setInterestedIn(e.target.value)}
                className="outline-none border-b border-gray-500 placeholder-white text-base md:text-lg bg-transparent w-full form-input"
              />
              {error.interested_in && (
                <p className="text-red-500 text-xs">{error.interested_in}</p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Please share a brief overview of how we can help you?"
                className="outline-none border-b border-gray-500 placeholder-white text-base md:text-lg bg-transparent w-full form-input"
                rows={3}
              />
              {error.message && (
                <p className="text-red-500 text-xs">{error.message}</p>
              )}
            </div>
          </div>

          <button
            onClick={onClickSendMessage}
            className="text-black mt-10 font-semibold w-48 text-base md:text-lg bg-white px-5 py-3 rounded-xl"
          >
            {loading}
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContactUs_Form;
