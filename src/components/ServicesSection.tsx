import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { SERVICE_PILLARS } from "@/data/portfolio";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
            3-Pillar Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
            End-to-end execution from code to conversion.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Hire me for a single focused sprint or combine all three pillars to
            launch, automate, and scale your product under one roof.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {SERVICE_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                    {pillar.number}
                  </span>
                  <span className="rounded-full bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                    {pillar.category}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {pillar.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[var(--border-hairline)] pt-5">
                  {pillar.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-primary)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-[var(--border-hairline)] pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {pillar.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <Link
                  href="/#contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] hover:underline"
                >
                  Discuss {pillar.category}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
