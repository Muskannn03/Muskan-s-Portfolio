"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { skillCategories, SkillCategoryId } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";
import { editorialEase } from "@/components/ui/MotionPrimitives";

const tokenListVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.035,
    },
  },
};

const tokenItemVariants = {
  hidden: { opacity: 0, y: 10, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.35, ease: editorialEase },
  },
};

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
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          identifier="02 / TECHNOLOGIES"
          title="My Development Toolkit."
          description="Languages, frameworks, databases, and engineering tooling I use to take products from architecture to deployment."
        />

        {/* Recessed Track Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="neu-inset-sm flex flex-wrap gap-1.5 rounded-2xl p-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`rounded-xl px-3.5 py-1.5 font-mono-code text-xs font-medium transition-all ${
              selectedCategory === "all"
                ? "neu-surface-sm text-[var(--accent-primary)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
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
              className={`rounded-xl px-3.5 py-1.5 font-mono-code text-xs font-medium transition-all ${
                selectedCategory === category.id
                  ? "neu-surface-sm text-[var(--accent-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tactile Neumorphic Category Sheets */}
      <div className="mt-12 space-y-5">
        {visibleCategories.map((category, idx) => (
          <motion.div
            key={category.id}
            layout
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.45,
              delay: idx * 0.04,
              ease: editorialEase,
            }}
            className="neu-surface grid gap-6 p-6 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <span className="neu-inset-sm flex h-8 w-8 items-center justify-center rounded-lg font-mono-code text-xs font-semibold text-[var(--accent-primary)]">
                  0{skillCategories.findIndex((c) => c.id === category.id) + 1}
                </span>
                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  {category.label}
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {category.description}
              </p>
            </div>

            <motion.div
              variants={tokenListVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="flex flex-wrap gap-3 lg:col-span-8"
            >
              {category.items.map((skill) => (
                <motion.div
                  key={`${category.id}-${skill.name}`}
                  variants={tokenItemVariants}
                  whileHover={{ y: -2 }}
                  className="neu-btn group flex items-center gap-2.5 rounded-xl px-4 py-2.5"
                >
                  <span className="shrink-0 transition-transform duration-200 group-hover:scale-110">
                    <TechIcon iconKey={skill.iconKey} className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium text-[var(--text-primary)]">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
