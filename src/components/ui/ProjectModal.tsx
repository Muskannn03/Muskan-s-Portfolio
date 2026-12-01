"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Github, X } from "lucide-react";
import { ProjectItem } from "@/data/portfolio";
import { ProjectPreview } from "@/components/ui/ProjectPreview";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-title-${project.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="editorial-sheet relative max-h-[90vh] w-full max-w-3xl overflow-y-auto p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2 font-mono-code text-xs">
                  <span className="font-semibold text-[var(--accent-primary)]">
                    PROJECT {project.number}
                  </span>
                  <span className="text-[var(--text-muted)]">·</span>
                  <span className="text-[var(--text-secondary)]">
                    {project.status}
                  </span>
                </div>
                <h3
                  id={`modal-title-${project.id}`}
                  className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Preview */}
            <div className="mt-6">
              <ProjectPreview project={project} />
            </div>

            {/* Overview */}
            <div className="mt-6">
              <h4 className="font-mono-code text-[11px] font-medium tracking-[0.15em] uppercase text-[var(--text-muted)]">
                Overview
              </h4>
              <p className="mt-2 text-base leading-relaxed text-[var(--text-secondary)]">
                {project.description}
              </p>
            </div>

            {/* Key Features */}
            <div className="mt-6">
              <h4 className="font-mono-code text-[11px] font-medium tracking-[0.15em] uppercase text-[var(--text-muted)]">
                Key Features
              </h4>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 border border-[var(--border)] bg-[var(--bg-secondary)] p-3 text-sm text-[var(--text-secondary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mt-6">
              <h4 className="font-mono-code text-[11px] font-medium tracking-[0.15em] uppercase text-[var(--text-muted)]">
                Technology Stack
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-1 font-mono-code text-xs font-medium text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-offset-btn inline-flex items-center gap-2 border border-[var(--text-primary)] bg-[var(--text-primary)] px-4 py-2 text-sm font-medium text-[var(--bg-primary)]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Visit Live Site</span>
                  </a>
                ) : null}

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                  >
                    <Github className="h-4 w-4" />
                    <span>View Source</span>
                  </a>
                ) : (
                  <span
                    title="Configure githubUrl in src/data/portfolio.ts"
                    className="inline-flex items-center gap-2 border border-dashed border-[var(--border)] px-3.5 py-2 font-mono-code text-xs text-[var(--text-muted)]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Repository Link Pending</span>
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
