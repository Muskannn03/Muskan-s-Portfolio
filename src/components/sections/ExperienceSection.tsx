"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Download, ExternalLink, Eye, FileText } from "lucide-react";
import { experiences } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  PdfDocumentPreview,
  PdfPreviewModal,
} from "@/components/ui/PdfPreviewModal";
import {
  editorialEase,
  ScrollTimelineTrack,
} from "@/components/ui/MotionPrimitives";

export function ExperienceSection() {
  const [selectedDoc, setSelectedDoc] = useState<PdfDocumentPreview | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <SectionHeading
        identifier="03 / EXPERIENCE"
        title="Experience That Shapes Me."
        description="Industry experience delivering responsive user interfaces and collaborating across frontend design and engineering."
      />

      <div ref={timelineRef} className="relative mt-12 space-y-8">
        {experiences.map((exp, index) => (
          <motion.article
            key={exp.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
              ease: editorialEase,
            }}
            className="neu-surface grid gap-8 p-6 sm:p-8 lg:grid-cols-12"
          >
            {/* Left Meta & Certificate Column */}
            <div className="space-y-5 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono-code text-xs">
                  <span className="font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                    {exp.company}
                  </span>
                  <span className="text-[var(--text-muted)]">·</span>
                  <span className="text-[var(--text-secondary)]">{exp.type}</span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-semibold text-[var(--text-primary)]">
                  {exp.role}
                </h3>

                {exp.organizationNote ? (
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {exp.organizationNote}
                  </p>
                ) : null}

                <div className="neu-inset-sm mt-4 inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono-code text-xs text-[var(--text-primary)]">
                  <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  <span>
                    {exp.duration}
                    {exp.period ? ` · ${exp.period}` : ""}
                  </span>
                </div>
              </div>

              {exp.certificatePdfPath ? (
                <div className="neu-inset p-4">
                  <div className="flex items-center gap-2 font-mono-code text-[11px] font-medium tracking-wider uppercase text-[var(--accent-secondary)]">
                    <FileText className="h-3.5 w-3.5" />
                    <span>Official Internship Letter</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    Issued by {exp.organizationNote || exp.company}.
                  </p>
                  <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedDoc({
                          title: `${exp.company} — ${exp.role}`,
                          subtitle: exp.organizationNote
                            ? `${exp.organizationNote} · ${exp.period || exp.duration}`
                            : exp.duration,
                          pdfPath: exp.certificatePdfPath!,
                          driveUrl: exp.certificateDriveUrl,
                        })
                      }
                      className="neu-btn-accent inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Preview PDF</span>
                    </button>

                    <a
                      href={exp.certificatePdfPath}
                      download
                      className="neu-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download</span>
                    </a>

                    {exp.certificateDriveUrl ? (
                      <a
                        href={exp.certificateDriveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--accent-primary)]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Drive</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>

            {/* Right Responsibilities with Scroll-Driven Timeline Track */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <h4 className="mb-4 font-mono-code text-[11px] font-medium tracking-[0.15em] uppercase text-[var(--text-muted)]">
                  Responsibilities &amp; Impact
                </h4>
                <div className="relative pl-6">
                  <ScrollTimelineTrack
                    containerRef={timelineRef}
                    className="left-1.5"
                  />
                  <ul className="space-y-4">
                    {exp.responsibilities.map((item, rIdx) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{
                          duration: 0.4,
                          delay: rIdx * 0.07,
                          ease: editorialEase,
                        }}
                        className="relative flex items-start gap-3 text-[15px] leading-relaxed text-[var(--text-secondary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute top-2 -left-[21px] h-2 w-2 rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-primary)]"
                        />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-2">
                <p className="mb-2.5 font-mono-code text-[10px] tracking-[0.15em] uppercase text-[var(--text-muted)]">
                  Focus Areas
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="neu-inset-sm rounded-lg px-3 py-1 font-mono-code text-xs text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <PdfPreviewModal
        documentItem={selectedDoc}
        onClose={() => setSelectedDoc(null)}
      />
    </section>
  );
}
