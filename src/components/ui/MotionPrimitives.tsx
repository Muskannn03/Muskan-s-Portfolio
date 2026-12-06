"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";

export const editorialEase = [0.22, 1, 0.36, 1] as const;

export const editorialFadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay,
      ease: editorialEase,
    },
  }),
};

export const maskRevealVariant: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)", opacity: 0, y: 12 },
  visible: (delay = 0) => ({
    clipPath: "inset(0 0 0% 0)",
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: editorialEase,
    },
  }),
};

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 right-0 left-0 z-[70] h-[2px] origin-left bg-[var(--accent-primary)]"
    />
  );
}

export function AnimatedDivider({ className = "" }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: editorialEase }}
      className={`h-px w-full origin-left bg-[var(--border)] ${className}`}
    />
  );
}

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
}

export function AnimatedCounter({
  value,
  decimals = 0,
  suffix = "",
  prefix = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(() =>
    decimals > 0 ? value.toFixed(decimals) : String(Math.round(value))
  );

  useEffect(() => {
    if (!inView || prefersReduced) {
      setDisplay(decimals > 0 ? value.toFixed(decimals) : String(Math.round(value)));
      return;
    }

    const controls = animate(0, value, {
      duration: 1.05,
      ease: editorialEase,
      onUpdate: (latest) => {
        setDisplay(
          decimals > 0 ? latest.toFixed(decimals) : String(Math.round(latest))
        );
      },
    });

    return () => controls.stop();
  }, [inView, value, decimals, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export function ScrollTimelineTrack({
  containerRef,
  className = "",
}: {
  containerRef: React.RefObject<HTMLElement | null>;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 78%", "end 62%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className={`absolute top-2 bottom-2 w-px bg-[var(--border)] ${className}`}
    >
      <motion.div
        style={prefersReduced ? undefined : { scaleY }}
        className="h-full w-full origin-top bg-[var(--accent-primary)]"
      />
    </div>
  );
}

const tickerItems = [
  "Full-Stack Engineering",
  "Next.js & TypeScript",
  "Spring Boot & REST APIs",
  "PostgreSQL & Prisma",
  "RAG & Local AI (Ollama)",
  "Responsive UI Architecture",
];

export function ScrollCapabilityTicker() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-14%"]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8"
    >
      <div className="neu-inset overflow-hidden py-3.5">
        <motion.div
          style={prefersReduced ? undefined : { x }}
          className="flex w-max items-center gap-8 whitespace-nowrap px-4 font-mono-code text-xs tracking-[0.14em] uppercase text-[var(--text-secondary)]"
        >
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <React.Fragment key={`${item}-${idx}`}>
              <span className="font-medium text-[var(--text-primary)]">{item}</span>
              <span className="text-[var(--accent-primary)]">/</span>
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

interface MagneticWrapperProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticWrapper({
  children,
  className = "",
  strength = 0.22,
}: MagneticWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [canMagnet, setCanMagnet] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 300, damping: 20, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 300, damping: 20, mass: 0.3 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (fine && !reduced) setCanMagnet(true);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canMagnet || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={canMagnet ? { x: springX, y: springY } : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltCard({
  children,
  className = "",
  maxTilt = 3.5,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [canTilt, setCanTilt] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothX = useSpring(rotateX, { stiffness: 260, damping: 24 });
  const smoothY = useSpring(rotateY, { stiffness: 260, damping: 24 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (fine && !reduced) setCanTilt(true);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * maxTilt * 2);
    rotateY.set(px * maxTilt * 2);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        canTilt
          ? {
              rotateX: smoothX,
              rotateY: smoothY,
              transformPerspective: 1000,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
