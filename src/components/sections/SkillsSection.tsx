"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { skillCategories, SkillCategoryId } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";
import { AnimatedDivider, editorialEase } from "@/components/ui/MotionPrimitives";

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryId | "all">("all");

  const visibleCategories =
    selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <AnimatedDivider className="mb-14" />

      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          identifier="02 / TECHNOLOGIES"
          title="My Development Toolkit."
          description="Languages, frameworks, databases, and engineering tooling I use to take products from architecture to deployment."
        />

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="flex flex-wrap gap-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`px-3 py-1.5 font-mono-code text-xs font-medium transition-colors ${
              selectedCategory === "all"
                ? "border border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-primary)]"
                : "border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            }`}
          >
            All
          </button>
          {skillCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-3 py-1.5 font-mono-code text-xs font-medium transition-colors ${
                selectedCategory === category.id
                  ? "border border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-primary)]"
                  : "border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Ruled Specification Rows */}
      <div className="mt-12 border-t border-[var(--border)]">
        {visibleCategories.map((category, idx) => (
          <motion.div
            key={category.id}
            layout
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.45,
              delay: idx * 0.04,
              ease: editorialEase,
            }}
            className="grid gap-6 border-b border-[var(--border)] py-7 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono-code text-xs text-[var(--accent-primary)]">
                  0{skillCategories.findIndex((c) => c.id === category.id) + 1}
                </span>
                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  {category.label}
                </h3>
              </div>
              <p className="mt-1.5 pl-7 text-xs leading-relaxed text-[var(--text-secondary)]">
                {category.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 lg:col-span-8">
              {category.items.map((skill) => (
                <motion.div
                  key={`${category.id}-${skill.name}`}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.16 }}
                  className="group flex items-center gap-2.5 border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-2.5 transition-colors hover:border-[var(--accent-primary)]"
                >
                  <span className="shrink-0 transition-transform duration-200 group-hover:scale-110">
                    <TechIcon iconKey={skill.iconKey} className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium text-[var(--text-primary)]">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
