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
    <footer className="border-t border-[var(--border)] bg-[var(--bg-secondary)]/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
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
        <div className="flex items-center gap-2">
          <a
            href={`mailto:${siteConfig.email}`}
            aria-label="Email Muskan Kapri"
            className="flex h-9 w-9 items-center justify-center border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <Mail className="h-4 w-4" />
          </a>

          {siteConfig.githubUrl ? (
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-9 w-9 items-center justify-center border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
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
              className="flex h-9 w-9 items-center justify-center border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          ) : null}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="ml-1 inline-flex h-9 items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-card)] px-3 font-mono-code text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
