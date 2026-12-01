"use client";

import React from "react";
import { motion } from "framer-motion";
import { aboutData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedDivider, editorialEase } from "@/components/ui/MotionPrimitives";

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <AnimatedDivider className="mb-14" />

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Sticky Editorial Column */}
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
              className="mt-8 border-l-2 border-[var(--accent-primary)] pl-5"
            >
              <p className="font-display text-xl italic leading-snug text-[var(--text-primary)] sm:text-2xl">
                &ldquo;{aboutData.philosophy}&rdquo;
              </p>
              <footer className="mt-3 font-mono-code text-[10px] tracking-[0.16em] uppercase text-[var(--text-muted)]">
                Working Philosophy
              </footer>
            </motion.blockquote>
          </div>
        </div>

        {/* Right Narrative & Ruled Specification Ledger */}
        <div className="lg:col-span-7">
          <div className="space-y-5 text-base leading-[1.8] text-[var(--text-secondary)] sm:text-[1.06rem]">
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
                className={
                  index === 0
                    ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:leading-[0.85] first-letter:text-[var(--accent-primary)]"
                    : ""
                }
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {/* Ruled Architectural Ledger (Not generic cards) */}
          <div className="mt-12 grid grid-cols-1 border-t border-[var(--border)] sm:grid-cols-2">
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
                className={`border-b border-[var(--border)] py-5 sm:px-5 ${
                  index % 2 === 0 ? "sm:border-r sm:pl-0" : "sm:pr-0"
                }`}
              >
                <p className="font-mono-code text-[10px] font-medium tracking-[0.16em] uppercase text-[var(--text-muted)]">
                  0{index + 1} · {card.label}
                </p>
                <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {card.value}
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
