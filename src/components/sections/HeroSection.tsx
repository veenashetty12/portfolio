"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SocialIcon } from "@/components/ui/SocialIcons";

const HeroLaptopScene = dynamic(
  () =>
    import("@/components/three/HeroLaptopScene").then((m) => m.HeroLaptopScene),
  { ssr: false }
);

export function HeroSection() {
  const runwayRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollProgress(latest);
  });

  // Smooth hero text fade/split as the laptop zooms into Projects
  const textOpacity = Math.max(0, 1 - scrollProgress * 2.2);
  const splitOffset = scrollProgress * 60;

  return (
    <section
      ref={runwayRef}
      id="hero"
      className="relative lg:min-h-[165vh]"
    >
      <div className="sticky top-0 flex min-h-screen items-center overflow-hidden pt-24 pb-16">
        <div
          aria-hidden="true"
          className="cosmic-grid pointer-events-none absolute inset-0 opacity-45"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
          {/* Left: Editorial Identity + Highlighted Name + Signature Line + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{
              opacity: textOpacity,
              transform: `translate3d(0, ${-splitOffset}px, 0)`,
            }}
            className="lg:col-span-6"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#DDE3E8]/15 bg-[#15120F]/90 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span className="font-mono text-xs tracking-wider text-[#DDE3E8]">
                Open to SDE &amp; Full-Stack Roles
              </span>
            </div>

            {/* Highlighted Name + Signature Gold Line */}
            <div>
              <p className="font-display text-4xl font-bold tracking-tight text-[#DDE3E8] sm:text-5xl">
                <span className="text-[#EAAA00]">{PROFILE.name}</span>
              </p>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 0.85,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: "0% 50%" }}
                className="mt-2.5 flex items-center gap-2"
              >
                <span className="h-[2px] w-28 rounded-full bg-gradient-to-r from-[#EAAA00] via-[#EAAA00]/70 to-transparent" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
              </motion.div>
              <p className="mt-2.5 font-mono text-xs tracking-wider text-[#9C948A]">
                {PROFILE.role} · MCA (CGPA 8.7/10)
              </p>
            </div>

            <h1 className="mt-6 font-display text-3xl font-bold leading-[1.15] tracking-tight text-[#DDE3E8] sm:text-5xl">
              I build{" "}
              <span className="font-serif-italic font-normal text-[#EAAA00]">
                intelligent systems
              </span>{" "}
              that work in the{" "}
              <span className="rounded-md bg-[#38BDF8]/15 px-2 py-0.5 text-[#38BDF8]">
                real world.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#9C948A] sm:text-lg">
              Use the{" "}
              <span className="text-[#DDE3E8]">interactive 3D laptop</span> on
              the right to browse projects, skills, and CLI—or scroll down to
              zoom straight into Selected Work.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton href="#projects" variant="primary">
                <span>Explore Selected Work</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                <span>View Resume</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton href="#contact" variant="ghost">
                <Mail className="h-4 w-4" />
                <span>Contact</span>
              </MagneticButton>
            </div>

            {/* Social Links */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor={`${social.name.toUpperCase()} · 1.00`}
                  aria-label={`${social.name} profile`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#DDE3E8]/12 bg-[#15120F]/80 px-3.5 py-1.5 font-mono text-xs text-[#9C948A] transition-colors hover:border-[#EAAA00]/60 hover:text-[#DDE3E8]"
                >
                  <SocialIcon
                    name={social.name}
                    className="h-3.5 w-3.5 text-[#EAAA00]"
                  />
                  <span>{social.name}</span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: Interactive 3D Silver Laptop containing Portfolio OS */}
          <div className="lg:col-span-6">
            <HeroLaptopScene scrollProgress={scrollProgress} />
          </div>
        </div>

        {/* Scroll indicator */}
        <a
          href="#projects"
          aria-label="Scroll to Selected Work"
          style={{ opacity: textOpacity }}
          className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[#9C948A] transition-colors hover:text-[#EAAA00] sm:flex"
        >
          <span className="font-mono text-[10px] tracking-[0.22em] uppercase">
            Scroll
          </span>
          <ArrowDown className="h-4 w-4 animate-bounce text-[#EAAA00]" />
        </a>
      </div>
    </section>
  );
}
