"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { aboutData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { editorialEase } from "@/components/ui/MotionPrimitives";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 60%"],
  });
  const readingScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
  });

  const renderCardValue = (value: string) => value;

  return (
    <section
      ref={sectionRef}
      id="about"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Sticky Column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <SectionHeading
              identifier="01 / ABOUT"
              title={aboutData.heading}
            />

            <motion.blockquote
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: 0.1, ease: editorialEase }}
              className="neu-surface mt-8 p-6"
            >
              <p className="font-display text-lg font-medium leading-snug text-[var(--text-primary)] sm:text-xl">
                &ldquo;{aboutData.philosophy}&rdquo;
              </p>
              <footer className="mt-3 font-mono-code text-[10px] tracking-[0.16em] uppercase text-[var(--accent-primary)]">
                Working Philosophy
              </footer>
            </motion.blockquote>

            {/* Recessed reading progress bar */}
            <div className="mt-6 hidden lg:block">
              <div className="mb-2 flex items-center justify-between font-mono-code text-[10px] tracking-widest uppercase text-[var(--text-muted)]">
                <span>Profile Overview</span>
                <span>01</span>
              </div>
              <div className="neu-inset-sm h-2 w-full overflow-hidden rounded-full p-0.5">
                <motion.div
                  style={prefersReduced ? undefined : { scaleX: readingScale }}
                  className="h-full w-full origin-left rounded-full bg-[var(--accent-primary)]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Narrative & Raised Stat Tiles */}
        <div className="lg:col-span-7">
          <div className="neu-surface space-y-5 p-6 text-base leading-[1.8] text-[var(--text-secondary)] sm:p-8 sm:text-[1.04rem]">
            {aboutData.paragraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: editorialEase,
                }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {/* 2x2 Tactile Neumorphic Stat Tiles */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {aboutData.cards.map((card, index) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.45,
                  delay: 0.08 + index * 0.06,
                  ease: editorialEase,
                }}
                className="neu-surface-sm p-5"
              >
                <p className="font-mono-code text-[10px] font-medium tracking-[0.16em] uppercase text-[var(--text-muted)]">
                  0{index + 1} · {card.label}
                </p>
                <p className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  {renderCardValue(card.value)}
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {card.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
