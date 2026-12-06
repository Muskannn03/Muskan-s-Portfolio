"use client";

import React from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/data/portfolio";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mx-auto max-w-6xl px-5 pb-10 pt-4 sm:px-6 lg:px-8">
      <div className="neu-surface flex flex-col items-center justify-between gap-6 px-6 py-8 text-center md:flex-row md:text-left">
        {/* Left: MK. Monogram */}
        <div className="flex items-baseline gap-3">
          <a
            href="#home"
            className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)]"
          >
            MK<span className="text-[var(--accent-primary)]">.</span>
          </a>
          <span className="font-mono-code text-xs text-[var(--text-muted)]">
            &copy; {currentYear}
          </span>
        </div>

        {/* Center: Credit line */}
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          Designed and developed with curiosity and code by Muskan Kapri.
        </p>

        {/* Right: Socials & Back to top */}
        <div className="flex items-center gap-2.5">
          <a
            href={`mailto:${siteConfig.email}`}
            aria-label="Email Muskan Kapri"
            className="neu-btn flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
          >
            <Mail className="h-4 w-4" />
          </a>

          {siteConfig.githubUrl ? (
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="neu-btn flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
            >
              <Github className="h-4 w-4" />
            </a>
          ) : null}

          {siteConfig.linkedinUrl ? (
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="neu-btn flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--accent-secondary)]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          ) : null}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="neu-btn ml-1 inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 font-mono-code text-[11px] font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
