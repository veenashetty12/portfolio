"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const sectionIds = NAV_ITEMS.map((item) => item.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4">
      <nav
        aria-label="Primary navigation"
        className={`flex w-full max-w-3xl items-center justify-between rounded-full px-3 py-2 transition-all duration-300 ${
          scrolled
            ? "border border-[#DDE3E8]/15 bg-[#15120F]/90 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            : "border border-[#DDE3E8]/10 bg-[#15120F]/75 backdrop-blur-md"
        }`}
      >
        <a
          href="#hero"
          data-cursor="HOME · 1.00"
          className="inline-flex items-center gap-2 rounded-full px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-[#DDE3E8] transition-colors hover:text-[#EAAA00]"
        >
          <span>{"{ VM }"}</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeId === id;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-[#DDE3E8]/10 text-[#EAAA00]"
                      : "text-[#9C948A] hover:text-[#DDE3E8]"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="PDF · 1.00"
            className="hidden items-center gap-1 rounded-full bg-[#DDE3E8] px-4 py-1.5 font-mono text-xs font-semibold text-[#0D0B09] transition-all hover:bg-[#EAAA00] sm:inline-flex"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DDE3E8]/15 text-[#DDE3E8] md:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="absolute inset-x-4 top-16 rounded-2xl border border-[#DDE3E8]/15 bg-[#15120F]/95 p-4 shadow-2xl backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm text-[#DDE3E8] transition-colors hover:bg-[#DDE3E8]/10 hover:text-[#EAAA00]"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-between rounded-xl bg-[#DDE3E8] px-3 py-2.5 font-mono text-xs font-semibold text-[#0D0B09]"
              >
                <span>Resume</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
