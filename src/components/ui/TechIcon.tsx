"use client";

import React from "react";
import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  MonitorSmartphone,
  Server,
  Webhook,
  Workflow,
} from "lucide-react";

interface TechIconProps {
  iconKey: string;
  className?: string;
}

export function TechIcon({ iconKey, className = "h-5 w-5" }: TechIconProps) {
  switch (iconKey) {
    case "c":
      return (
        <span
          className={`${className} inline-flex items-center justify-center rounded bg-blue-500/15 text-[11px] font-bold text-blue-700 dark:text-blue-400 font-mono-code`}
          aria-hidden="true"
        >
          C
        </span>
      );
    case "java":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M8.5 17.5C6.5 18.1 9.5 19.3 13.8 19.1C16.2 19 18 18.4 18 18.4M7.5 14.5C5.5 15.1 9.5 16.5 14.5 16.2C16.8 16.1 18.2 15.5 18.2 15.5"
            stroke="#c2410c"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M12.5 3.5C13.5 5 11 6.5 11.5 8.5C12 10 14 10.5 13 12.5"
            stroke="#0284c7"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M15 4.8C16 6.2 14 7.5 14.5 9.2"
            stroke="#c2410c"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M6.5 20.5C10.5 21.3 15.5 21.1 19 20"
            stroke="#c2410c"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "javascript":
      return (
        <span
          className={`${className} inline-flex items-center justify-center rounded bg-amber-400/20 text-[11px] font-bold text-amber-800 dark:text-amber-400 font-mono-code`}
          aria-hidden="true"
        >
          JS
        </span>
      );
    case "typescript":
      return (
        <span
          className={`${className} inline-flex items-center justify-center rounded bg-sky-500/15 text-[11px] font-bold text-sky-700 dark:text-sky-400 font-mono-code`}
          aria-hidden="true"
        >
          TS
        </span>
      );
    case "html5":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M4 3L5.6 19.2L12 21L18.4 19.2L20 3H4Z"
            stroke="#ea580c"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M16.2 7.2H8L8.4 11.4H15.6L15.1 16L12 16.9L8.9 16L8.7 13.8"
            stroke="#ea580c"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "css3":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M4 3L5.6 19.2L12 21L18.4 19.2L20 3H4Z"
            stroke="#0284c7"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M7.8 7.5H16.2L15.7 11.5H9.2M15.7 11.5L15.1 16L12 16.9L8.9 16L8.7 14"
            stroke="#2563eb"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#0284c7" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#0284c7" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
            stroke="#0284c7"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(120 12 12)"
            stroke="#0284c7"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M9 15.5V8.5L16.5 18"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M15 8.5V12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "angular":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 3L4 6.2L5.3 16.6L12 21L18.7 16.6L20 6.2L12 3Z"
            stroke="#dc2626"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 16L12 7.5L15.5 16M9.8 13.2H14.2"
            stroke="#dc2626"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.8L20 7.4V16.6L12 21.2L4 16.6V7.4L12 2.8Z"
            stroke="#15803d"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 14.5V9.5L14.5 14.5V9.5"
            stroke="#16a34a"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "express":
      return <Server className={`${className} text-[var(--text-primary)]`} aria-hidden="true" />;
    case "springboot":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 3L19.5 7.3V16.7L12 21L4.5 16.7V7.3L12 3Z"
            stroke="#15803d"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 13.5C10.5 16 15.5 14.5 15.5 9.5C12.5 9.5 9.5 10.5 8.5 13.5Z"
            stroke="#16a34a"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="3" stroke="#2563eb" strokeWidth="1.6" />
          <path
            d="M5 6.5V17.5C5 19.2 8.1 20.5 12 20.5C15.9 20.5 19 19.2 19 17.5V6.5"
            stroke="#2563eb"
            strokeWidth="1.6"
          />
          <path
            d="M5 12C5 13.7 8.1 15 12 15C15.9 15 19 13.7 19 12"
            stroke="#0284c7"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "mysql":
      return <Database className={`${className} text-cyan-700 dark:text-cyan-400`} aria-hidden="true" />;
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 3C15.5 6.8 17 10.2 17 13.5C17 16.6 14.8 19.2 12 20.5C9.2 19.2 7 16.6 7 13.5C7 10.2 8.5 6.8 12 3Z"
            stroke="#15803d"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M12 7V21.5" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "prisma":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12.5 3.5L4.5 16.5L11.5 20.5L19.5 17.2L12.5 3.5Z"
            stroke="#7c3aed"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M12.5 3.5L11.5 20.5" stroke="#7c3aed" strokeWidth="1.4" />
        </svg>
      );
    case "git":
      return <GitBranch className={`${className} text-orange-600 dark:text-orange-400`} aria-hidden="true" />;
    case "github":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "vscode":
      return <Code2 className={`${className} text-blue-700 dark:text-blue-400`} aria-hidden="true" />;
    case "aws":
      return (
        <span
          className={`${className} inline-flex items-center justify-center rounded bg-amber-500/15 text-[10px] font-bold text-amber-800 dark:text-amber-400 font-mono-code`}
          aria-hidden="true"
        >
          AWS
        </span>
      );
    case "docker":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M3 13.5H19.5C19.5 17 16.5 19.5 11.5 19.5C6.5 19.5 3 17 3 13.5Z"
            stroke="#0284c7"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <rect x="6" y="10" width="3" height="3" rx="0.5" stroke="#0284c7" strokeWidth="1.4" />
          <rect x="10" y="10" width="3" height="3" rx="0.5" stroke="#0284c7" strokeWidth="1.4" />
          <rect x="14" y="10" width="3" height="3" rx="0.5" stroke="#0284c7" strokeWidth="1.4" />
          <rect x="10" y="6.2" width="3" height="3" rx="0.5" stroke="#2563eb" strokeWidth="1.4" />
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M9 3.5H12V9.5H9C7.3 9.5 6 8.2 6 6.5C6 4.8 7.3 3.5 9 3.5Z"
            stroke="#e11d48"
            strokeWidth="1.5"
          />
          <path
            d="M12 3.5H15C16.7 3.5 18 4.8 18 6.5C18 8.2 16.7 9.5 15 9.5H12V3.5Z"
            stroke="#ea580c"
            strokeWidth="1.5"
          />
          <path
            d="M9 9.5H12V15.5H9C7.3 15.5 6 14.2 6 12.5C6 10.8 7.3 9.5 9 9.5Z"
            stroke="#7c3aed"
            strokeWidth="1.5"
          />
          <circle cx="15" cy="12.5" r="3" stroke="#0284c7" strokeWidth="1.5" />
          <path
            d="M9 15.5H12V18.5C12 20.2 10.7 21.5 9 21.5C7.3 21.5 6 20.2 6 18.5C6 16.8 7.3 15.5 9 15.5Z"
            stroke="#15803d"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "canva":
      return <Layers className={`${className} text-violet-700 dark:text-violet-400`} aria-hidden="true" />;
    case "api":
      return <Webhook className={`${className} text-blue-700 dark:text-blue-400`} aria-hidden="true" />;
    case "responsive":
      return <MonitorSmartphone className={`${className} text-cyan-700 dark:text-cyan-400`} aria-hidden="true" />;
    case "agile":
      return <Workflow className={`${className} text-violet-700 dark:text-violet-400`} aria-hidden="true" />;
    case "ai":
      return <BrainCircuit className={`${className} text-sky-700 dark:text-sky-400`} aria-hidden="true" />;
    default:
      return <Cpu className={`${className} text-blue-700 dark:text-blue-400`} aria-hidden="true" />;
  }
}
