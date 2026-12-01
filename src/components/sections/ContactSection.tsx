"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  AnimatedDivider,
  editorialEase,
  MagneticWrapper,
} from "@/components/ui/MotionPrimitives";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error" | "unconfigured";
    text: string;
  } | null>(null);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (minimum 2 characters).";
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a subject (minimum 3 characters).";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (minimum 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
        error?: string;
      };

      if (response.ok && data.ok) {
        setStatusMessage({
          type: "success",
          text: data.message || "Your message has been delivered successfully.",
        });
        setForm({ name: "", email: "", subject: "", message: "" });
        setErrors({});
      } else if (data.configured === false) {
        setStatusMessage({
          type: "unconfigured",
          text:
            data.error ||
            "Direct form delivery is not configured yet. Please send your message directly via email below.",
        });
      } else {
        setStatusMessage({
          type: "error",
          text: data.error || "Unable to send your message. Please try again.",
        });
      }
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while sending message. Please try emailing directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    form.subject || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    form.message
      ? `Hi Muskan,\n\n${form.message}\n\nBest regards,\n${form.name || ""}`
      : "Hi Muskan,"
  )}`;

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <AnimatedDivider className="mb-14" />

      <SectionHeading
        identifier="08 / CONTACT"
        title="Let's Build Something Meaningful."
        description="Have an interesting idea, collaboration, or opportunity? I'd love to connect and explore what we can create together."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Direct Contact & Socials */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: editorialEase }}
          className="flex flex-col justify-between space-y-8 lg:col-span-5"
        >
          <div>
            <p className="font-mono-code text-[10px] font-medium tracking-[0.16em] uppercase text-[var(--text-muted)]">
              Direct Email
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="group mt-2 inline-flex items-center gap-2 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
            >
              <span className="break-all">{siteConfig.email}</span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--accent-primary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="space-y-4 border-t border-[var(--border)] pt-6">
            <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
              <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
              <span>{siteConfig.location}</span>
            </div>
            <a
              href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-3 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
              <span>{siteConfig.phone}</span>
            </a>
          </div>

          <div className="border-t border-[var(--border)] pt-6">
            <p className="mb-3.5 font-mono-code text-[10px] font-medium tracking-[0.16em] uppercase text-[var(--text-muted)]">
              Social Profiles
            </p>
            <div className="flex flex-wrap gap-3">
              {siteConfig.linkedinUrl ? (
                <MagneticWrapper strength={0.16}>
                  <a
                    href={siteConfig.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-offset-btn inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    <Linkedin className="h-4 w-4 text-[var(--accent-secondary)]" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  </a>
                </MagneticWrapper>
              ) : null}

              {siteConfig.githubUrl ? (
                <MagneticWrapper strength={0.16}>
                  <a
                    href={siteConfig.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-offset-btn inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    <Github className="h-4 w-4 text-[var(--text-primary)]" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  </a>
                </MagneticWrapper>
              ) : null}
            </div>
          </div>
        </motion.div>

        {/* Right: Tactile Paper & Ink Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.08, ease: editorialEase }}
          className="editorial-sheet p-6 sm:p-8 lg:col-span-7"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono-code text-[11px] font-medium tracking-wider uppercase text-[var(--text-secondary)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
                {errors.name ? (
                  <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono-code text-[11px] font-medium tracking-wider uppercase text-[var(--text-secondary)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
                {errors.email ? (
                  <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono-code text-[11px] font-medium tracking-wider uppercase text-[var(--text-secondary)]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Project collaboration, role, or inquiry"
                aria-invalid={Boolean(errors.subject)}
                className="w-full border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
              {errors.subject ? (
                <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                  {errors.subject}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono-code text-[11px] font-medium tracking-wider uppercase text-[var(--text-secondary)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your idea, role, or project..."
                aria-invalid={Boolean(errors.message)}
                className="w-full resize-y border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
              {errors.message ? (
                <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                  {errors.message}
                </p>
              ) : null}
            </div>

            {statusMessage ? (
              <div
                role="status"
                className={`border p-4 text-sm ${
                  statusMessage.type === "success"
                    ? "border-[var(--accent-secondary)] bg-[var(--accent-secondary)]/10 text-[var(--text-primary)]"
                    : "border-[var(--accent-primary)] bg-[var(--bg-pill)] text-[var(--text-primary)]"
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {statusMessage.type === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                  )}
                  <div className="space-y-2">
                    <p>{statusMessage.text}</p>
                    {statusMessage.type === "unconfigured" ? (
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open Email Client ({siteConfig.email})</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <MagneticWrapper strength={0.16}>
                <button
                  type="submit"
                  disabled={submitting}
                  className="editorial-offset-btn inline-flex items-center gap-2 border border-[var(--text-primary)] bg-[var(--text-primary)] px-6 py-3 text-sm font-semibold text-[var(--bg-primary)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </MagneticWrapper>

              <a
                href={mailtoHref}
                className="font-mono-code text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--accent-primary)]"
              >
                Direct mailto ↗
              </a>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
