"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio";
import { SocialIcon } from "@/components/ui/SocialIcons";

export function Footer() {
  const [localTime, setLocalTime] = useState("GMT+5:30");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setLocalTime(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#DDE3E8]/10 bg-[#0D0B09] py-12 text-[#DDE3E8]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 text-center sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={scrollToTop}
          data-cursor="TOP · 1.00"
          aria-label="Back to top"
          className="inline-flex items-center gap-2 rounded-full border border-[#DDE3E8]/15 bg-[#15120F] px-4 py-2 font-mono text-xs font-bold text-[#DDE3E8] transition-colors hover:border-[#EAAA00] hover:text-[#EAAA00]"
        >
          <span>{"{ VM }"}</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#DDE3E8]/10 bg-[#15120F] px-3.5 py-1 font-mono text-[11px] text-[#9C948A]">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <span>Available for SDE &amp; Full-Stack Roles</span>
        </div>

        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DDE3E8]/15 bg-[#15120F] text-[#9C948A] transition-colors hover:border-[#EAAA00] hover:text-[#EAAA00]"
            >
              <SocialIcon name={social.name} className="h-4 w-4" />
            </a>
          ))}
        </div>

        <p className="font-mono text-xs text-[#9C948A]">
          Built with Next.js · Three.js · Framer Motion · TypeScript
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-[11px] text-[#9C948A]/75">
          <span>© 2026 {PROFILE.name}</span>
          <span>·</span>
          <span>{PROFILE.location}</span>
          <span>·</span>
          <span>{localTime}</span>
        </div>
      </div>
    </footer>
  );
}
