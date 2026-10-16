import { useEffect, useState } from "react";
import { Link as ScrollLink } from "react-scroll";
import { FiMenu, FiX } from "react-icons/fi";
import ThemeToggle from "./ui/ThemeToggle";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav
      role="navigation"
      className={`fixed top-0 w-full z-40 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-lg bg-background/60 border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-accent/40 bg-accent/10 text-accent text-sm font-bold">
            HL
          </div>
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="text-xs uppercase tracking-[0.18em] text-lightText/60">
              Portfolio
            </span>
            <span className="text-sm font-medium text-lightText/90">
              Harrizon Lucas
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-xs font-medium text-lightText/80">
          {navItems.map((item) => (
            <ScrollLink
              key={item.id}
              to={item.id}
              smooth={true}
              spy={true}
              offset={-80}
              duration={600}
              activeClass="text-accent border-b border-accent"
              className="cursor-pointer pb-0.5 hover:text-accent transition-colors"
            >
              {item.label}
            </ScrollLink>
          ))}
        </div>

        {/* Right side: theme toggle + mobile menu */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <div className="md:hidden">
            {menuOpen ? (
              <FiX
                onClick={() => setMenuOpen(false)}
                className="text-lightText text-2xl cursor-pointer"
              />
            ) : (
              <FiMenu
                onClick={() => setMenuOpen(true)}
                className="text-lightText text-2xl cursor-pointer"
              />
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-lg text-lightText flex flex-col items-center py-6 space-y-6 transition-all">
          {navItems.map((item) => (
            <ScrollLink
              key={item.id}
              to={item.id}
              smooth={true}
              duration={600}
              offset={-70}
              onClick={() => setMenuOpen(false)}
              className="cursor-pointer hover:text-accent text-lg"
            >
              {item.label}
            </ScrollLink>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
