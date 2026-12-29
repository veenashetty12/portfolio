"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  GitFork,
  Star,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon } from "@/components/ui/SocialIcons";

interface GitHubUser {
  public_repos: number;
  followers: number;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

export function ActivitySection() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    async function fetchGitHub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch("https://api.github.com/users/veenashetty12"),
          fetch(
            "https://api.github.com/users/veenashetty12/repos?sort=updated&per_page=6"
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error("GitHub API unavailable");
        }

        const userData = (await userRes.json()) as GitHubUser;
        const reposData = (await reposRes.json()) as GitHubRepo[];

        if (active) {
          setUser(userData);
          setRepos(Array.isArray(reposData) ? reposData : []);
          setLoading(false);
        }
      } catch {
        if (active) {
          setError(true);
          setLoading(false);
        }
      }
    }

    fetchGitHub();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="activity" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Engineering Activity"
          title="GitHub & Problem Solving."
          description="Live public repository activity from GitHub (@veenashetty12) alongside algorithmic practice on LeetCode (@veenaaaa)."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Profile Cards */}
          <div className="space-y-4 lg:col-span-4">
            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#EAAA00]/40 bg-gradient-to-br from-[#EAAA00]/25 to-[#DDE3E8]/15 text-[#3A0F34] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
                    <GitHubIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-[#3A0F34]">
                      GitHub
                    </p>
                    <p className="font-mono text-xs text-[#3A0F34]">
                      @veenashetty12
                    </p>
                  </div>
                </div>
                <a
                  href="https://github.com/veenashetty12"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open GitHub profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#3A0F34]/15 bg-white/75 text-[#4E2A49] hover:border-[#EAAA00]/50 hover:text-[#3A0F34]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#3A0F34]/15 pt-4">
                <div className="rounded-xl border border-[#3A0F34]/15 bg-white/75 p-3">
                  <p className="font-mono text-[10px] text-[#4E2A49]">
                    PUBLIC REPOS
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-[#3A0F34]">
                    {user ? user.public_repos : "—"}
                  </p>
                </div>
                <div className="rounded-xl border border-[#3A0F34]/15 bg-white/75 p-3">
                  <p className="font-mono text-[10px] text-[#4E2A49]">
                    FOLLOWERS
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-[#3A0F34]">
                    {user ? user.followers : "—"}
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#DDE3E8]/40 bg-gradient-to-br from-[#DDE3E8]/25 to-[#EAAA00]/15 text-[#3A0F34] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
                    <Code2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-[#3A0F34]">
                      LeetCode
                    </p>
                    <p className="font-mono text-xs text-[#3A0F34]">
                      @veenaaaa
                    </p>
                  </div>
                </div>
                <a
                  href="https://leetcode.com/u/veenaaaa"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open LeetCode profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#3A0F34]/15 bg-white/75 text-[#4E2A49] hover:border-[#EAAA00]/50 hover:text-[#3A0F34]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#4E2A49]">
                Practicing data structures, algorithms, and timed problem-solving
                in Java alongside inter-college coding competitions.
              </p>
            </div>
          </div>

          {/* Right: Live Repositories */}
          <div className="glass-panel rounded-2xl p-6 lg:col-span-8">
            <div className="mb-4 flex items-center justify-between border-b border-[#3A0F34]/15 pb-3">
              <p className="font-mono text-xs text-[#3A0F34]">
                RECENT PUBLIC REPOSITORIES
              </p>
              <span className="font-mono text-[11px] text-[#4E2A49]">
                {loading
                  ? "Syncing GitHub API..."
                  : error
                  ? "Direct link mode"
                  : "Live from GitHub"}
              </span>
            </div>

            {loading ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-28 animate-pulse rounded-xl border border-[#3A0F34]/15 bg-white/70"
                  />
                ))}
              </div>
            ) : error || repos.length === 0 ? (
              <div className="rounded-xl border border-[#3A0F34]/15 bg-white/75 p-6 text-center">
                <p className="text-sm text-[#4E2A49]">
                  Live GitHub API rate limit or offline environment reached.
                  Explore all repositories directly on GitHub.
                </p>
                <a
                  href="https://github.com/veenashetty12?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#EAAA00]/40 bg-[#EAAA00]/15 px-4 py-2 font-mono text-xs text-[#3A0F34] hover:bg-[#3A0F34] text-[#DDE3E8]"
                >
                  <span>Browse @veenashetty12 Repositories</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {repos.map((repo, idx) => (
                  <motion.a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="flex flex-col justify-between rounded-xl border border-[#3A0F34]/15 bg-white/75 p-4 transition-all hover:border-[#EAAA00]/50 hover:bg-[#EAAA00]/10"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="truncate font-display text-sm font-bold text-[#3A0F34]">
                          {repo.name}
                        </h4>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#4E2A49]" />
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4E2A49]">
                        {repo.description || "Public engineering repository"}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-[#4E2A49]">
                      <span className="text-[#3A0F34]">
                        {repo.language || "Code"}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3 w-3" />
                          {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3 w-3" />
                          {repo.forks_count}
                        </span>
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
