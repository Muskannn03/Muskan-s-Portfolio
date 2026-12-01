"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Download,
  ExternalLink,
  Eye,
  FolderOpen,
} from "lucide-react";
import { certifications, siteConfig } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  PdfDocumentPreview,
  PdfPreviewModal,
} from "@/components/ui/PdfPreviewModal";
import { AnimatedDivider, editorialEase } from "@/components/ui/MotionPrimitives";

export function CertificationsSection() {
  const [selectedDoc, setSelectedDoc] = useState<PdfDocumentPreview | null>(null);

  return (
    <section
      id="certifications"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <AnimatedDivider className="mb-14" />

      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          identifier="06 / CERTIFICATIONS"
          title="Credentials & Training."
          description="Verified coursework and national hackathon credentials with attached certificates and verification links."
        />

        {siteConfig.certificatesFolderUrl ? (
          <a
            href={siteConfig.certificatesFolderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-offset-btn inline-flex w-fit items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)]"
          >
            <FolderOpen className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            <span>Open Google Drive Folder</span>
            <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" />
          </a>
        ) : null}
      </div>

      {/* Ruled Editorial Certificate Archive */}
      <div className="mt-12 border-t border-[var(--border)]">
        {certifications.map((cert, index) => (
          <motion.article
            key={cert.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.45,
              delay: index * 0.05,
              ease: editorialEase,
            }}
            className="grid items-center gap-5 border-b border-[var(--border)] py-6 transition-colors hover:bg-[var(--bg-subtle)] lg:grid-cols-12 lg:px-3"
          >
            {/* Left Index + Category + Date */}
            <div className="flex items-center gap-4 lg:col-span-3">
              <span className="font-mono-code text-xs font-semibold text-[var(--accent-primary)]">
                0{index + 1}
              </span>
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-medium uppercase tracking-wider text-[var(--accent-secondary)]">
                  <Award className="h-3.5 w-3.5" />
                  {cert.category}
                </p>
                <p className="mt-0.5 font-mono-code text-xs text-[var(--text-muted)]">
                  {cert.date}
                </p>
              </div>
            </div>

            {/* Middle Title, Issuer & Badges */}
            <div className="lg:col-span-5">
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)] sm:text-xl">
                {cert.title}
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-2.5 text-sm text-[var(--text-secondary)]">
                <span>{cert.issuer}</span>
                {cert.score ? (
                  <span className="border border-[var(--accent-secondary)]/35 bg-[var(--accent-secondary)]/10 px-2 py-0.5 font-mono-code text-[11px] font-medium text-[var(--accent-secondary)]">
                    {cert.score}
                  </span>
                ) : null}
                {cert.credentialId ? (
                  <span className="border border-[var(--border)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono-code text-[11px] text-[var(--text-muted)]">
                    ID: {cert.credentialId}
                  </span>
                ) : null}
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex flex-wrap items-center gap-2.5 lg:col-span-4 lg:justify-end">
              {cert.pdfPath ? (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedDoc({
                        title: cert.title,
                        subtitle: `${cert.issuer} · ${cert.date}`,
                        pdfPath: cert.pdfPath!,
                        driveUrl: cert.driveUrl,
                        credentialUrl: cert.credentialUrl,
                      })
                    }
                    className="inline-flex items-center gap-1.5 bg-[var(--text-primary)] px-3 py-1.5 text-xs font-medium text-[var(--bg-primary)] transition-opacity hover:opacity-90"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Preview PDF</span>
                  </button>

                  <a
                    href={cert.pdfPath}
                    download
                    className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>PDF</span>
                  </a>
                </>
              ) : null}

              {cert.credentialUrl ? (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border-b border-[var(--accent-primary)] pb-0.5 font-mono-code text-[11px] font-medium text-[var(--accent-primary)]"
                >
                  <span>Verify</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ) : null}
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
