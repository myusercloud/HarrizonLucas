import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiMail } from "react-icons/fi";
import heroImage2 from "../assets/myimage.jpg";
import Button from "../components/ui/Button";

const Hero = () => {
  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Tech Stack", href: "#TechStack" },
    { name: "Contact", href: "#contact" },
  ];

  const [active, setActive] = useState("");

  // Scroll-based active tracking
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 3;
      const currentSection = [...navLinks]
        .reverse()
        .find(({ href }) => {
          const el = document.querySelector(href);
          return el && scrollPos >= el.offsetTop;
        });
      setActive(currentSection ? currentSection.href : "");
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navLinks]);

  return (
    <section
      id="hero"
      className="w-full px-6 py-12 flex flex-col justify-center items-center text-center md:py-16"
    >
      {/* Profile Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="mb-6"
      >
        <div className="rounded-full overflow-hidden w-48 h-48 md:w-52 md:h-52 shadow-lg shadow-accent/20">
          <img
            src={heroImage2}
            alt="Harrizon Lucas"
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>

      {/* Text */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              staggerChildren: 0.08,
              delayChildren: 0.1,
            },
          },
        }}
        className="space-y-4 max-w-md md:max-w-lg"
      >
        <motion.p
          variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
          className="text-accent font-mono tracking-[0.25em] uppercase text-xs md:text-sm"
        >
          Harrizon Lucas
        </motion.p>

        <motion.h1
          variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight"
        >
          Full-Stack Engineer
          <span className="block text-accent mt-1">shipping real products</span>
        </motion.h1>

        <motion.p
          variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
          className="text-lightText/70 leading-relaxed text-sm md:text-base"
        >
          I design, build, and ship end-to-end web experiences — from database and APIs
          to polished, responsive interfaces. I care about performance, DX, and systems
          that can grow with the team.
        </motion.p>

        {/* Primary CTAs */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2"
        >
          <Button
            href="#projects"
            icon={FiArrowUpRight}
            className="w-full sm:w-auto"
          >
            View Featured Work
          </Button>
          <Button
            href="#contact"
            icon={FiMail}
            variant="outline"
            className="w-full sm:w-auto"
          >
            Let’s Talk
          </Button>
        </motion.div>

        {/* Quick social CTA row */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="flex flex-wrap justify-center gap-4 text-xs md:text-sm text-lightText/60"
        >
          <a
            href="https://github.com/myusercloud"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            GitHub
          </a>
          <span className="hidden sm:inline text-lightText/30">•</span>
          <a
            href="https://linkedin.com/in/harrizon-lucas"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            LinkedIn
          </a>
          <span className="hidden sm:inline text-lightText/30">•</span>
          <span className="text-lightText/40">
            Currently open to internships & junior roles
          </span>
        </motion.div>
      </motion.div>

      {/* Vertical Nav */}
      <motion.nav
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="flex flex-col items-center gap-3 mt-10 text-xs md:text-sm"
      >
        {navLinks.map(({ name, href }) => (
          <a
            key={href}
            href={href}
            className={`font-mono tracking-wider transition-all ${
              active === href
                ? "text-accent font-semibold scale-105"
                : "text-lightText/60 hover:text-accent"
            }`}
          >
            {name}
          </a>
        ))}
      </motion.nav>
    </section>
  );
};

export default Hero;

