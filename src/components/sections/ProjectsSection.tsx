"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Sparkles } from "lucide-react";
import { projects, ProjectItem } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectPreview } from "@/components/ui/ProjectPreview";
import { ProjectModal } from "@/components/ui/ProjectModal";
import {
  AnimatedDivider,
  editorialEase,
  TiltCard,
} from "@/components/ui/MotionPrimitives";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const aisa = projects.find((p) => p.id === "aisa");
  const ledgerProjects = projects.filter((p) => p.id !== "aisa");
  const [activeLedgerId, setActiveLedgerId] = useState<string>(
    ledgerProjects[0]?.id ?? "adarsh-engineering"
  );

  const activeLedgerProject =
    ledgerProjects.find((p) => p.id === activeLedgerId) ?? ledgerProjects[0];

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <AnimatedDivider className="mb-14" />

      <SectionHeading
        identifier="04 / SELECTED WORK"
        title="Things I've Built."
        description="Full-stack web platforms, deployed client sites, and AI-powered systems engineered from concept to production."
      />

      <div className="mt-14 space-y-12">
        {/* Part 1: Featured Case Study — AISA (AI Student Agent) */}
        {aisa ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.55, ease: editorialEase }}
          >
            <TiltCard
              maxTilt={2}
              className="editorial-sheet relative border-l-4 border-l-[var(--accent-primary)] p-6 sm:p-8"
            >
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <div className="mb-4 flex flex-wrap items-center gap-3 font-mono-code text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-primary)]">
                      <Sparkles className="h-3.5 w-3.5" />
                      FLAGSHIP BUILD · PROJECT {aisa.number}
                    </span>
                    <span className="border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-0.5 text-[11px] text-[var(--text-primary)]">
                      {aisa.status}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                    {aisa.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[var(--accent-secondary)]">
                    {aisa.subtitle}
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {aisa.description}
                  </p>

                  <ul className="mt-5 grid gap-2 text-sm text-[var(--text-secondary)] sm:grid-cols-2">
                    {aisa.features.slice(0, 4).map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent-primary)]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {aisa.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono-code text-[11px] font-medium text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(aisa)}
                      className="editorial-offset-btn inline-flex items-center gap-1.5 border border-[var(--text-primary)] bg-[var(--text-primary)] px-4 py-2.5 text-xs font-semibold text-[var(--bg-primary)]"
                    >
                      <span>Case Study &amp; Features</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    {aisa.githubUrl ? (
                      <a
                        href={aisa.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] px-3.5 py-2.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    ) : null}
                  </div>
                </div>

                <div
                  className="cursor-pointer lg:col-span-6"
                  onClick={() => setSelectedProject(aisa)}
                >
                  <ProjectPreview project={aisa} />
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ) : null}

        {/* Part 2: Desktop Interactive Project Index + Sticky Live Inspector */}
        <div className="hidden gap-8 lg:grid lg:grid-cols-12">
          {/* Left: Numbered Interactive Project Index */}
          <div className="border-t border-[var(--border)] lg:col-span-5">
            {ledgerProjects.map((project) => {
              const isSelected = activeLedgerProject?.id === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onMouseEnter={() => setActiveLedgerId(project.id)}
                  onFocus={() => setActiveLedgerId(project.id)}
                  onClick={() => setActiveLedgerId(project.id)}
                  className={`group flex w-full items-start justify-between gap-4 border-b border-[var(--border)] px-4 py-6 text-left transition-colors ${isSelected
                      ? "bg-[var(--bg-card)]"
                      : "hover:bg-[var(--bg-subtle)]"
                    }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`mt-1 font-mono-code text-xs font-semibold ${isSelected
                          ? "text-[var(--accent-primary)]"
                          : "text-[var(--text-muted)]"
                        }`}
                    >
                      {project.number}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        {project.subtitle}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="font-mono-code text-[10px] text-[var(--text-muted)]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={`mt-1 h-4 w-4 shrink-0 transition-transform ${isSelected
                        ? "translate-x-0.5 -translate-y-0.5 text-[var(--accent-primary)]"
                        : "text-[var(--text-muted)]"
                      }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Live Project Inspector */}
          <div className="lg:col-span-7">
            {activeLedgerProject ? (
              <div className="sticky top-24">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLedgerProject.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                  >
                    <TiltCard
                      maxTilt={2.5}
                      className="editorial-sheet p-6"
                    >
                      <div className="mb-4 flex items-center justify-between font-mono-code text-xs">
                        <span className="font-semibold text-[var(--accent-primary)]">
                          PROJECT {activeLedgerProject.number}
                        </span>
                        <span className="border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-0.5 text-[11px] text-[var(--text-secondary)]">
                          {activeLedgerProject.status}
                        </span>
                      </div>

                      <div
                        className="mb-5 cursor-pointer"
                        onClick={() => setSelectedProject(activeLedgerProject)}
                      >
                        <ProjectPreview project={activeLedgerProject} compact />
                      </div>

                      <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                        {activeLedgerProject.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {activeLedgerProject.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {activeLedgerProject.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono-code text-[11px] text-[var(--text-primary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                        <div className="flex items-center gap-2.5">
                          {activeLedgerProject.liveUrl ? (
                            <a
                              href={activeLedgerProject.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="editorial-offset-btn inline-flex items-center gap-1.5 border border-[var(--text-primary)] bg-[var(--text-primary)] px-3.5 py-2 text-xs font-semibold text-[var(--bg-primary)]"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              <span>Live Website</span>
                            </a>
                          ) : null}

                          {activeLedgerProject.githubUrl ? (
                            <a
                              href={activeLedgerProject.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                            >
                              <Github className="h-3.5 w-3.5" />
                              <span>GitHub</span>
                            </a>
                          ) : null}
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(activeLedgerProject)}
                          className="inline-flex items-center gap-1 border-b border-[var(--border-strong)] pb-0.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                        >
                          <span>Full Details</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </TiltCard>
                  </motion.div>
                </AnimatePresence>
              </div>
            ) : null}
          </div>
        </div>

        {/* Mobile / Tablet Stacked Editorial Panels */}
        <div className="space-y-6 lg:hidden">
          {ledgerProjects.map((project) => (
            <article key={project.id} className="editorial-sheet p-5">
              <div className="mb-3 flex items-center justify-between font-mono-code text-xs">
                <span className="font-semibold text-[var(--accent-primary)]">
                  PROJECT {project.number}
                </span>
                <span className="border border-[var(--border)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[10px] text-[var(--text-secondary)]">
                  {project.status}
                </span>
              </div>

              <div className="mb-4" onClick={() => setSelectedProject(project)}>
                <ProjectPreview project={project} compact />
              </div>

              <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                {project.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-[var(--accent-secondary)]">
                {project.subtitle}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[var(--border)] bg-[var(--bg-secondary)] px-2 py-1 font-mono-code text-[10px] text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
                <div className="flex items-center gap-2">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[var(--text-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--bg-primary)]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live Demo</span>
                    </a>
                  ) : null}
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  ) : null}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)]"
                >
                  <span>Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
