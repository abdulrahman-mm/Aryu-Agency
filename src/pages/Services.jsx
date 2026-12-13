import { lazy, Suspense, useState } from "react";

const Header = lazy(() => import("../components/Header"));
const Services_Hero = lazy(
  () => import("../components/services components/Services_Hero")
);
const Services_Main = lazy(
  () => import("../components/services components/Services_Main")
);
const Footer = lazy(() => import("../components/Footer"));

const Services = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <div className="overflow-hidden min-h-screen flex flex-col">
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-white">
            <div
              className="w-12 h-12 border-4 border-violet-200 border-t-violet-800 rounded-full animate-spin"
              role="status"
              aria-label="Loading Services"
            />
          </div>
        }
      >
        <Header />
        <main className="flex-1">
          <Services_Hero
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />
          <Services_Main activeCategory={activeCategory} />
        </main>
        <Footer />
      </Suspense>
    </div>
  );
};

export default Services;
