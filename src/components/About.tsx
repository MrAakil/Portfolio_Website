"use client";

import React from "react";
import { motion } from "framer-motion";
import { School, Terminal, Briefcase, Award, Zap } from "lucide-react";

interface TimelineItem {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
}

const TIMELINE_DATA: TimelineItem[] = [
  {
    year: "2025 - Present",
    title: "AI Engineering & Startup Focus",
    subtitle: "Autonomous Agents & RAG Architectures",
    description: "Architected high-performance embedding search modules, OCR interfaces, and custom visual tutors using Gemini and Groq model configurations.",
    icon: <Zap className="w-4 h-4 text-secondary" />
  },
  {
    year: "2025 - Present",
    title: "Freelance Full Stack Developer",
    subtitle: "Scalable Web Applications",
    description: "Built and deployed robust modern e-commerce systems, database integrations, and admin control dashboards with Next.js and Python FastAPI.",
    icon: <Briefcase className="w-4 h-4 text-primary" />
  },
  {
    year: "2025 - Present",
    title: "IT Undergraduate",
    subtitle: "University of Moratuwa, Sri Lanka",
    description: "Acquiring strong foundation in computer engineering, data structures, database designs, systems operations, and mathematical algorithms.",
    icon: <School className="w-4 h-4 text-accent" />
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#050816]">
      {/* Visual background lights */}
      <div className="absolute right-[10%] top-[20%] w-[30vw] h-[30vw] ambient-glow-2 rounded-full opacity-30 z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center lg:text-left mb-16 space-y-4">
          <h2 className="text-xs uppercase tracking-widest text-secondary font-mono font-bold">
            01 // About Me
          </h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-glow-gradient">
            My Journey & Background
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Glassmorphic Visual Interactive Terminal Card */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glassmorphism-card rounded-2xl p-6 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all duration-300" />

              {/* Terminal Titlebar bar decoration */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/60" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <span className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <span className="font-mono text-[10px] text-text-muted">mraakil.json</span>
              </div>

              {/* JSON code outline */}
              <div className="font-mono text-xs sm:text-sm text-text-muted leading-relaxed space-y-1">
                <p className="text-text-primary">{"{"}</p>
                <p className="pl-4">
                  <span className="text-secondary">"name"</span>: <span className="text-accent">"Mohammed Aakil"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-secondary">"role"</span>: <span className="text-accent">"AI Full Stack Engineer"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-secondary">"education"</span>: <span className="text-accent">"IT Undergraduate"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-secondary">"university"</span>: <span className="text-accent">"University of Moratuwa"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-secondary">"interests"</span>: {"["}
                </p>
                <p className="pl-8 text-primary">"Generative AI",</p>
                <p className="pl-8 text-primary">"Vector Databases",</p>
                <p className="pl-8 text-primary">"Interactive UI/UX",</p>
                <p className="pl-8 text-primary">"Multi-Agent Workflows"</p>
                <p className="pl-4">{"],"}</p>
                <p className="pl-4">
                  <span className="text-secondary">"location"</span>: <span className="text-accent">"Sri Lanka"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-secondary">"motto"</span>: <span className="text-accent">"Build. Break. Perfect."</span>
                </p>
                <p className="text-text-primary">{"}"}</p>
              </div>

              {/* Small terminal simulation line */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-text-muted font-mono">
                <Terminal className="w-4 h-4 text-secondary animate-pulse" />
                <span>Running index.ts ... status: active</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Story Narrative and Timeline */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4 text-text-muted text-base sm:text-lg leading-relaxed"
            >
              <p>
                I am a passionate software creator motivated by turning ideas into functional software products. Currently pursuing an Information Technology undergraduate degree at the{" "}
                <span className="text-text-primary font-semibold">University of Moratuwa</span>,
                Sri Lanka's leading engineering institution.
              </p>
              <p>
                My focus lies in building intelligent full-stack systems by using AI Tools. Recently, I have worked across the stack, integrating modern layouts (Next.js, Tailwind v4, Three.js) with robust API foundations (Python FastAPI, PostgreSQL, Qdrant Vector search).
              </p>
            </motion.div>

            {/* Vertical timeline details */}
            <div className="relative border-l border-white/10 pl-6 sm:pl-8 space-y-8 ml-3 py-2">
              {TIMELINE_DATA.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative group"
                >
                  {/* Timeline bullet dot */}
                  <span className="absolute -left-[39px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-[#050816] border-2 border-white/10 flex items-center justify-center group-hover:border-primary/80 transition-colors duration-300">
                    {item.icon}
                  </span>

                  {/* Year Tag */}
                  <span className="text-xs font-semibold text-secondary font-mono tracking-wider block mb-1">
                    {item.year}
                  </span>

                  {/* Title & description */}
                  <h4 className="text-lg font-bold text-text-primary group-hover:text-primary transition-colors duration-300">
                    {item.title}
                  </h4>
                  <h5 className="text-xs text-text-muted font-mono italic mb-2">
                    {item.subtitle}
                  </h5>
                  <p className="text-text-muted text-sm leading-relaxed max-w-xl">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
