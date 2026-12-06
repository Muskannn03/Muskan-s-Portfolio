"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen, GraduationCap } from "lucide-react";
import { educationList } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { editorialEase } from "@/components/ui/MotionPrimitives";

export function EducationSection() {
  const primaryEdu = educationList[0];
  const secondaryEdu = educationList.slice(1);

  const renderScore = (scoreValue: string) => scoreValue;

  return (
    <section
      id="education"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <SectionHeading
        identifier="05 / EDUCATION"
        title="My Academic Journey."
        description="Formal engineering education grounded in computer science fundamentals, systems design, and web architecture."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        {/* Left: Primary B.E. Degree Feature Sheet */}
        {primaryEdu ? (
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: editorialEase }}
            className="neu-surface flex flex-col justify-between p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="neu-inset-sm inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono-code text-xs font-medium text-[var(--accent-primary)]">
                  <GraduationCap className="h-4 w-4" />
                  {primaryEdu.period}
                </span>
                {primaryEdu.location ? (
                  <span className="font-mono-code text-xs text-[var(--text-muted)]">
                    {primaryEdu.location}
                  </span>
                ) : null}
              </div>

              <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                {primaryEdu.institution}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-[var(--text-secondary)]">
                {primaryEdu.degree}
              </p>

              <div className="neu-inset mt-6 inline-block rounded-2xl px-5 py-3.5">
                <p className="font-mono-code text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)]">
                  {primaryEdu.scoreLabel}
                </p>
                <p className="mt-0.5 font-display text-3xl font-bold tabular-nums text-[var(--accent-primary)]">
                  {renderScore(primaryEdu.scoreValue)}
                </p>
              </div>
            </div>

            {primaryEdu.coursework && primaryEdu.coursework.length > 0 ? (
              <div className="mt-8 pt-2">
                <div className="mb-3 flex items-center gap-2 font-mono-code text-[11px] tracking-[0.14em] uppercase text-[var(--text-muted)]">
                  <BookOpen className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                  <span>Relevant Coursework</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {primaryEdu.coursework.map((course, cIdx) => (
                    <motion.span
                      key={course}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{
                        duration: 0.35,
                        delay: 0.1 + cIdx * 0.05,
                        ease: editorialEase,
                      }}
                      className="neu-surface-sm rounded-xl px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                    >
                      {course}
                    </motion.span>
                  ))}
                </div>
              </div>
            ) : null}
          </motion.article>
        ) : null}

        {/* Right: HSC & SSC Cards */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          {secondaryEdu.map((edu, index) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.45,
                delay: 0.08 + index * 0.08,
                ease: editorialEase,
              }}
              className="neu-surface flex flex-1 flex-col justify-between p-6"
            >
              <div>
                <p className="font-mono-code text-[11px] font-medium text-[var(--accent-secondary)]">
                  {edu.period}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-[var(--text-primary)]">
                  {edu.institution}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {edu.degree}
                </p>
              </div>

              <div className="neu-inset-sm mt-6 flex items-baseline justify-between rounded-xl px-4 py-3">
                <span className="font-mono-code text-[11px] tracking-wider uppercase text-[var(--text-muted)]">
                  {edu.scoreLabel}
                </span>
                <span className="font-display text-2xl font-bold tabular-nums text-[var(--accent-primary)]">
                  {renderScore(edu.scoreValue)}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
