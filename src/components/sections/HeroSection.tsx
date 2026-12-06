"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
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
  { text: "Building", accent: false },
  { text: "Digital", accent: false },
  { text: "Experiences", accent: true },
  { text: "Through", accent: false },
  { text: "Code.", accent: false },
];

const indexStrip = [
  { label: "CURRENT ROLE", value: "B.E. IT · TCET (2028)" },
  { label: "EXPERIENCE", value: "Sugamaya Frontend Intern" },
  { label: "ACADEMIC", value: "8.73 / 10 CGPA" },
  { label: "PROJECTS", value: "5 Full-Stack & AI Builds" },
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [parallaxEnabled, setParallaxEnabled] = useState(false);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const frameOffsetY = useTransform(scrollYProgress, [0, 1], [0, -18]);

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
      ref={heroRef}
      id="home"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="relative mx-auto max-w-6xl px-5 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: editorialEase }}
            className="neu-inset-sm mb-6 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
            <span className="font-mono-code text-[11px] font-medium tracking-[0.16em] text-[var(--text-primary)] uppercase">
              {heroData.eyebrow}
            </span>
          </motion.div>

          {/* Display Heading */}
          <h1 className="hero-display-title font-display font-bold text-[var(--text-primary)]">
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
                    word.accent ? "text-[var(--accent-primary)]" : ""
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

          {/* Tactile Role Pills */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.56, ease: editorialEase }}
            className="mt-6 flex flex-wrap items-center gap-2.5"
          >
            {heroData.labels.map((label) => (
              <span
                key={label}
                className="neu-surface-sm rounded-full px-3.5 py-1.5 font-mono-code text-xs font-medium text-[var(--text-primary)]"
              >
                {label}
              </span>
            ))}
          </motion.div>

          {/* Tactile Neumorphic CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65, ease: editorialEase }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticWrapper strength={0.18}>
              <a
                href="#projects"
                className="neu-btn-accent group inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </MagneticWrapper>

            <MagneticWrapper strength={0.16}>
              <a
                href={siteConfig.resumePath}
                download="Muskan_Kapri_Resume.pdf"
                className="neu-btn inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[var(--text-primary)]"
              >
                <Download className="h-4 w-4 text-[var(--accent-primary)]" />
                <span>Download Resume</span>
              </a>
            </MagneticWrapper>

            <a
              href="#contact"
              className="neu-btn inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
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
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-primary)]"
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
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-secondary)]"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                  <span>LinkedIn Profile</span>
                </a>
              ) : null}
            </motion.div>
          )}
        </div>

        {/* Right Extruded Neumorphic Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25, ease: editorialEase }}
          style={parallaxEnabled ? { x: parallaxX, y: parallaxY } : undefined}
          className="relative lg:col-span-5"
        >
          <motion.div
            style={prefersReduced ? undefined : { y: frameOffsetY }}
            className="neu-surface mx-auto max-w-md p-5 sm:p-6"
          >
            {/* Top Spec Header */}
            <div className="mb-4 flex items-center justify-between font-mono-code text-[10px] tracking-widest uppercase text-[var(--text-muted)]">
              <span>PORTFOLIO · 2026</span>
              <span className="rounded-full px-2.5 py-0.5 text-[var(--accent-secondary)] neu-inset-sm">
                FULL-STACK / AI
              </span>
            </div>

            {/* Recessed Portrait Well */}
            <div className="neu-inset relative aspect-[4/4.5] w-full overflow-hidden rounded-2xl p-2">
              <div className="relative h-full w-full overflow-hidden rounded-xl">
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
            </div>

            {/* Bottom Caption */}
            <div className="mt-4 flex items-center justify-between gap-3">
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
                className="neu-btn flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
              >
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Raised Neumorphic Stat Tiles */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.72, ease: editorialEase }}
        className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4"
      >
        {indexStrip.map((item) => (
          <div key={item.label} className="neu-surface-sm p-4">
            <p className="font-mono-code text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)]">
              {item.label}
            </p>
            <p className="mt-1.5 font-display text-sm font-semibold text-[var(--text-primary)] sm:text-base">
              {item.value}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
