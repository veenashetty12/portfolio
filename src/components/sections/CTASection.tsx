"use client";

import { ArrowRight, Download, Layers } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function CTASection() {
  return (
    <section aria-label="Call to action" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#3A0F34] bg-[#3A0F34] p-8 text-[#DDE3E8] shadow-[0_24px_70px_-20px_rgba(58,15,52,0.55)] sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#EAAA00]/15 blur-3xl"
          />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#EAAA00]/45 bg-[#240720]/70 px-3 py-1 font-mono text-xs text-[#EAAA00]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#EAAA00]" />
                SDE &amp; Full-Stack Opportunities
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#DDE3E8] sm:text-4xl">
                Looking for an engineer who ships reliable backends and clean
                interfaces?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#DDE3E8]/80">
                Explore the architecture breakdowns, test the interactive CLI, or
                download my resume to start a conversation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#EAAA00] px-5 py-3 text-sm font-bold text-[#3A0F34] shadow-md transition-all hover:brightness-105"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.resumePath}
                download="Veena_M_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DDE3E8]/25 bg-[#240720]/70 px-5 py-3 text-sm font-semibold text-[#DDE3E8] transition-colors hover:border-[#EAAA00]"
              >
                <Download className="h-4 w-4 text-[#EAAA00]" />
                <span>Resume PDF</span>
              </a>
              <a
                href="#engineering-lab"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DDE3E8]/20 px-5 py-3 text-sm font-semibold text-[#DDE3E8]/90 transition-colors hover:border-[#DDE3E8]/50"
              >
                <Layers className="h-4 w-4" />
                <span>Architecture Lab</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
