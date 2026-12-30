import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CASE_STUDIES, BRAND_INFO } from "@/data/portfolio";
import { ContactSection } from "@/components/ContactSection";

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find((c) => c.slug === slug);
  if (!study) return { title: `Case Study — ${BRAND_INFO.name}` };
  return {
    title: `${study.title} — ${BRAND_INFO.name}`,
    description: study.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = CASE_STUDIES.find((c) => c.slug === slug);

  if (!study) {
    notFound();
  }

  return (
    <>
      {/* High-Contrast Black Swiss Spec Header */}
      <section className="bg-[var(--bg-contrast)] text-white">
        <div className="mx-auto max-w-5xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to all work
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-xs text-white">
              {study.category}
            </span>
            <span className="font-mono text-xs text-neutral-400">
              {study.client} · {study.year} · {study.duration}
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl sm:leading-[1.08]">
            {study.title}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            {study.tagline}
          </p>

          {/* Metrics Strip */}
          <div className="mt-10 grid gap-6 border-t border-white/15 pt-8 sm:grid-cols-3">
            {study.metrics.map((metric) => (
              <div key={metric.label}>
                <p className="font-mono text-3xl font-semibold tracking-tight text-white">
                  {metric.value}
                </p>
                <p className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-400">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          {/* Stack & Links */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
            <div className="flex flex-wrap gap-2">
              {study.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-xs text-neutral-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3">
              {study.liveUrl && (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition-opacity hover:opacity-85"
                >
                  See it live
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {study.repoUrl && (
                <a
                  href={study.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/10"
                >
                  Repository
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Clean Editorial Narrative Canvas */}
      <article className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-14 px-4 sm:px-6 lg:px-8">
          <section>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
              01 / The Problem
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              Context &amp; Bottleneck
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
              {study.problem}
            </p>
          </section>

          <section className="border-t border-[var(--border-hairline)] pt-12">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
              02 / Architecture &amp; Workflow
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              How It Was Built
            </h2>
            <ol className="mt-6 space-y-4">
              {study.architecture.map((step, idx) => (
                <li
                  key={step}
                  className="flex gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
                >
                  <span className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                    0{idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section className="border-t border-[var(--border-hairline)] pt-12">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
              03 / Measured Impact
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              Results &amp; Outcomes
            </h2>
            <ul className="mt-6 space-y-3">
              {study.results.map((result) => (
                <li
                  key={result}
                  className="flex items-start gap-3 text-base text-[var(--text-primary)]"
                >
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{result}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>

      <ContactSection />
    </>
  );
}
