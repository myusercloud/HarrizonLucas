import React, { lazy, Suspense } from "react";
import Squares from "../components/visual/Squares";
import LeftPanel from "../layouts/LeftPanel";
import Navbar from "../components/Navbar";

// Lazy-loaded sections
const About = lazy(() => import("../sections/About"));
const ProjectsPreview = lazy(() => import("../sections/ProjectsPreview"));
const TechStack = lazy(() => import("../sections/TechStack"));
const Skills = lazy(() => import("../sections/Skills"));
const ExperienceTimeline = lazy(() => import("../sections/ExperienceTimeline"));
const Contact = lazy(() => import("../sections/Contact"));
const CTASection = lazy(() => import("../sections/CTASection"));
const Footer = lazy(() => import("../sections/Footer"));

const Home = () => {
  return (
    <div className="relative w-full min-h-screen">
      {/* Global squares background */}
      <div className="fixed inset-0 -z-10 h-full">
        <Squares />
      </div>

      {/* Top navigation */}
      <Navbar />

      {/* Mobile Left Panel */}
      <div className="block md:hidden pt-20 pb-12">
        <LeftPanel />
      </div>

      {/* Desktop Left Panel */}
      <div className="hidden md:block fixed left-0 top-0 h-screen w-[40%] overflow-y-auto pt-16">
        <LeftPanel />
      </div>

      {/* Main Content */}
      <main className="w-full md:ml-[40%] px-4 sm:px-6 lg:px-12 max-w-4xl mx-auto pb-20">
        <Suspense fallback={<div className="py-20 text-center text-lightText/50">Loading…</div>}>
          <About />
          <TechStack />
          <Skills />
          <ExperienceTimeline />
          <ProjectsPreview />
          <Contact />
          <CTASection />
          <Footer />
        </Suspense>
      </main>
    </div>
  );
};

export default Home;
