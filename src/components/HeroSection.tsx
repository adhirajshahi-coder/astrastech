"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Layers, Sparkles, TrendingUp } from "lucide-react";
import { BRAND_INFO } from "@/data/portfolio";

const PILLAR_HIGHLIGHTS = [
  {
    icon: Layers,
    label: "Full-Stack Engineering",
    detail: "Next.js, TypeScript, APIs & SaaS MVPs",
  },
  {
    icon: Sparkles,
    label: "AI & Automation",
    detail: "LLM agents, n8n workflows & CRM ops",
  },
  {
    icon: TrendingUp,
    label: "Digital Marketing",
    detail: "Funnels, technical SEO & attribution",
  },
];

export function HeroSection() {
  return (
    <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-14 sm:px-6 sm:pt-24 sm:pb-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs text-[var(--text-muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {BRAND_INFO.owner} · {BRAND_INFO.role}
          </div>

          <h1 className="text-4xl font-semibold tracking-[-0.035em] text-[var(--text-primary)] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.03]">
            Software, AI workflows &amp; growth systems built to convert.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            I help founders, agencies, and teams ship production full-stack
            products, automate repetitive operations with AI, and turn traffic
            into measurable revenue.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-contrast)] px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-85"
            >
              View Selected Work
              <ArrowDownRight className="h-4 w-4" />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-black"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>

        {/* Swiss 3-Pillar Capability Strip */}
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--border-hairline)] sm:grid-cols-3">
          {PILLAR_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-start gap-3.5 bg-[var(--bg-surface)] p-5 sm:p-6"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                  <Icon className="h-4 w-4 text-[var(--text-primary)]" />
                </div>
                <div>
                  <p className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
