"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { navLinks, siteConfig } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";
import { editorialEase } from "@/components/ui/MotionPrimitives";

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme, mounted } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: editorialEase }}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[var(--bg-primary)]/92 shadow-[0_4px_20px_rgba(0,0,0,0.06)] backdrop-blur-md"
          : "bg-[var(--bg-primary)]/85 backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8"
      >
        {/* Left: Raised Neumorphic MK. Badge */}
        <a
          href="#home"
          aria-label="Muskan Kapri — Back to top"
          className="neu-btn inline-flex items-center gap-2 rounded-xl px-3.5 py-2"
        >
          <span className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)]">
            MK<span className="text-[var(--accent-primary)]">.</span>
          </span>
        </a>

        {/* Center: Recessed Pill Navigation Track */}
        <ul className="neu-inset-sm hidden items-center gap-1 rounded-2xl p-1.5 md:flex">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`relative block rounded-xl px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-[var(--accent-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="neu-nav-active"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="neu-surface-sm absolute inset-0 -z-10 rounded-xl"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Neumorphic Theme Toggle & Resume Button */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "dark"
                ? "Switch to light neumorphic mode"
                : "Switch to dark neumorphic mode"
            }
            className="neu-btn flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <a
            href={siteConfig.resumePath}
            download="Muskan_Kapri_Resume.pdf"
            className="neu-btn-accent hidden items-center gap-1.5 px-4 py-2 text-xs font-semibold sm:inline-flex"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="neu-btn flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden bg-[var(--bg-primary)] px-5 pb-5 md:hidden"
          >
            <div className="neu-surface mx-auto max-w-6xl space-y-1.5 p-3">
              {navLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "neu-inset-sm text-[var(--accent-primary)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
              <div className="pt-2">
                <a
                  href={siteConfig.resumePath}
                  download="Muskan_Kapri_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="neu-btn-accent flex w-full items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold"
                >
                  <span>Download Resume</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
