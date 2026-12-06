"use client";

import React from "react";
import { motion } from "framer-motion";
import { editorialEase } from "@/components/ui/MotionPrimitives";

interface SectionHeadingProps {
  identifier: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  identifier,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: editorialEase }}
      className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-3xl"}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 neu-inset-sm ${
          align === "center" ? "mx-auto" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
        <span className="font-mono-code text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--accent-primary)]">
          {identifier}
        </span>
      </div>

      <h2 className="section-display-title font-display font-bold text-[var(--text-primary)]">
        {title}
      </h2>

      {description ? (
        <p className="mt-3.5 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
