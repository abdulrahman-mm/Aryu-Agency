import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

const Home = lazy(() => import("./pages/Home"));
const Services = lazy(() => import("./pages/Services"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const BrandPromotionDesign = lazy(() => import("./pages/BrandPromotionDesign"));
const DigitalMarketing = lazy(() => import("./pages/DigitalMarketing"));
const UiAndUxDesign = lazy(() => import("./pages/UiAndUxDesign"));
const DigitalDesign = lazy(() => import("./pages/DigitalDesign"));
const CreativeDesign = lazy(() => import("./pages/CreativeDesign"));
const VideoProduction = lazy(() => import("./pages/VideoProduction"));
const BrandIdentityDesign = lazy(() => import("./pages/BrandIdentityDesign"));
const Contactus = lazy(() => import("./pages/Contactus"));

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#2a014f]">
    <div
      className="w-12 h-12 border-4 border-violet-300/40 border-t-white rounded-full animate-spin"
      role="status"
      aria-label="Loading page"
    />
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="creativedesign" element={<CreativeDesign />} />
          <Route
            path="creativedesign/uianduxdesign"
            element={<UiAndUxDesign />}
          />
          <Route
            path="creativedesign/digitaldesign"
            element={<DigitalDesign />}
          />
          <Route
            path="creativedesign/brandidentitydesign"
            element={<BrandIdentityDesign />}
          />
          <Route
            path="creativedesign/brandpromotiondesign"
            element={<BrandPromotionDesign />}
          />
          <Route path="digitalmarketing" element={<DigitalMarketing />} />
          <Route path="videoproduction" element={<VideoProduction />} />
          <Route path="/contactus" element={<Contactus />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
