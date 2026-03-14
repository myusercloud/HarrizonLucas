import React, { useEffect, lazy, Suspense } from "react";
import Squares from "../components/visual/Squares";
import LeftPanel from "../layouts/LeftPanel";
import Navbar from "../components/Navbar";
import { pageview } from "../utils/analytics"; // SPA pageview tracker
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { APP_CONFIG } from "../lib/config";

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
  const location = useLocation();

  // GA pageview tracking
  useEffect(() => {
    pageview(location.pathname + location.search);
  }, [location]);

  return (
    <div className="relative w-full min-h-screen">
      <Helmet>
        <title>Harrizon Lucas | Full-Stack Developer Portfolio</title>
        <meta
          name="description"
          content="Portfolio of Harrizon Lucas, a Full-Stack Developer specializing in React, Node, Django, Tailwind, and modern UI engineering."
        />
        <link rel="canonical" href={`${APP_CONFIG.siteUrl}${location.pathname}`} />

        {/* OpenGraph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Harrizon Lucas | Full-Stack Developer" />
        <meta
          property="og:description"
          content="Selected projects, skills, and experience from Harrizon Lucas, a full-stack engineer focused on fast, reliable products."
        />
        <meta property="og:url" content={`${APP_CONFIG.siteUrl}${location.pathname}`} />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Harrizon Lucas | Full-Stack Developer" />
        <meta
          name="twitter:description"
          content="Selected projects, skills, and experience from Harrizon Lucas."
        />
      </Helmet>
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
