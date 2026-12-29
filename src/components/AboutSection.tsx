"use client";

import React, { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import TerminalBlock from "./TerminalBlock";
import ScrollScrambleText from "./ScrollScrambleText";
import { ACHIEVEMENTS, CERTIFICATES } from "../lib/data";
import { MOTION_FAILED_EVENT } from "../lib/motionEvents";
import {
  IMMERSIVE_SCROLL_MEDIA_QUERY,
  TOUCH_MEDIA_QUERY,
} from "../lib/mediaQueries";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Bio paragraphs — JSX fragments so specific words can be bolded
// while BioWords still splits the rest at the word level.
const BIO_PARAGRAPHS = [
  <>
    I&apos;m an MCA student at Vidyavardhaka College of Engineering, Mysuru (CGPA 8.7/10) who builds
    real products, not just coursework. My focus areas are <strong>full-stack systems</strong>,{" "}
    <strong>Java &amp; Node.js backends</strong>, and <strong>AI agent security</strong>.
  </>,
  <>
    Recently I shipped BehaviorOS with 12+ hardened REST APIs and cut page latency by 1.8s,
    built SalonFlow on Java 21 &amp; Spring Boot 3.3, and won 1st Place at HACK VVCE 2026 CTF. I
    focus on software that <strong>works in the real world</strong>.
  </>,
  <>
    MCA @ VVCE Mysuru (BCA 9.3/10) · open to <strong>SDE, Java Backend &amp; Full-Stack roles</strong>.
  </>,
];

export default function AboutSection() {
  const runwayRef = useRef<HTMLElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const [repoCount, setRepoCount] = useState<number | null>(null);
  const [credTab, setCredTab] = useState<"achievements" | "certificates">("achievements");

  useEffect(() => {
    let active = true;
    fetch("https://api.github.com/users/veenashetty12")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.public_repos === "number") {
          setRepoCount(data.public_repos);
        }
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  useGSAP(() => {
    const runway = runwayRef.current;
    if (!runway) return;

    const mm = gsap.matchMedia();

    try {
      mm.add(IMMERSIVE_SCROLL_MEDIA_QUERY, () => {
      const words = textColRef.current
        ? Array.from(textColRef.current.querySelectorAll<HTMLElement>(".reveal-word"))
        : [];

      // Word-by-word color scrub. end is an explicit +=80% of one
      // viewport (not "bottom bottom") so words finish early in the
      // runway regardless of its full height (which exists for the
      // burn tail).
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: runway,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 0.8)}`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      if (words.length > 0) {
        tl.to(
          words,
          {
            color: "rgba(226,232,240, 1)",
            ease: "none",
            stagger: {
              each: 0.04,
              from: "start",
            },
          },
          0
        );
      }

      /* ---- Terminal: scrubbed slide-in (reverses on scroll-back) ---- */
      if (terminalRef.current) {
        tl.fromTo(
          terminalRef.current,
          { y: 150, opacity: 0 },
          { y: 0, opacity: 1, duration: 2.0, ease: "power3.out" },
          0
        );
      }
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const words = textColRef.current
          ? Array.from(textColRef.current.querySelectorAll<HTMLElement>(".reveal-word"))
          : [];
        gsap.set(words, { color: "rgba(226,232,240, 1)" });
        gsap.set(terminalRef.current, { opacity: 1, y: 0, clearProps: "filter" });
      });

      mm.add(TOUCH_MEDIA_QUERY, () => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        /* Words are immediately visible; terminal fades in once */
        if (textColRef.current) {
          const words = Array.from(textColRef.current.querySelectorAll<HTMLElement>(".reveal-word"));
          gsap.set(words, { color: "rgba(226,232,240, 1)" });
        }
        if (terminalRef.current) {
          gsap.set(terminalRef.current, { opacity: 0 });
          ScrollTrigger.create({
            trigger: runway,
            start: "top 75%",
            once: true,
            onEnter: () => {
              gsap.to(terminalRef.current, { opacity: 1, duration: 0.4, ease: "power1.out" });
            },
          });
        }
      });
    } catch {
      const words = textColRef.current
        ? Array.from(textColRef.current.querySelectorAll<HTMLElement>(".reveal-word"))
        : [];
      gsap.set(words, { color: "rgba(226,232,240, 1)" });
      gsap.set(terminalRef.current, { opacity: 1, y: 0, clearProps: "filter" });
      window.dispatchEvent(new CustomEvent(MOTION_FAILED_EVENT));
    }

    return () => mm.revert();
  }, { scope: runwayRef });

  return (
    <section
      ref={runwayRef}
      className="about-runway"
      style={{ position: "relative" }}
    >
      {/* Anchor target placed halfway down the runway so text is mostly revealed */}
      <div
        className="chapter-marker chapter-marker--spy"
        data-scroll-spy="about"
        data-scroll-spy-clearance="none"
        aria-hidden="true"
      />
      <div
        id="about"
        className="chapter-marker chapter-marker--about-landing"
        data-scroll-landing="about"
        data-scroll-landing-clearance="none"
        aria-hidden="true"
      />
      <div className="about-sticky">
        {/* ---- Inner layout: two columns on desktop ---- */}
        <div className="about-split-container">

          {/* ===== LEFT: Section header + bio ===== */}
          <div ref={textColRef} className="about-split-text">
            {/* Section header — editorial display heading */}
            <header className="ed-header" style={{ marginBottom: "13px" }}>
              <div className="ed-header-row" style={{ marginBottom: "0px", paddingBottom: "4px" }}>
                <span className="ed-eyebrow">04 / Profile</span>
              </div>
              <h2 className="ed-heading ed-heading--md">
                <ScrollScrambleText segments={[{ text: "About " }, { text: "me", em: true }]} />
              </h2>
            </header>

            {/* Bio paragraphs — each word is individually animatable;
                the first paragraph reads as an oversized editorial lede */}
            <div className="about-bio" data-skew style={{ gap: "12px" }}>
              {BIO_PARAGRAPHS.map((para, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? "about-bio-para about-bio-para--lede" : "about-bio-para"}
                >
                  <BioWords node={para} />
                </p>
              ))}
            </div>

            {/* Live GitHub & LeetCode Proof */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "12px" }}>
              <a
                href="https://github.com/veenashetty12"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: "var(--font-jetbrains), monospace",
                  fontSize: "11px",
                  padding: "6px 12px",
                  borderRadius: "999px",
                  border: "1px solid rgba(56,189,248,0.35)",
                  color: "#E2E8F0",
                  textDecoration: "none",
                }}
              >
                GitHub @veenashetty12{repoCount !== null ? ` · ${repoCount} repos` : ""} ↗
              </a>
              <a
                href="https://leetcode.com/u/veenaaaa"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: "var(--font-jetbrains), monospace",
                  fontSize: "11px",
                  padding: "6px 12px",
                  borderRadius: "999px",
                  border: "1px solid rgba(52,211,153,0.35)",
                  color: "#E2E8F0",
                  textDecoration: "none",
                }}
              >
                LeetCode @veenaaaa ↗
              </a>
            </div>
          </div>

          {/* ===== RIGHT: Animated terminal + Tabbed Achievements & Certificates ===== */}
          <div ref={terminalRef} className="about-terminal-wrap" style={{ marginTop: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
            <TerminalBlock />

            <div
              style={{
                borderRadius: "14px",
                border: "1px solid rgba(226,232,240,0.12)",
                background: "rgba(21,18,15,0.86)",
                padding: "10px 12px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", marginBottom: "10px" }}>
                <div style={{ display: "inline-flex", gap: "6px" }}>
                  <button
                    type="button"
                    onClick={() => setCredTab("achievements")}
                    style={{
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "10px",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      padding: "4px 10px",
                      borderRadius: "999px",
                      border: "1px solid rgba(56,189,248,0.35)",
                      background: credTab === "achievements" ? "#38BDF8" : "transparent",
                      color: credTab === "achievements" ? "#070B12" : "#E2E8F0",
                      fontWeight: credTab === "achievements" ? 700 : 500,
                      cursor: "pointer",
                    }}
                  >
                    Achievements ({ACHIEVEMENTS.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setCredTab("certificates")}
                    style={{
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "10px",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      padding: "4px 10px",
                      borderRadius: "999px",
                      border: "1px solid rgba(56,189,248,0.35)",
                      background: credTab === "certificates" ? "#38BDF8" : "transparent",
                      color: credTab === "certificates" ? "#070B12" : "#E2E8F0",
                      fontWeight: credTab === "certificates" ? 700 : 500,
                      cursor: "pointer",
                    }}
                  >
                    Certificates ({CERTIFICATES.length})
                  </button>
                </div>
              </div>

              {credTab === "achievements" ? (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px" }}>
                  {ACHIEVEMENTS.map((ach) => (
                    <div
                      key={ach.title}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        gap: "4px",
                        padding: "7px 10px",
                        borderRadius: "8px",
                        background: "rgba(255,255,255,0.025)",
                        border: "1px solid rgba(226,232,240,0.09)",
                        fontSize: "11.5px",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "6px" }}>
                        <span style={{ color: "#E2E8F0", fontWeight: 600 }}>{ach.title}</span>
                        <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9.5px", color: "#38BDF8", whiteSpace: "nowrap" }}>
                          {ach.rank}
                        </span>
                      </div>
                      <span style={{ color: "#94A3B8", fontSize: "10.5px", lineHeight: 1.35 }}>{ach.org}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px" }}>
                  {CERTIFICATES.map((cert) => (
                    <a
                      key={cert.url}
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        gap: "4px",
                        padding: "7px 10px",
                        borderRadius: "8px",
                        background: "rgba(255,255,255,0.025)",
                        border: "1px solid rgba(226,232,240,0.09)",
                        fontSize: "11.5px",
                        textDecoration: "none",
                      }}
                    >
                      <span style={{ color: "#E2E8F0", fontWeight: 600, lineHeight: 1.35 }}>{cert.title}</span>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "6px" }}>
                        <span style={{ color: "#94A3B8", fontSize: "10.5px" }}>{cert.issuer} · {cert.date}</span>
                        <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9.5px", color: "#38BDF8", whiteSpace: "nowrap" }}>
                          Verify ↗
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// BioWords — wraps every text-word in a .reveal-word <span>,
// leaving <strong> nodes and entities intact.
type ReactChild = React.ReactNode;

function BioWords({ node }: { node: ReactChild }): React.ReactElement {
  if (typeof node === "string") {
    const tokens = node.split(/(\s+)/);
    return (
      <>
        {tokens.map((token, i) =>
          /^\s+$/.test(token) ? (
            <React.Fragment key={i}>{token}</React.Fragment>
          ) : token === "" ? null : (
            <span className="reveal-word" key={i}>
              {token}
            </span>
          )
        )}
      </>
    );
  }

  if (typeof node === "number" || typeof node === "boolean") {
    return <>{node}</>;
  }

  if (node === null || node === undefined) {
    return <></>;
  }

  if (Array.isArray(node)) {
    return (
      <>
        {node.map((child, i) => (
          <BioWords key={i} node={child} />
        ))}
      </>
    );
  }

  if (React.isValidElement(node)) {
    const el = node as React.ReactElement<{ children?: ReactChild }>;
    const { children, ...rest } = el.props as { children?: ReactChild;[key: string]: unknown };
    return React.cloneElement(el, rest as Record<string, unknown>, <BioWords node={children} />);
  }

  return <>{node}</>;
}
