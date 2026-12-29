"use client";

import { ArrowUpRight, Layers, Mail } from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialIcon } from "@/components/ui/SocialIcons";

export function ContactSection() {
  const linkedIn = SOCIAL_LINKS.find((s) => s.name === "LinkedIn");

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 / Contact"
          title="Get In"
          italicAccent="Touch."
          description="Open to Software Development Engineer, Java Backend, and Full-Stack opportunities. Let's build something reliable together."
          align="center"
        />

        {/* 2x2 Pill CTA Grid */}
        <div className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2">
          <a
            href={`mailto:${PROFILE.email}`}
            data-cursor="EMAIL · 1.00"
            className="glass-panel glass-panel-hover flex items-center justify-between rounded-2xl px-6 py-4 text-left"
          >
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-[#EAAA00]" />
              <div>
                <p className="font-display text-sm font-bold text-[#DDE3E8]">
                  Let&apos;s Work Together
                </p>
                <p className="font-mono text-[11px] text-[#9C948A]">
                  {PROFILE.email}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#9C948A]" />
          </a>

          <a
            href="#projects"
            data-cursor="WORK · 1.00"
            className="glass-panel glass-panel-hover flex items-center justify-between rounded-2xl px-6 py-4 text-left"
          >
            <div className="flex items-center gap-3">
              <Layers className="h-5 w-5 text-sky-400" />
              <div>
                <p className="font-display text-sm font-bold text-[#DDE3E8]">
                  View Projects
                </p>
                <p className="font-mono text-[11px] text-[#9C948A]">
                  BehaviorOS · SalonFlow · RiskGuard
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#9C948A]" />
          </a>

          <a
            href={linkedIn?.href ?? "https://linkedin.com/in/veena-m-b84558392"}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="LINKEDIN · 1.00"
            className="glass-panel glass-panel-hover flex items-center justify-between rounded-2xl px-6 py-4 text-left"
          >
            <div className="flex items-center gap-3">
              <SocialIcon name="LinkedIn" className="h-5 w-5 text-[#EAAA00]" />
              <div>
                <p className="font-display text-sm font-bold text-[#DDE3E8]">
                  Connect on LinkedIn
                </p>
                <p className="font-mono text-[11px] text-[#9C948A]">
                  veena-m-b84558392
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#9C948A]" />
          </a>

          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="PDF · 1.00"
            className="flex items-center justify-between rounded-2xl border border-[#DDE3E8] bg-[#DDE3E8] px-6 py-4 text-left text-[#0D0B09] transition-colors hover:border-[#EAAA00] hover:bg-[#EAAA00]"
          >
            <div>
              <p className="font-display text-sm font-bold">View Resume</p>
              <p className="font-mono text-[11px] text-[#0D0B09]/75">
                PDF · MCA (8.7/10)
              </p>
            </div>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
