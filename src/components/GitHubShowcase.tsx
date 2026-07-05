"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, GitFork, Calendar, BookOpen, Terminal } from "lucide-react";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface Repo {
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  updated_at: string;
}

const MOCK_REPOS: Repo[] = [
  {
    name: "Mr_Laptop.lk",
    description: "Futuristic full-stack electronic catalog platform with 3D product showrooms, PDF invoicing, and WhatsApp pipeline integrations.",
    html_url: "https://github.com/MrAakil/Mr_Laptop.lk",
    stargazers_count: 34,
    forks_count: 8,
    language: "TypeScript",
    updated_at: "2026-06-28T10:00:00Z"
  },
  {
    name: "Sri-Lanka-A-L-AI-Academy",
    description: "Curriculum tutoring platform using Qdrant vectors search, Vision models diagram calculations, OCR, and quiz generation.",
    html_url: "https://github.com/MrAakil/Sri-Lanka-A-L-AI-Academy",
    stargazers_count: 48,
    forks_count: 14,
    language: "Python",
    updated_at: "2026-06-25T14:30:00Z"
  },
  {
    name: "antigravity-neural-core",
    description: "An experimental autonomous multi-agent task orchestration system built for browser and server runtimes.",
    html_url: "https://github.com",
    stargazers_count: 12,
    forks_count: 2,
    language: "TypeScript",
    updated_at: "2026-06-30T16:00:00Z"
  },
  {
    name: "vite-webgl-shader-gallery",
    description: "Collection of procedural GLSL shader mesh morph structures rendered inside interactive Three.js canvases.",
    html_url: "https://github.com",
    stargazers_count: 19,
    forks_count: 4,
    language: "JavaScript",
    updated_at: "2026-06-10T12:00:00Z"
  }
];

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

