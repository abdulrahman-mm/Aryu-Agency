import { Suspense, useEffect, useRef, lazy } from "react";
import { useLocation } from "react-router-dom";

const Home_Header = lazy(() => import("../components/Home_Header"));
const Home_Hero = lazy(() => import("../components/home components/Home_Hero"));
const Home_The_Art_Of_Bold_Disruption = lazy(
  () => import("../components/home components/Home_The_Art_Of_Bold_Disruption")
);
const Home_How_Can_I_Assist_You = lazy(
  () => import("../components/home components/Home_How_Can_I_Assist_You")
);
const Home_Our_Services = lazy(
  () => import("../components/home components/Home_Our_Services")
);
const Home_Insights_Updates = lazy(
  () => import("../components/home components/Home_Insights_Updates")
);
const Home_BeginYourCreativeJourney = lazy(
  () => import("../components/home components/Home_BeginYourCreativeJourney")
);
const Footer = lazy(() => import("../components/Footer"));

function Home() {
  const ourServicesRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo) {
      const scrollToElement = () => {
        const element = document.getElementById(location.state.scrollTo);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        } else {
          setTimeout(scrollToElement, 100);
        }
      };
      scrollToElement();
    }
  }, [location.state]);

  const handleOurServicesScroll = () => {
    ourServicesRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      <Suspense
        fallback={
          <div className="fixed inset-0 flex w-screen items-center justify-center bg-gradient-to-br from-[#2a014f] via-purple-900 to-violet-700">
            <div
              className="w-14 h-14 border-4 border-white/30 border-t-white rounded-full animate-spin"
              role="status"
              aria-label="Loading Aryu Agency"
            />
          </div>
        }
      >
        <section className="relative overflow-hidden h-screen bg-gradient-to-br from-[#120024] via-[#2a014f] to-[#1a0033]">
          <div className="relative h-full">
            <Home_Header handleOurServicesScroll={handleOurServicesScroll} />
            <Home_Hero />
          </div>
        </section>

        <main>
          <Home_The_Art_Of_Bold_Disruption />
          <Home_BeginYourCreativeJourney />
          <Home_How_Can_I_Assist_You />
          <Home_Our_Services ourServicesRef={ourServicesRef} />
          <Home_Insights_Updates />
        </main>
        <Footer />
      </Suspense>
    </div>
  );
}

export default Home;
