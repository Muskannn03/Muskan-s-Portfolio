"use client";

import React from "react";

export function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 bg-[var(--bg-primary)] transition-colors duration-300"
    />
  );
}
