"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Copy, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { BRAND_INFO } from "@/data/portfolio";

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard is unavailable
    }
  };

  return (
    <footer className="bg-[var(--bg-contrast)] text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="overflow-hidden rounded-lg bg-white p-0.5">
                <Image
                  src="/logo.png"
                  alt={`${BRAND_INFO.name} logo`}
                  width={32}
                  height={32}
                  className="h-8 w-8 object-contain"
                />
              </div>
              <span className="text-base font-semibold tracking-tight">
                {BRAND_INFO.name}
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-400">
              {BRAND_INFO.owner} — Independent builder shipping full-stack web
              software, AI automation pipelines, and measurable growth systems.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 font-mono text-xs text-white transition-colors hover:bg-white/10"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied {BRAND_INFO.email}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-neutral-400" />
                    {BRAND_INFO.email}
                  </>
                )}
              </button>
              <span className="font-mono text-xs text-neutral-400">
                {BRAND_INFO.responseSla}
              </span>
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-white transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
              Connect
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
              {BRAND_INFO.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-neutral-500" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BRAND_INFO.name}. All rights reserved.
          </p>
          <p className="font-mono">{BRAND_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
