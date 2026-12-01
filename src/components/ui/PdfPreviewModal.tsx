"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, FileText, X } from "lucide-react";

export interface PdfDocumentPreview {
  title: string;
  subtitle?: string;
  pdfPath: string;
  driveUrl?: string;
  credentialUrl?: string;
}

interface PdfPreviewModalProps {
  documentItem: PdfDocumentPreview | null;
  onClose: () => void;
}

export function PdfPreviewModal({ documentItem, onClose }: PdfPreviewModalProps) {
  useEffect(() => {
    if (!documentItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [documentItem, onClose]);

  return (
    <AnimatePresence>
      {documentItem && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdf-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="editorial-sheet flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] px-5 py-4 sm:px-6">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--accent-primary)]">
                  <FileText className="h-4 w-4" />
                </div>
                <div>
                  <h3
                    id="pdf-modal-title"
                    className="font-display text-base font-semibold text-[var(--text-primary)] sm:text-lg"
                  >
                    {documentItem.title}
                  </h3>
                  {documentItem.subtitle ? (
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      {documentItem.subtitle}
                    </p>
                  ) : null}
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close document preview"
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Embedded PDF Viewer */}
            <div className="relative flex-1 bg-neutral-900">
              <iframe
                title={documentItem.title}
                src={`${documentItem.pdfPath}#view=FitH`}
                className="h-full w-full border-0"
              />
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] px-5 py-3.5 sm:px-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={documentItem.pdfPath}
                  download
                  className="inline-flex items-center gap-1.5 bg-[var(--text-primary)] px-3.5 py-2 text-xs font-medium text-[var(--bg-primary)] transition-opacity hover:opacity-90"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>

                <a
                  href={documentItem.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open PDF Tab</span>
                </a>

                {documentItem.credentialUrl ? (
                  <a
                    href={documentItem.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[var(--accent-secondary)]/40 bg-[var(--accent-secondary)]/10 px-3.5 py-2 text-xs font-medium text-[var(--accent-secondary)]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Verify Online</span>
                  </a>
                ) : null}

                {documentItem.driveUrl ? (
                  <a
                    href={documentItem.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[var(--border)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Google Drive</span>
                  </a>
                ) : null}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="border border-[var(--border)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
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
