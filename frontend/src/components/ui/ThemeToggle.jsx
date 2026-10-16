import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "../../hooks/useTheme";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className="relative inline-flex h-9 w-16 items-center rounded-full border border-accent/40 bg-foreground/10 px-1 text-accent/90 shadow-soft hover:border-accent hover:bg-foreground/20 transition-colors"
    >
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={isDark ? "moon" : "sun"}
          initial={{ opacity: 0, x: isDark ? 8 : -8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: isDark ? -8 : 8 }}
          transition={{ duration: 0.18 }}
          className={`absolute inset-y-1 flex w-7 items-center justify-center rounded-full bg-accent text-slate-900 shadow ${
            isDark ? "right-1" : "left-1"
          }`}
        >
          {isDark ? (
            <FiMoon className="h-4 w-4" />
          ) : (
            <FiSun className="h-4 w-4" />
          )}
        </motion.div>
      </AnimatePresence>
    </button>
  );
};

export default ThemeToggle;

