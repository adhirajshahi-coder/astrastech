"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Calendar, Check, Copy, Send } from "lucide-react";
import { BRAND_INFO } from "@/data/portfolio";

export function ContactSection() {
  const [brief, setBrief] = useState("");
  const [pillar, setPillar] = useState("Full-Stack + AI");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!brief.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API fallback
    }
  };

  return (
    <section id="contact" className="bg-[var(--bg-canvas)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Call + Direct Email */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
              Start a Conversation
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
              Choose how you&apos;d like to connect.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              Whether you need a production MVP, an AI workflow, or a
              conversion-focused growth engine, pick the fastest path below.
            </p>

            <div className="mt-8 space-y-4">
              {/* Path 2: Book 15-min call */}
              <a
                href={BRAND_INFO.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-contrast)] p-5 text-white transition-opacity hover:opacity-90"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    <Calendar className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Book a 15-min Discovery Call</p>
                    <p className="text-xs text-neutral-400">
                      Direct calendar slot · No obligation
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Path 3: 1-Click Copy Email */}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex w-full items-center justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 text-left transition-colors hover:border-black"
              >
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    Copy Direct Email
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
                    {BRAND_INFO.email} · {BRAND_INFO.responseSla}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)]">
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </span>
              </button>
            </div>
          </div>

          {/* Right Column: Path 1 — Quick 3-Field Project Brief */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                    Send a Quick Project Brief
                  </h3>
                  <p className="text-xs text-[var(--text-muted)]">
                    Takes 30 seconds · I&apos;ll reply with a clear scope &amp; next steps
                  </p>
                </div>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  01 / BRIEF
                </span>
              </div>

              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[var(--bg-contrast)] text-white">
                    <Check className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 text-lg font-semibold text-[var(--text-primary)]">
                    Brief received — thank you!
                  </h4>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-muted)]">
                    I&apos;ve logged your inquiry for <span className="font-medium text-[var(--text-primary)]">{pillar}</span> and will reply to{" "}
                    <span className="font-mono text-[var(--text-primary)]">{email}</span> within 2 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setBrief("");
                      setEmail("");
                    }}
                    className="mt-6 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-black"
                  >
                    Send another brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="pillar"
                      className="block font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]"
                    >
                      Primary Focus
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {[
                        "Full-Stack + AI",
                        "Full-Stack Web App",
                        "AI & Automation",
                        "Digital Marketing",
                      ].map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setPillar(option)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                            pillar === option
                              ? "bg-[var(--bg-contrast)] text-white"
                              : "border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="brief"
                      className="block font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]"
                    >
                      What are you working on?
                    </label>
                    <textarea
                      id="brief"
                      required
                      rows={3}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="e.g. We need a Next.js SaaS dashboard + AI lead qualification workflow..."
                      className="mt-2 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-neutral-400 focus:border-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]"
                    >
                      Your Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="founder@company.com"
                      className="mt-2 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-neutral-400 focus:border-black focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--bg-contrast)] px-6 py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-85 sm:w-auto"
                  >
                    Send Quick Brief
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
