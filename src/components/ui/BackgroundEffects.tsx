"use client";

import React from "react";

export function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle tactile paper dot texture */}
      <div className="bg-paper-dots absolute inset-0 opacity-45" />

      {/* Warm edge paper tint */}
      <div className="absolute -top-40 right-0 hidden h-[28rem] w-[28rem] rounded-full bg-[var(--accent-primary)]/[0.04] blur-[140px] md:block" />
      <div className="absolute bottom-0 left-0 hidden h-[24rem] w-[24rem] rounded-full bg-[var(--accent-secondary)]/[0.04] blur-[140px] md:block" />
    </div>
  );
}
