"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  UserRound,
} from "lucide-react";
import { heroData, siteConfig } from "@/data/portfolio";
import {
  editorialEase,
  MagneticWrapper,
} from "@/components/ui/MotionPrimitives";

const headingWords = [
  { text: "Building", italic: false },
  { text: "Digital", italic: false },
  { text: "Experiences", italic: true },
  { text: "Through", italic: false },
  { text: "Code.", italic: false },
];

const indexStrip = [
  { label: "CURRENT ROLE", value: "B.E. IT · TCET (2028)" },
  { label: "EXPERIENCE", value: "Sugamaya Frontend Intern" },
  { label: "ACADEMIC", value: "8.73 / 10 CGPA" },
  { label: "SHIPPED & ACTIVE", value: "5 Full-Stack & AI Projects" },
];

export function HeroSection() {
  const [parallaxEnabled, setParallaxEnabled] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const parallaxX = useSpring(mouseX, { stiffness: 110, damping: 24 });
  const parallaxY = useSpring(mouseY, { stiffness: 110, damping: 24 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (fine && !reduced) setParallaxEnabled(true);
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!parallaxEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * 10);
    mouseY.set(ny * 10);
  };

  const handleHeroMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="relative mx-auto max-w-6xl px-5 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: editorialEase }}
            className="mb-5 inline-flex items-center gap-2.5 border border-[var(--border)] bg-[var(--bg-card)] px-3 py-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
            <span className="font-mono-code text-[11px] font-medium tracking-[0.16em] text-[var(--text-primary)] uppercase">
              {heroData.eyebrow}
            </span>
          </motion.div>

          {/* Expressive Serif Display Heading */}
          <h1 className="hero-display-title font-display font-semibold text-[var(--text-primary)]">
            {headingWords.map((word, idx) => (
              <span
                key={word.text}
                className="mr-[0.24em] inline-block overflow-hidden pb-[0.06em] align-bottom"
              >
                <motion.span
                  initial={{ y: "108%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.14 + idx * 0.07,
                    ease: editorialEase,
                  }}
                  className={`inline-block ${
                    word.italic
                      ? "italic font-normal text-[var(--accent-primary)]"
                      : ""
                  }`}
                >
                  {word.text}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Supporting Narrative */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.48, ease: editorialEase }}
            className="mt-6 max-w-xl text-base leading-[1.75] text-[var(--text-secondary)] sm:text-[1.08rem]"
          >
            {heroData.supportingText}
          </motion.p>

          {/* Editorial Role Bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.56, ease: editorialEase }}
            className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[var(--border)] py-3 font-mono-code text-xs text-[var(--text-secondary)]"
          >
            {heroData.labels.map((label, idx) => (
              <React.Fragment key={label}>
                <span className="font-medium text-[var(--text-primary)]">{label}</span>
                {idx < heroData.labels.length - 1 ? (
                  <span aria-hidden="true" className="text-[var(--accent-primary)]">
                    /
                  </span>
                ) : null}
              </React.Fragment>
            ))}
          </motion.div>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65, ease: editorialEase }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticWrapper strength={0.18}>
              <a
                href="#projects"
                className="editorial-offset-btn group inline-flex items-center gap-2 border border-[var(--text-primary)] bg-[var(--text-primary)] px-5 py-3 text-sm font-semibold text-[var(--bg-primary)]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </MagneticWrapper>

            <MagneticWrapper strength={0.16}>
              <a
                href={siteConfig.resumePath}
                download="Muskan_Kapri_Resume.pdf"
                className="editorial-offset-btn inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)]"
              >
                <Download className="h-4 w-4 text-[var(--accent-primary)]" />
                <span>Download Resume</span>
              </a>
            </MagneticWrapper>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 border-b border-[var(--border-strong)] px-1 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <Mail className="h-4 w-4" />
              <span>Let&apos;s Connect</span>
            </a>
          </motion.div>

          {/* Direct Social Links */}
          {(siteConfig.githubUrl || siteConfig.linkedinUrl) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.78 }}
              className="mt-6 flex flex-wrap items-center gap-5 font-mono-code text-xs text-[var(--text-muted)]"
            >
              {siteConfig.githubUrl ? (
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>github.com/Muskannn03</span>
                </a>
              ) : null}
              {siteConfig.linkedinUrl ? (
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                  <span>LinkedIn Profile</span>
                </a>
              ) : null}
            </motion.div>
          )}
        </div>

        {/* Right Magazine Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25, ease: editorialEase }}
          style={parallaxEnabled ? { x: parallaxX, y: parallaxY } : undefined}
          className="relative lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md">
            {/* Offset Warm Stone Architectural Mat */}
            <div
              aria-hidden="true"
              className="absolute top-3 right-0 -bottom-3 left-3 border border-[var(--border-strong)] bg-[var(--bg-secondary)]"
            />

            {/* Main Framed Sheet */}
            <div className="relative border border-[var(--border-strong)] bg-[var(--bg-card)] p-4 sm:p-5">
              {/* Top Spec Header */}
              <div className="mb-3.5 flex items-center justify-between border-b border-[var(--border)] pb-3 font-mono-code text-[10px] tracking-widest uppercase text-[var(--text-muted)]">
                <span>PORTFOLIO · VOL. 2026</span>
                <span className="text-[var(--accent-secondary)]">FULL-STACK / AI</span>
              </div>

              {/* Portrait Container */}
              <div className="relative aspect-[4/4.6] w-full overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)]">
                {siteConfig.profileImagePath ? (
                  <Image
                    src={siteConfig.profileImagePath}
                    alt={`Portrait of ${siteConfig.name}`}
                    fill
                    priority
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 420px"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <UserRound className="mb-3 h-10 w-10 text-[var(--accent-primary)]" />
                    <p className="font-display text-lg font-semibold text-[var(--text-primary)]">
                      {siteConfig.name}
                    </p>
                  </div>
                )}
              </div>

              {/* Bottom Caption & Core Stack */}
              <div className="mt-4 flex items-end justify-between gap-3">
                <div>
                  <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {siteConfig.name}
                  </p>
                  <p className="font-mono-code text-[11px] text-[var(--text-secondary)]">
                    B.E. Information Technology · Mumbai
                  </p>
                </div>
                <a
                  href="#about"
                  aria-label="Jump to About section"
                  className="flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--border)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Ruled Editorial Index Strip */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.72, ease: editorialEase }}
        className="mt-14 grid grid-cols-2 border-y border-[var(--border)] md:grid-cols-4"
      >
        {indexStrip.map((item, idx) => (
          <div
            key={item.label}
            className={`px-4 py-4 ${
              idx % 2 === 0 ? "border-r border-[var(--border)]" : "md:border-r md:border-[var(--border)]"
            } ${idx < 2 ? "border-b border-[var(--border)] md:border-b-0" : ""} ${
              idx === 3 ? "md:border-r-0" : ""
            }`}
          >
            <p className="font-mono-code text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)]">
              {item.label}
            </p>
            <p className="mt-1 font-display text-sm font-semibold text-[var(--text-primary)] sm:text-base">
              {item.value}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