export default function GitHubShowcase() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Real contributions grid state (371 days = 53 weeks)
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [totalContributions, setTotalContributions] = useState<number | null>(null);

  // Fallback mock contribution generator
  const generateMockContributions = (): ContributionDay[] => {
    const cells: ContributionDay[] = [];
    const seed = [0, 0, 0, 1, 1, 0, 2, 0, 0, 3, 1, 0, 4, 2, 0, 0, 1, 0, 0, 2, 1, 0, 3, 0];
    const today = new Date();

    for (let i = 370; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];
      const level = seed[Math.floor(Math.random() * seed.length)];
      cells.push({
        date: dateStr,
        count: level * 2,
        level: level
      });
    }
    return cells;
  };

  useEffect(() => {
    // Dynamic fetch from Github API with a timeout fallback
    const fetchRepos = async () => {
      try {
        const controller = new AbortController();
        const id = setTimeout(() => controller.abort(), 3500); // 3.5s timeout

        const res = await fetch("https://api.github.com/users/MrAakil/repos?sort=updated&per_page=4", {
          signal: controller.signal
        });
        clearTimeout(id);

        if (!res.ok) throw new Error("API Limit or user not found");

        const data: Repo[] = await res.json();
        if (data && Array.isArray(data) && data.length > 0) {
          setRepos(data);
        } else {
          setRepos(MOCK_REPOS);
        }
      } catch (err) {
        console.warn("GitHub fetch failed, loading fallback mock portfolios", err);
        setRepos(MOCK_REPOS);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    const fetchContributions = async () => {
      try {
        const res = await fetch("https://github-contributions-api.jogruber.de/v4/MrAakil");
        if (!res.ok) throw new Error("Contributions fetch failed");

        const data = await res.json();
        if (data && data.contributions && Array.isArray(data.contributions)) {
          // We display a 53-week graph = 371 cells
          const rawContributions: ContributionDay[] = data.contributions;
          const sliced = rawContributions.slice(-371);

          // Pad with empty days if they have fewer than 371 days of history
          while (sliced.length < 371) {
            const firstDate = new Date(sliced[0]?.date || new Date());
            firstDate.setDate(firstDate.getDate() - 1);
            sliced.unshift({
              date: firstDate.toISOString().split("T")[0],
              count: 0,
              level: 0
            });
          }

          setContributions(sliced);

          // Calculate total contributions for the current year
          const currentYear = new Date().getFullYear().toString();
          if (data.total && data.total[currentYear]) {
            setTotalContributions(data.total[currentYear]);
          } else if (data.total) {
            // Fallback to sum of all years or last key
            const years = Object.keys(data.total);
            const lastYear = years[years.length - 1];
            setTotalContributions(data.total[lastYear] || null);
          }
        } else {
          setContributions(generateMockContributions());
        }
      } catch (err) {
        console.warn("GitHub contributions API failed, using fallback grid", err);
        setContributions(generateMockContributions());
      }
    };

    fetchRepos();
    fetchContributions();
  }, []);

  // Format date helper
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  };

  return (
    <section id="github" className="py-24 relative overflow-hidden bg-[#050816]">
      {/* Background glow highlights */}
      <div className="absolute right-[5%] bottom-[10%] w-[35vw] h-[35vw] ambient-glow-2 rounded-full opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center lg:text-left mb-16 space-y-4">
          <h2 className="text-xs uppercase tracking-widest text-secondary font-mono font-bold">
            03 // GitHub Node Activity
          </h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-glow-gradient">
            Open Source Showcase
          </h3>
          <p className="text-text-muted text-sm sm:text-base max-w-xl">
            Live updates pulled directly from my GitHub profile repositories, detailing repository stars, code structures, and contribution activity.
          </p>
        </div>

        {/* Contribution Graph Graph Visualizer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glassmorphism-card rounded-2xl p-6 mb-10"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <GithubIcon className="w-5 h-5 text-secondary animate-pulse" />
              <span className="font-bold text-text-primary font-mono text-sm">
                github.com/MrAakil contributions
                {totalContributions !== null && (
                  <span className="text-secondary ml-2 font-normal">({totalContributions} this year)</span>
                )}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-text-muted">
              <span>Less</span>
              <div className="w-2.5 h-2.5 rounded bg-white/5 border border-white/5" />
              <div className="w-2.5 h-2.5 rounded bg-green-950/70" />
              <div className="w-2.5 h-2.5 rounded bg-green-800/80" />
              <div className="w-2.5 h-2.5 rounded bg-green-600/90" />
              <div className="w-2.5 h-2.5 rounded bg-green-400" />
              <span>More</span>
            </div>
          </div>

          {/* Grid Layout representing GitHub commit graph */}
          <div className="overflow-x-auto w-full pb-2">
            <div className="grid grid-flow-col grid-rows-7 gap-[3px] min-w-[800px] h-[95px]">
              {contributions.map((day, idx) => {
                let colorClass = "bg-white/5 border-white/5";
                if (day.level === 1) colorClass = "bg-green-950/70 border-green-900/10";
                if (day.level === 2) colorClass = "bg-green-800/80 border-green-700/20";
                if (day.level === 3) colorClass = "bg-green-600/90 border-green-500/20";
                if (day.level === 4) colorClass = "bg-green-400 border-green-300/30";

                return (
                  <div
                    key={idx}
                    className={`w-[10px] h-[10px] rounded-[1.5px] border ${colorClass} transition-colors duration-300 hover:scale-125 hover:border-secondary`}
                    title={`${day.count} contributions on ${formatDate(day.date)}`}
                  />
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Repositories Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {loading ? (
            Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="glassmorphism bg-white/2 rounded-2xl p-6 h-40 animate-pulse space-y-4">
                <div className="h-4 bg-white/10 rounded w-1/3" />
                <div className="h-3 bg-white/10 rounded w-5/6" />
                <div className="h-3 bg-white/10 rounded w-4/6" />
              </div>
            ))
          ) : (
            repos.map((repo, idx) => (
              <motion.a
                key={repo.name}
                href={repo.html_url}
                target="_blank"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glassmorphism-card rounded-2xl p-6 flex flex-col justify-between group cursor-pointer relative"
              >
                {/* Visual hover border */}
                <div className="absolute inset-0 border border-white/5 rounded-2xl group-hover:border-secondary/40 transition-all duration-300" />

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-primary group-hover:rotate-6 transition-transform" />
                      <h4 className="font-bold text-text-primary text-base font-mono group-hover:text-secondary transition-colors">
                        {repo.name}
                      </h4>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/5 text-text-muted">
                      {repo.language || "Markdown"}
                    </span>
                  </div>

                  <p className="text-sm text-text-muted leading-relaxed line-clamp-2">
                    {repo.description || "No description provided for this codebase."}
                  </p>
                </div>

                {/* Stars/Forks Details */}
                <div className="flex items-center justify-between text-xs text-text-muted font-mono mt-6 pt-3 border-t border-white/5">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 hover:text-text-primary transition-colors">
                      <Star className="w-3.5 h-3.5 text-yellow-500" />
                      {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1 hover:text-text-primary transition-colors">
                      <GitFork className="w-3.5 h-3.5 text-secondary" />
                      {repo.forks_count}
                    </span>
                  </div>

                  <span className="flex items-center gap-1 text-[10px]">
                    <Calendar className="w-3 h-3" />
                    Updated: {formatDate(repo.updated_at)}
                  </span>
                </div>
              </motion.a>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
