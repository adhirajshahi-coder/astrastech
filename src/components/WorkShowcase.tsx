"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { CASE_STUDIES, type PillarCategory } from "@/data/portfolio";

type FilterOption = "All" | PillarCategory;

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "Full-Stack",
  "AI & Automation",
  "Digital Marketing",
];

interface WorkShowcaseProps {
  showViewToggle?: boolean;
  heading?: string;
}

export function WorkShowcase({
  showViewToggle = false,
  heading = "Selected Case Studies",
}: WorkShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filtered =
    activeFilter === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === activeFilter);

  const countFor = (opt: FilterOption) =>
    opt === "All"
      ? CASE_STUDIES.length
      : CASE_STUDIES.filter((c) => c.category === opt).length;

  return (
    <section
      id="work"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
              Proof of Work
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
              {heading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Category Filter Pills with Superscript Counts */}
            <div className="flex flex-wrap gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1">
              {FILTER_OPTIONS.map((opt) => {
                const active = activeFilter === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setActiveFilter(opt)}
                    className={`inline-flex items-baseline gap-1 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                      active
                        ? "bg-[var(--bg-contrast)] text-white"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span>{opt}</span>
                    <span className="font-mono text-[10px] opacity-70">
                      {countFor(opt)}
                    </span>
                  </button>
                );
              })}
            </div>

            {showViewToggle && (
              <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                  className={`rounded-full p-1.5 ${
                    viewMode === "grid"
                      ? "bg-[var(--bg-canvas)] text-[var(--text-primary)] shadow-xs"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  aria-label="List view"
                  className={`rounded-full p-1.5 ${
                    viewMode === "list"
                      ? "bg-[var(--bg-canvas)] text-[var(--text-primary)] shadow-xs"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Case Study Cards */}
        <div
          className={
            viewMode === "list"
              ? "mt-10 flex flex-col divide-y divide-[var(--border-hairline)] rounded-2xl border border-[var(--border-hairline)]"
              : "mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          }
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((study) => (
              <motion.article
                key={study.slug}
                layout="position"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className={
                  viewMode === "list"
                    ? "group bg-[var(--bg-canvas)] p-6 transition-colors hover:bg-[var(--bg-surface)]"
                    : "group flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition-all hover:border-black hover:bg-[var(--bg-canvas)]"
                }
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--text-primary)]">
                      {study.category}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {study.year} · {study.duration}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                    <Link
                      href={`/work/${study.slug}`}
                      className="inline-flex items-start gap-1.5 hover:underline"
                    >
                      <span>{study.title}</span>
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {study.summary}
                  </p>

                  {/* Business Metrics */}
                  <div className="mt-6 grid grid-cols-3 gap-2 border-y border-[var(--border-hairline)] py-3.5">
                    {study.metrics.map((m) => (
                      <div key={m.label}>
                        <p className="font-mono text-base font-semibold text-[var(--text-primary)]">
                          {m.value}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {study.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)] border border-[var(--border-hairline)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/work/${study.slug}`}
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-[var(--text-primary)] transition-transform group-hover:translate-x-0.5"
                  >
                    Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {!showViewToggle && (
          <div className="mt-10 flex justify-end">
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--text-primary)] underline underline-offset-4 hover:opacity-70"
            >
              Browse all case studies ({CASE_STUDIES.length})
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
