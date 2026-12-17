"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, Mail, Send, AlertCircle } from "lucide-react";
import { siteContent } from "@/data/content";
import { MagneticWrap, Reveal } from "@/components/MotionPrimitives";

interface FormState {
  name: string;
  email: string;
  message: string;
  website: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      setFeedback("Please fill in your name, email address, and message.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as { message?: string; error?: string };
      if (!response.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ??
          "Thanks for reaching out! Your message has been received."
      );
      setForm({ name: "", email: "", message: "", website: "" });
    } catch {
      setStatus("error");
      setFeedback("Network error while sending message. Please use the email button.");
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 rounded-3xl border border-border-subtle bg-surface p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Intro & Direct Channels */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-secondary">
              {siteContent.contact.eyebrow}
            </p>
            <h2 id="contact-heading" className="text-section-title mt-3 font-semibold text-ink">
              {siteContent.contact.heading}{" "}
              <span className="font-serif italic font-normal gradient-accent-text">
                {siteContent.contact.headingAccent}
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {siteContent.contact.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticWrap>
                <a
                  href={`mailto:${siteContent.contact.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-pill-bg px-4 py-2.5 text-sm font-semibold text-pill-text transition-transform hover:scale-[1.02]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </MagneticWrap>

              <MagneticWrap>
                <a
                  href={siteContent.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-canvas px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-hover"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </MagneticWrap>

              <MagneticWrap>
                <a
                  href={siteContent.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-canvas px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-hover"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </MagneticWrap>
            </div>
          </Reveal>

          {/* Right Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4 rounded-2xl border border-border-subtle bg-canvas p-5 sm:p-7"
            >
              {/* Honeypot field to catch automated spam */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-border-subtle bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-border-strong"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-border-subtle bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-border-strong"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about the internship, research topic, or project..."
                  className="w-full resize-y rounded-xl border border-border-subtle bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-border-strong"
                />
              </div>

              {status !== "idle" && feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                    status === "success"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-ink"
                      : "border-rose-500/35 bg-rose-500/10 text-ink"
                  }`}
                >
                  {status === "success" ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400"
                      aria-hidden="true"
                    />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              <div className="flex items-center justify-between gap-4 pt-1">
                <p className="text-xs text-ink-secondary">
                  Direct email:{" "}
                  <span className="font-medium text-ink">
                    {siteContent.contact.email}
                  </span>
                </p>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center gap-2 rounded-full gradient-accent-bg px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>
                    {status === "submitting" ? "Sending..." : "Send message"}
                  </span>
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
