"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  Send,
  X,
} from "lucide-react";
import { siteContent } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";
import { GlowCard } from "@/components/ui/spotlight-card";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

interface FormState {
  name: string;
  email: string;
  message: string;
  website: string;
}

interface CallFormState {
  name: string;
  email: string;
  callerPhone: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}

const QUICK_SLOTS = ["11:00", "15:00", "18:30", "20:00"];

export function ContactSection() {
  const prefersReduced = usePrefersReducedMotion();
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "fallback" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [mailtoFallback, setMailtoFallback] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const [callOpen, setCallOpen] = useState(false);
  const [callForm, setCallForm] = useState<CallFormState>({
    name: "",
    email: "",
    callerPhone: "",
    preferredDate: "",
    preferredTime: "18:30",
    notes: "",
  });
  const [callStatus, setCallStatus] = useState<"idle" | "submitting" | "success" | "fallback" | "error">("idle");
  const [callFeedback, setCallFeedback] = useState("");
  const [callMailto, setCallMailto] = useState<string | null>(null);
  const callResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (callResetTimerRef.current) clearTimeout(callResetTimerRef.current);
    };
  }, []);

  const closeCallView = () => {
    if (callResetTimerRef.current) {
      clearTimeout(callResetTimerRef.current);
      callResetTimerRef.current = null;
    }
    setCallOpen(false);
    setCallStatus("idle");
    setCallFeedback("");
    setCallMailto(null);
  };

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const custom = e as CustomEvent<{ message?: string }>;
      const msg = custom.detail?.message;
      if (msg) {
        setForm((prev) => ({ ...prev, message: msg }));
        setTimeout(() => {
          messageRef.current?.focus();
        }, 350);
      }
    };

    window.addEventListener("portfolio:prefill-contact", onPrefill);
    return () => window.removeEventListener("portfolio:prefill-contact", onPrefill);
  }, []);

  const applyStarter = (starter: string) => {
    const prompts: Record<string, string> = {
      "Job Opportunity":
        "Hi Shashank, I'm reaching out regarding a full-time or entry-level AI/ML job opportunity.",
      "AI/ML Internship":
        "Hi Shashank, we have an AI/ML internship opportunity and would love to connect.",
      "Interview Invitation":
        "Hi Shashank, we'd like to invite you for an interview—please share your availability.",
      "Freelance Opportunity":
        "Hi Shashank, I'd love to discuss a freelance AI, ML, or software development project with you.",
      "Project Collaboration":
        "Hi Shashank, I'd like to collaborate with you on an AI/ML or engineering project.",
      "Startup Collaboration":
        "Hi Shashank, we're building an early-stage product and would love to explore collaborating with you.",
      "Technical Discussion":
        "Hi Shashank, I'd enjoy having a technical discussion around LLMs, RAG, AI agents, or ML systems.",
      "General Inquiry":
        "Hi Shashank, I'm reaching out with a general inquiry and would love to connect.",
    };
    setForm((prev) => ({
      ...prev,
      message: prompts[starter] ?? `Hi Shashank, reaching out regarding ${starter}.`,
    }));
    messageRef.current?.focus();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteContent.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  const buildMessageMailto = () => {
    const subject = `Portfolio Inquiry from ${form.name.trim() || "Visitor"}`;
    const body = `Name: ${form.name.trim() || "-"}\nReply-to Email: ${form.email.trim() || "-"}\n\nMessage:\n${form.message.trim() || "-"}`;
    return `mailto:${siteContent.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const submitViaFormSubmit = async (
    payload: Record<string, string>,
    onLateFallback?: (res: { needsActivation?: boolean; message?: string }) => void,
  ): Promise<{
    ok: boolean;
    pending?: boolean;
    needsActivation?: boolean;
    message?: string;
  }> => {
    type FormSubmitResult = {
      ok: boolean;
      needsActivation?: boolean;
      message?: string;
    };

    const requestPromise: Promise<FormSubmitResult> = fetch(siteContent.contact.formsubmitEndpoint, {
      method: "POST",
      keepalive: true,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        ...payload,
        _captcha: "false",
        _template: "table",
      }),
    })
      .then(async (response): Promise<FormSubmitResult> => {
        const result = (await response.json().catch(() => ({}))) as {
          success?: boolean | string;
          message?: string;
        };
        const succeeded =
          response.ok && (result.success === true || result.success === "true");
        if (succeeded) {
          return { ok: true, message: result.message };
        }
        const msg = result.message ?? "";
        return {
          ok: false,
          needsActivation: /activat/i.test(msg),
          message: msg || undefined,
        };
      })
      .catch((): FormSubmitResult => ({ ok: false }));

    let settledEarly = false;
    const raceResult = await Promise.race([
      requestPromise.then((res) => {
        settledEarly = true;
        return res;
      }),
      new Promise<{ ok: true; pending: true }>((resolve) =>
        setTimeout(() => resolve({ ok: true, pending: true }), 3000),
      ),
    ]);

    if (!settledEarly && onLateFallback) {
      void requestPromise.then((res) => {
        if (!res.ok) {
          onLateFallback(res);
        }
      });
    }

    return raceResult;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback("");
    setMailtoFallback(null);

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
      const endpoint = siteContent.contact.formspreeEndpoint || "/api/contact";
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ ...form, requestType: "message" }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        message?: string;
        error?: string;
        deliveredVia?: string;
        mailtoUrl?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      if (data.deliveredVia === "mailto_fallback") {
        const senderName = form.name.trim();
        const fallbackUrl = data.mailtoUrl ?? buildMessageMailto();
        const fsResult = await submitViaFormSubmit(
          {
            name: senderName,
            email: form.email.trim(),
            message: form.message.trim(),
            _subject: `Portfolio Inquiry from ${senderName}`,
            _replyto: form.email.trim(),
            _honey: form.website,
          },
          (lateRes) => {
            setStatus("fallback");
            setFeedback(
              lateRes.needsActivation
                ? `FormSubmit activation required: check ${siteContent.contact.email} and click "Activate Form" once, or use Open in Email App below.`
                : lateRes.message ||
                    "Delivery could not be confirmed automatically. Click Open in Email App below to send."
            );
            setMailtoFallback(fallbackUrl);
          },
        );

        if (!fsResult.ok) {
          setStatus("fallback");
          setFeedback(
            fsResult.needsActivation
              ? `FormSubmit activation required: check ${siteContent.contact.email} and click "Activate Form" once, or use Open in Email App below.`
              : fsResult.message ||
                  "Could not send directly right now. Click Open in Email App below to send."
          );
          setMailtoFallback(fallbackUrl);
          return;
        }

        setStatus("success");
        setFeedback(
          fsResult.pending
            ? `Thanks, ${senderName}. Your message has been submitted and is on its way to ${siteContent.contact.email}.`
            : `Thanks, ${senderName}. Your message has been sent directly to ${siteContent.contact.email}.`
        );
        setForm({ name: "", email: "", message: "", website: "" });
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ?? "Thanks for reaching out! Your message has been sent."
      );
      setForm({ name: "", email: "", message: "", website: "" });
    } catch {
      setStatus("error");
      setFeedback("Network error while sending message. Please use the email channel.");
      setMailtoFallback(buildMessageMailto());
    }
  };

  const buildCallMailto = () => {
    const subject = `Call Request from ${callForm.name || "Visitor"} (${callForm.preferredDate || "TBD"} · ${callForm.preferredTime || "TBD"} IST)`;
    const body = [
      `Hi Shashank,`,
      ``,
      `I'd like to schedule a call with you:`,
      `Name: ${callForm.name || "-"}`,
      `Reply-to Email: ${callForm.email || "-"}`,
      callForm.callerPhone ? `Phone: ${callForm.callerPhone}` : null,
      `Preferred Date: ${callForm.preferredDate || "-"}`,
      `Preferred Time: ${callForm.preferredTime || "-"} IST`,
      callForm.notes ? `Topic / Notes: ${callForm.notes}` : null,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");
    return `mailto:${siteContent.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCallSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCallFeedback("");
    setCallMailto(null);

    if (
      !callForm.name.trim() ||
      !callForm.email.trim() ||
      !callForm.preferredDate ||
      !callForm.preferredTime
    ) {
      setCallStatus("error");
      setCallFeedback("Please enter your name, email, preferred date, and time.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(callForm.email.trim())) {
      setCallStatus("error");
      setCallFeedback("Please enter a valid email address so Shashank can reply.");
      return;
    }

    setCallStatus("submitting");
    try {
      const endpoint = siteContent.contact.formspreeEndpoint || "/api/contact";
      const payload = endpoint.includes("formspree")
        ? {
            name: callForm.name,
            email: callForm.email,
            subject: `Call Request (${callForm.preferredDate} · ${callForm.preferredTime} IST)`,
            message: [
              `Preferred Date: ${callForm.preferredDate}`,
              `Preferred Time: ${callForm.preferredTime} IST`,
              callForm.callerPhone ? `Phone: ${callForm.callerPhone}` : null,
              callForm.notes ? `Notes: ${callForm.notes}` : null,
            ]
              .filter(Boolean)
              .join("\n"),
          }
        : {
            requestType: "call_request",
            name: callForm.name,
            email: callForm.email,
            callerPhone: callForm.callerPhone,
            preferredDate: callForm.preferredDate,
            preferredTime: callForm.preferredTime,
            message: callForm.notes,
          };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => ({}))) as {
        message?: string;
        error?: string;
        deliveredVia?: string;
        mailtoUrl?: string;
      };

      if (!response.ok) {
        setCallStatus("error");
        setCallFeedback(data.error ?? "Unable to submit call request.");
        return;
      }

      if (data.deliveredVia === "mailto_fallback") {
        const callerName = callForm.name.trim();
        const prefDate = callForm.preferredDate;
        const prefTime = callForm.preferredTime;
        const fallbackUrl = data.mailtoUrl ?? buildCallMailto();
        const fsResult = await submitViaFormSubmit(
          {
            requestType: "Call Request",
            name: callerName,
            email: callForm.email.trim(),
            phone: callForm.callerPhone.trim() || "Not provided",
            preferredDate: prefDate,
            preferredTimeIST: `${prefTime} IST`,
            notes: callForm.notes.trim() || "None",
            _subject: `Call Request from ${callerName} (${prefDate} · ${prefTime} IST)`,
            _replyto: callForm.email.trim(),
            _honey: "",
          },
          (lateRes) => {
            if (callResetTimerRef.current) {
              clearTimeout(callResetTimerRef.current);
              callResetTimerRef.current = null;
            }
            setCallOpen(true);
            setCallStatus("fallback");
            setCallFeedback(
              lateRes.needsActivation
                ? `FormSubmit activation required: check ${siteContent.contact.email} and click "Activate Form" once, or use Open in Email App below.`
                : lateRes.message ||
                    `Call details ready for ${prefDate} at ${prefTime} IST. Click Open in Email App below to send.`
            );
            setCallMailto(fallbackUrl);
          },
        );

        if (!fsResult.ok) {
          setCallStatus("fallback");
          setCallFeedback(
            fsResult.needsActivation
              ? `FormSubmit activation required: check ${siteContent.contact.email} and click "Activate Form" once, or use Open in Email App below.`
              : fsResult.message ||
                  `Call details ready for ${prefDate} at ${prefTime} IST. Click Open in Email App below to send.`
          );
          setCallMailto(fallbackUrl);
          return;
        }

        setCallStatus("success");
        setCallFeedback(
          fsResult.pending
            ? `Call request submitted for ${prefDate} at ${prefTime} IST — on its way to ${siteContent.contact.email}.`
            : `Call request sent to ${siteContent.contact.email} for ${prefDate} at ${prefTime} IST.`
        );
      } else {
        setCallStatus("success");
        setCallFeedback(
          data.message ??
            `Call request sent for ${callForm.preferredDate} at ${callForm.preferredTime} IST.`
        );
      }
      setCallMailto(null);
      setCallForm({
        name: "",
        email: "",
        callerPhone: "",
        preferredDate: "",
        preferredTime: "18:30",
        notes: "",
      });
      if (callResetTimerRef.current) clearTimeout(callResetTimerRef.current);
      callResetTimerRef.current = setTimeout(() => {
        setCallOpen(false);
        setCallStatus("idle");
        setCallFeedback("");
      }, 1400);
    } catch {
      setCallStatus("error");
      setCallFeedback("Network error. Use the Open in Email App button below.");
      setCallMailto(buildCallMailto());
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-white/10 bg-black py-12 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#ff6a1a]">
            {siteContent.contact.eyebrow}
          </p>
          <h2 id="contact-heading" className="text-section-title mt-3 font-semibold text-white">
            {siteContent.contact.heading}{" "}
            <span className="font-serif italic font-normal gradient-accent-text">
              {siteContent.contact.headingAccent}
            </span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[#9a9896] sm:text-base">
            {siteContent.contact.description}
          </p>
        </Reveal>

        {/* Two equal-height side-by-side GlowCards matching About section */}
        <div className="mt-8 grid gap-6 sm:mt-10 lg:grid-cols-2 lg:items-stretch">
          {/* Left Card: Direct Message Form (#ff6a1a top shimmer) */}
          <Reveal className="flex min-w-0 flex-col">
            <GlowCard
              customSize
              glowColor="yellow"
              className="flex h-full w-full min-w-0 flex-col overflow-hidden rounded-3xl backdrop-blur-md"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-3xl bg-gradient-to-r from-transparent via-[#ff6a1a] to-transparent"
              />
              <div className="relative z-10 flex flex-1 flex-col p-5 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-semibold text-white">Direct Message</h3>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span>{siteContent.contact.badgeText}</span>
                </span>
              </div>

              {/* Topic Starters */}
              <div className="mt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9a9896]">
                  Topic starters
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {siteContent.contact.topicStarters.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => applyStarter(topic)}
                      className="rounded-full border border-white/10 bg-[#121318] px-3 py-1.5 font-mono text-[11px] text-white/85 transition-colors hover:border-[#ff6a1a]/60 hover:text-white"
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-1 flex-col space-y-4">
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
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9a9896]"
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
                      className="w-full rounded-xl border border-white/10 bg-[#121318] px-4 py-3 text-sm text-white placeholder:text-[#9a9896]/60 focus:border-[#ff6a1a] focus:outline-none focus:ring-2 focus:ring-[#ff6a1a]/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9a9896]"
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
                      className="w-full rounded-xl border border-white/10 bg-[#121318] px-4 py-3 text-sm text-white placeholder:text-[#9a9896]/60 focus:border-[#ff6a1a] focus:outline-none focus:ring-2 focus:ring-[#ff6a1a]/25"
                    />
                  </div>
                </div>

                <div className="flex-1">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9a9896]"
                  >
                    Message
                  </label>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about the internship, research topic, or ML project..."
                    className="w-full resize-y rounded-xl border border-white/10 bg-[#121318] px-4 py-3 text-sm text-white placeholder:text-[#9a9896]/60 focus:border-[#ff6a1a] focus:outline-none focus:ring-2 focus:ring-[#ff6a1a]/25"
                  />
                </div>

                {status !== "idle" && feedback && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`space-y-2 rounded-xl border px-4 py-3 text-sm ${
                      status === "success"
                        ? "border-emerald-500/35 bg-emerald-500/10 text-white"
                        : status === "fallback"
                          ? "border-amber-500/40 bg-amber-500/10 text-white"
                          : "border-rose-500/35 bg-rose-500/10 text-white"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {status === "success" ? (
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertCircle
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            status === "fallback" ? "text-amber-400" : "text-rose-400"
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      <span>{feedback}</span>
                    </div>
                    {mailtoFallback && (
                      <a
                        href={mailtoFallback}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-3 py-1 font-mono text-xs text-[#ff6a1a] hover:border-[#ff6a1a]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                    )}
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full gradient-accent-bg px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(255,106,26,0.28)] transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span>
                      {status === "submitting" ? "Sending..." : "Send message"}
                    </span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
              </div>
            </GlowCard>
          </Reveal>

          {/* Right Card: Direct Channels (#ff2a85 top shimmer) */}
          <Reveal delay={0.08} className="flex min-w-0 flex-col">
            <GlowCard
              customSize
              glowColor="yellow"
              className="flex h-full w-full min-w-0 flex-col overflow-hidden rounded-3xl backdrop-blur-md"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-3xl bg-gradient-to-r from-transparent via-[#ff2a85] to-transparent"
              />
              <div className="relative z-10 flex flex-1 flex-col p-5 sm:p-8">
                {!callOpen ? (
                  <div
                    key="direct-channels"
                    className={`flex flex-1 flex-col justify-between ${prefersReduced ? "" : "animate-panel-enter"}`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9a9896]">
                            Direct Channels
                          </p>
                          <p className="mt-1 text-xs text-[#9a9896]/80">
                            Prefer reaching out directly? Pick a channel below.
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121318] px-4 py-2 font-mono text-xs font-medium text-white transition-colors hover:border-[#ff2a85]/60"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                              <span className="text-emerald-300">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5 text-[#ff2a85]" aria-hidden="true" />
                              <span>Copy email</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* 4 Horizontal Direct Channel Rows */}
                      <div className="mt-6 flex flex-col gap-3">
                        {/* LinkedIn */}
                        <a
                          href={siteContent.contact.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex min-w-0 items-center justify-between gap-2.5 rounded-2xl border border-white/10 bg-[#050507] px-3.5 py-3.5 transition-all hover:border-white/25 hover:bg-[#0f1016] sm:gap-3 sm:px-4"
                        >
                          <span className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-md">
                              <Image
                                src="/logos/linkedin.png"
                                alt="LinkedIn"
                                width={28}
                                height={28}
                                className="h-full w-full object-contain"
                              />
                            </span>
                            <span className="text-sm font-semibold text-white">LinkedIn</span>
                          </span>
                          <span className="flex min-w-0 flex-1 items-center justify-end gap-1.5 font-mono text-[11px] text-[#9a9896] transition-colors group-hover:text-white sm:gap-2 sm:text-xs">
                            <span className="truncate">/in/shashank-gupta03</span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" aria-hidden="true" />
                          </span>
                        </a>

                        {/* GitHub */}
                        <a
                          href={siteContent.contact.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex min-w-0 items-center justify-between gap-2.5 rounded-2xl border border-white/10 bg-[#050507] px-3.5 py-3.5 transition-all hover:border-white/25 hover:bg-[#0f1016] sm:gap-3 sm:px-4"
                        >
                          <span className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full">
                              <Image
                                src="/logos/github.png"
                                alt="GitHub"
                                width={28}
                                height={28}
                                className="h-full w-full object-contain"
                              />
                            </span>
                            <span className="text-sm font-semibold text-white">GitHub</span>
                          </span>
                          <span className="flex min-w-0 flex-1 items-center justify-end gap-1.5 font-mono text-[11px] text-[#9a9896] transition-colors group-hover:text-white sm:gap-2 sm:text-xs">
                            <span className="truncate">@{siteContent.contact.githubUsername}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" aria-hidden="true" />
                          </span>
                        </a>

                        {/* Email */}
                        <a
                          href={`mailto:${siteContent.contact.email}`}
                          className="group flex min-w-0 items-center justify-between gap-2.5 rounded-2xl border border-white/10 bg-[#050507] px-3.5 py-3.5 transition-all hover:border-white/25 hover:bg-[#0f1016] sm:gap-3 sm:px-4"
                        >
                          <span className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center">
                              <Image
                                src="/logos/gmail.png"
                                alt="Email"
                                width={28}
                                height={28}
                                className="h-full w-full object-contain"
                              />
                            </span>
                            <span className="text-sm font-semibold text-white">Email</span>
                          </span>
                          <span className="flex min-w-0 flex-1 items-center justify-end gap-1.5 font-mono text-[11px] text-[#9a9896] transition-colors group-hover:text-white sm:gap-2 sm:text-xs">
                            <span className="truncate">{siteContent.contact.email}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" aria-hidden="true" />
                          </span>
                        </a>

                        {/* Phone: Swaps entire card in-place to Schedule a Call Request */}
                        <button
                          type="button"
                          aria-expanded={callOpen}
                          onClick={() => setCallOpen(true)}
                          className="group flex w-full min-w-0 items-center justify-between gap-2.5 rounded-2xl border border-white/10 bg-[#050507] px-3.5 py-3.5 text-left transition-all hover:border-[#ff2a85]/50 hover:bg-[#0f1016] sm:gap-3 sm:px-4"
                        >
                          <span className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-md">
                              <Image
                                src="/logos/phone.png"
                                alt="Phone"
                                width={28}
                                height={28}
                                className="h-full w-full object-contain"
                              />
                            </span>
                            <span className="text-sm font-semibold text-white">Phone</span>
                          </span>
                          <span className="flex min-w-0 flex-1 items-center justify-end gap-1.5 font-mono text-[11px] text-[#9a9896] transition-colors group-hover:text-white sm:gap-2 sm:text-xs">
                            <span className="truncate">
                              Request a call<span className="hidden sm:inline"> · Pick date &amp; time</span>
                            </span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                              aria-hidden="true"
                            />
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form
                    key="call-scheduler"
                    onSubmit={handleCallSubmit}
                    noValidate
                    className={`flex flex-1 flex-col justify-between space-y-4 ${prefersReduced ? "" : "animate-panel-enter"}`}
                  >
                    <div className="space-y-3.5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#ff2a85]">
                            Schedule a Call Request
                          </p>
                          <p className="mt-1 text-xs text-[#9a9896]/80">
                            Pick a convenient date and time (IST).
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={closeCallView}
                          aria-label="Cancel and return to direct channels"
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#121318] text-[#9a9896] transition-colors hover:border-white/25 hover:text-white"
                        >
                          <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="call-name"
                            className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-[#9a9896]"
                          >
                            Your Name
                          </label>
                          <input
                            id="call-name"
                            type="text"
                            required
                            value={callForm.name}
                            onChange={(e) => setCallForm({ ...callForm, name: e.target.value })}
                            placeholder="Name"
                            className="w-full rounded-xl border border-white/10 bg-[#121318] px-3 py-2 text-xs text-white placeholder:text-[#9a9896]/60 focus:border-[#ff2a85] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="call-email"
                            className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-[#9a9896]"
                          >
                            Your Email (for reply)
                          </label>
                          <input
                            id="call-email"
                            type="email"
                            required
                            value={callForm.email}
                            onChange={(e) => setCallForm({ ...callForm, email: e.target.value })}
                            placeholder="you@example.com"
                            className="w-full rounded-xl border border-white/10 bg-[#121318] px-3 py-2 text-xs text-white placeholder:text-[#9a9896]/60 focus:border-[#ff2a85] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="call-date"
                            className="mb-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#9a9896]"
                          >
                            <Calendar className="h-3 w-3 text-[#ff2a85]" aria-hidden="true" />
                            <span>Preferred Date</span>
                          </label>
                          <input
                            id="call-date"
                            type="date"
                            required
                            value={callForm.preferredDate}
                            onChange={(e) =>
                              setCallForm({ ...callForm, preferredDate: e.target.value })
                            }
                            className="w-full rounded-xl border border-white/10 bg-[#121318] px-3 py-2 text-xs text-white [color-scheme:dark] focus:border-[#ff2a85] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="call-time"
                            className="mb-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#9a9896]"
                          >
                            <Clock className="h-3 w-3 text-[#ff2a85]" aria-hidden="true" />
                            <span>Time (IST)</span>
                          </label>
                          <input
                            id="call-time"
                            type="time"
                            required
                            value={callForm.preferredTime}
                            onChange={(e) =>
                              setCallForm({ ...callForm, preferredTime: e.target.value })
                            }
                            className="w-full rounded-xl border border-white/10 bg-[#121318] px-3 py-2 text-xs text-white [color-scheme:dark] focus:border-[#ff2a85] focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Quick IST Slot Pills */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-[10px] text-[#9a9896]">Quick IST:</span>
                        {QUICK_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setCallForm({ ...callForm, preferredTime: slot })}
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] transition-colors ${
                              callForm.preferredTime === slot
                                ? "border-[#ff2a85]/70 bg-[#ff2a85]/15 text-white"
                                : "border-white/10 bg-[#121318] text-[#9a9896] hover:text-white"
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <input
                          type="tel"
                          aria-label="Your phone number (optional)"
                          value={callForm.callerPhone}
                          onChange={(e) =>
                            setCallForm({ ...callForm, callerPhone: e.target.value })
                          }
                          placeholder="Your phone / WhatsApp (optional)"
                          className="w-full rounded-xl border border-white/10 bg-[#121318] px-3 py-2 text-xs text-white placeholder:text-[#9a9896]/60 focus:border-[#ff2a85] focus:outline-none"
                        />
                        <input
                          type="text"
                          aria-label="Call topic (optional)"
                          value={callForm.notes}
                          onChange={(e) => setCallForm({ ...callForm, notes: e.target.value })}
                          placeholder="Call topic (optional)"
                          className="w-full rounded-xl border border-white/10 bg-[#121318] px-3 py-2 text-xs text-white placeholder:text-[#9a9896]/60 focus:border-[#ff2a85] focus:outline-none"
                        />
                      </div>

                      {callStatus !== "idle" && callFeedback && (
                        <div
                          role="status"
                          aria-live="polite"
                          className={`space-y-2 rounded-xl border px-3 py-2.5 text-xs ${
                            callStatus === "success"
                              ? "border-emerald-500/35 bg-emerald-500/10 text-white"
                              : callStatus === "fallback"
                                ? "border-amber-500/40 bg-amber-500/10 text-white"
                                : "border-rose-500/35 bg-rose-500/10 text-white"
                          }`}
                        >
                          <p>{callFeedback}</p>
                          {callMailto && (
                            <a
                              href={callMailto}
                              onClick={closeCallView}
                              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-3 py-1 font-mono text-[11px] text-[#ff2a85] hover:border-[#ff2a85]"
                            >
                              <Mail className="h-3 w-3" aria-hidden="true" />
                              <span>Open in Email App</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      <button
                        type="submit"
                        disabled={callStatus === "submitting"}
                        className="inline-flex min-w-[140px] flex-1 items-center justify-center gap-1.5 rounded-full gradient-accent-bg px-4 py-2.5 text-xs font-semibold text-white transition-transform hover:scale-[1.01] disabled:opacity-60"
                      >
                        <span>
                          {callStatus === "submitting" ? "Sending..." : "Send call request"}
                        </span>
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <a
                        href={buildCallMailto()}
                        onClick={closeCallView}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-[#121318] px-4 py-2.5 font-mono text-[11px] text-white/90 hover:border-white/30"
                      >
                        <Mail className="h-3.5 w-3.5 text-[#ff2a85]" aria-hidden="true" />
                        <span>Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={closeCallView}
                        className="inline-flex items-center justify-center rounded-full border border-white/10 bg-transparent px-4 py-2.5 font-mono text-[11px] text-[#9a9896] transition-colors hover:border-white/25 hover:text-white"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </GlowCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
