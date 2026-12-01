"use client";

import React from "react";
import { motion } from "framer-motion";
import { extracurriculars } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedDivider, editorialEase } from "@/components/ui/MotionPrimitives";

export function ExtracurricularSection() {
  return (
    <section
      id="extracurricular"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <AnimatedDivider className="mb-14" />

      <SectionHeading
        identifier="07 / COMMUNITY"
        title="Leadership & Technical Chapters."
        description="Student-chapter involvement in sponsorship outreach, graphic design, event web pages, and technical workshops."
      />

      <div className="mt-12 grid border-t border-b border-[var(--border)] md:grid-cols-2">
        {extracurriculars.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.45,
              delay: index * 0.08,
              ease: editorialEase,
            }}
            className={`py-8 md:px-8 ${
              index === 0
                ? "border-b border-[var(--border)] md:border-r md:border-b-0 md:pl-0"
                : "md:pr-0"
            }`}
          >
            <div className="mb-5 flex items-baseline justify-between gap-3">
              <div>
                <span className="font-mono-code text-[11px] font-medium uppercase tracking-wider text-[var(--accent-primary)]">
                  {item.badge}
                </span>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-[var(--text-primary)]">
                  {item.organization}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                  {item.role}
                </p>
              </div>
              <span className="font-mono-code text-xs text-[var(--text-muted)]">
                0{index + 1}
              </span>
            </div>

            <ul className="space-y-3 border-t border-[var(--border)] pt-5">
              {item.responsibilities.map((resp) => (
                <li
                  key={resp}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent-secondary)]" />
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
