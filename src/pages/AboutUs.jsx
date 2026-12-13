import { lazy, Suspense } from "react";

const Header = lazy(() => import("../components/Header"));
const AboutUs_Hero = lazy(
  () => import("../components/aboutus components/AboutUs_Hero")
);
const AboutUs_Main = lazy(
  () => import("../components/aboutus components/AboutUs_Main")
);
const Footer = lazy(() => import("../components/Footer"));

const AboutUs = () => {
  return (
    <div className="overflow-hidden min-h-screen flex flex-col">
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-white">
            <div
              className="w-12 h-12 border-4 border-violet-200 border-t-violet-800 rounded-full animate-spin"
              role="status"
              aria-label="Loading About Us"
            />
          </div>
        }
      >
        <Header />
        <main className="flex-1">
          <AboutUs_Hero />
          <AboutUs_Main />
        </main>
        <Footer />
      </Suspense>
    </div>
  );
};

export default AboutUs;
