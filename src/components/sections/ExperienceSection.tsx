"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Download, ExternalLink, Eye, FileText } from "lucide-react";
import { experiences } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  PdfDocumentPreview,
  PdfPreviewModal,
} from "@/components/ui/PdfPreviewModal";
import { AnimatedDivider, editorialEase } from "@/components/ui/MotionPrimitives";

export function ExperienceSection() {
  const [selectedDoc, setSelectedDoc] = useState<PdfDocumentPreview | null>(null);

  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <AnimatedDivider className="mb-14" />

      <SectionHeading
        identifier="03 / EXPERIENCE"
        title="Experience That Shapes Me."
        description="Industry experience delivering responsive user interfaces and collaborating across frontend design and engineering."
      />

      <div className="mt-12 space-y-8">
        {experiences.map((exp, index) => (
          <motion.article
            key={exp.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
              ease: editorialEase,
            }}
            className="grid gap-8 border-t border-b border-[var(--border)] py-8 lg:grid-cols-12"
          >
            {/* Left Meta & Certificate Column */}
            <div className="space-y-5 lg:col-span-5 lg:border-r lg:border-[var(--border)] lg:pr-8">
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

                <div className="mt-4 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono-code text-xs text-[var(--text-primary)]">
                  <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  <span>
                    {exp.duration}
                    {exp.period ? ` · ${exp.period}` : ""}
                  </span>
                </div>
              </div>

              {exp.certificatePdfPath ? (
                <div className="border border-[var(--border)] bg-[var(--bg-card)] p-4">
                  <div className="flex items-center gap-2 font-mono-code text-[11px] font-medium tracking-wider uppercase text-[var(--accent-secondary)]">
                    <FileText className="h-3.5 w-3.5" />
                    <span>Official Internship Letter</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    Issued by {exp.organizationNote || exp.company}.
                  </p>
                  <div className="mt-3.5 flex flex-wrap items-center gap-2">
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
                      className="inline-flex items-center gap-1.5 bg-[var(--text-primary)] px-3 py-1.5 text-xs font-medium text-[var(--bg-primary)] transition-opacity hover:opacity-90"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Preview PDF</span>
                    </button>

                    <a
                      href={exp.certificatePdfPath}
                      download
                      className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download</span>
                    </a>

                    {exp.certificateDriveUrl ? (
                      <a
                        href={exp.certificateDriveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Drive</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>

            {/* Right Responsibilities & Focus */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <h4 className="mb-4 font-mono-code text-[11px] font-medium tracking-[0.15em] uppercase text-[var(--text-muted)]">
                  Responsibilities &amp; Impact
                </h4>
                <ul className="space-y-3.5">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent-primary)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-[var(--border)] pt-5">
                <p className="mb-2.5 font-mono-code text-[10px] tracking-[0.15em] uppercase text-[var(--text-muted)]">
                  Focus Areas
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-1 font-mono-code text-xs text-[var(--text-primary)]"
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
