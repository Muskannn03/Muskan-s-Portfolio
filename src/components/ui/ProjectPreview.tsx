"use client";

import React from "react";
import Image from "next/image";
import {
  Bot,
  Building2,
  Languages,
  Link2,
  PieChart,
  Sparkles,
} from "lucide-react";
import { ProjectItem } from "@/data/portfolio";

interface ProjectPreviewProps {
  project: ProjectItem;
  compact?: boolean;
}

export function ProjectPreview({ project, compact = false }: ProjectPreviewProps) {
  if (project.imagePath) {
    return (
      <div className="relative h-full w-full overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)]">
        <Image
          src={project.imagePath}
          alt={`${project.title} screenshot`}
          fill
          loading="lazy"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, 600px"
        />
      </div>
    );
  }

  const isLiveProduct = Boolean(project.liveUrl);

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)] p-4 sm:p-5 ${
        compact ? "min-h-[200px]" : "min-h-[255px]"
      }`}
    >
      <div className="bg-paper-dots pointer-events-none absolute inset-0 opacity-60" />

      {/* Top Window Chrome */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
        </div>
        <span
          className={`border px-2 py-0.5 font-mono-code text-[9px] font-medium tracking-wider uppercase ${
            isLiveProduct
              ? "border-[var(--accent-secondary)]/40 bg-[var(--accent-secondary)]/10 text-[var(--accent-secondary)]"
              : "border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-muted)]"
          }`}
        >
          {isLiveProduct ? "Deployed Product Preview" : "Illustrative UI Mockup"}
        </span>
      </div>

      {/* Domain Architecture Preview */}
      <div className="relative z-10 my-auto py-4">
        {project.previewType === "ai-agent" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between border border-[var(--border-strong)] bg-[var(--bg-card)] px-3.5 py-2.5">
              <div className="flex items-center gap-2.5">
                <Bot className="h-4 w-4 text-[var(--accent-primary)]" />
                <div>
                  <p className="font-mono-code text-[11px] font-semibold text-[var(--text-primary)]">
                    AISA · Local RAG Pipeline
                  </p>
                  <p className="font-mono-code text-[10px] text-[var(--text-muted)]">
                    Ollama Inference + Conversational Memory
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 font-mono-code text-[10px] font-medium text-[var(--accent-secondary)]">
                <Sparkles className="h-3 w-3" /> Stream
              </span>
            </div>

            <div className="border border-[var(--border)] bg-[var(--bg-card)] p-3 font-mono-code text-[11px]">
              <p className="text-[var(--text-muted)]">
                &gt; query: &quot;Upcoming DBMS assignment deadlines?&quot;
              </p>
              <p className="mt-1.5 text-[var(--text-primary)]">
                <span className="font-semibold text-[var(--accent-primary)]">aisa:</span>{" "}
                Retrieved 3 syllabus tasks from PostgreSQL...
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 font-mono-code text-[10px]">
              <div className="border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-1.5 text-[var(--text-secondary)]">
                RAG Context
              </div>
              <div className="border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-1.5 text-[var(--text-secondary)]">
                Prisma ORM
              </div>
              <div className="border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-1.5 text-[var(--text-secondary)]">
                PostgreSQL
              </div>
            </div>
          </div>
        )}

        {project.previewType === "finance" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-2.5">
              <div className="flex items-center gap-2">
                <PieChart className="h-4 w-4 text-[var(--accent-secondary)]" />
                <span className="font-mono-code text-[11px] font-semibold text-[var(--text-primary)]">
                  BACHAT · Cashflow &amp; Budgets
                </span>
              </div>
              <span className="font-mono-code text-[10px] text-[var(--accent-primary)]">
                Spring Boot REST
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="border border-[var(--border)] bg-[var(--bg-card)] p-2.5">
                <p className="font-mono-code text-[9px] text-[var(--text-muted)]">LEDGER</p>
                <p className="mt-1 text-xs font-medium text-[var(--text-primary)]">Income / Spend</p>
              </div>
              <div className="border border-[var(--border)] bg-[var(--bg-card)] p-2.5">
                <p className="font-mono-code text-[9px] text-[var(--text-muted)]">CAPS</p>
                <p className="mt-1 text-xs font-medium text-[var(--text-primary)]">Category Budgets</p>
              </div>
              <div className="border border-[var(--border)] bg-[var(--bg-card)] p-2.5">
                <p className="font-mono-code text-[9px] text-[var(--text-muted)]">TARGETS</p>
                <p className="mt-1 text-xs font-medium text-[var(--text-primary)]">Savings Goals</p>
              </div>
            </div>
          </div>
        )}

        {project.previewType === "corporate" && (
          <div className="space-y-3">
            <div className="flex items-center gap-3 border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-2.5">
              <Building2 className="h-4 w-4 text-[var(--accent-primary)]" />
              <div>
                <p className="text-xs font-semibold text-[var(--text-primary)]">
                  Adarsh Engineering &amp; Fabricators
                </p>
                <p className="font-mono-code text-[10px] text-[var(--text-muted)]">
                  adarshengineeringfabricators.com
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 font-mono-code text-[10px]">
              <div className="border border-[var(--border)] bg-[var(--bg-card)] px-3 py-2 text-[var(--text-secondary)]">
                Services &amp; Portfolio
              </div>
              <div className="border border-[var(--border)] bg-[var(--bg-card)] px-3 py-2 text-[var(--text-secondary)]">
                Nodemailer Inquiry API
              </div>
            </div>
          </div>
        )}

        {project.previewType === "medical" && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-2.5">
              <div className="flex items-center gap-2">
                <Languages className="h-4 w-4 text-[var(--accent-primary)]" />
                <div>
                  <span className="block text-xs font-semibold text-[var(--text-primary)]">
                    Dr. Arpit Sohane · EN / HI
                  </span>
                  <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                    drarpitsohane.com
                  </span>
                </div>
              </div>
              <span className="border border-[var(--border)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--text-secondary)]">
                OPD Booking
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 font-mono-code text-[10px]">
              <div className="border border-[var(--border)] bg-[var(--bg-card)] p-2 text-[var(--text-secondary)]">
                Credentials
              </div>
              <div className="border border-[var(--border)] bg-[var(--bg-card)] p-2 text-[var(--text-secondary)]">
                Publications
              </div>
              <div className="border border-[var(--border)] bg-[var(--bg-card)] p-2 text-[var(--text-secondary)]">
                Appointments
              </div>
            </div>
          </div>
        )}

        {project.previewType === "links" && (
          <div className="space-y-2">
            <div className="flex items-center justify-between border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-2">
              <div className="flex items-center gap-2">
                <Link2 className="h-4 w-4 text-[var(--accent-secondary)]" />
                <span className="text-xs font-semibold text-[var(--text-primary)]">
                  SmartLink Workspace
                </span>
              </div>
              <span className="font-mono-code text-[10px] text-[var(--text-muted)]">MySQL CRUD</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 font-mono-code text-[10px]">
              {["Create Link", "Organize Collections", "Update Metadata", "Delete Entries"].map((item) => (
                <div
                  key={item}
                  className="border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-1.5 text-[var(--text-secondary)]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Meta */}
      <div className="relative z-10 flex items-center justify-between font-mono-code text-[10px] text-[var(--text-muted)]">
        <span>PROJECT {project.number}</span>
        <span>{project.status}</span>
      </div>
    </div>
  );
}
