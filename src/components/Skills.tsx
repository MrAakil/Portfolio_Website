"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, Server, BrainCircuit, Database, Wrench, Shield, CheckCircle } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
  color: string;
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend Engineering",
    icon: <Globe className="w-5 h-5 text-primary" />,
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js", "GSAP", "React Context"],
    color: "from-primary/20 to-primary/5"
  },
  {
    title: "Backend Development",
    icon: <Server className="w-5 h-5 text-accent" />,
    skills: ["Python", "FastAPI", "SQLAlchemy", "Pydantic", "REST APIs", "JWT Authentication", "Bcrypt"],
    color: "from-accent/20 to-accent/5"
  },
  {
    title: "Artificial Intelligence",
    icon: <BrainCircuit className="w-5 h-5 text-secondary" />,
    skills: ["RAG Pipelines", "Gemini API", "Groq API", "Prompt Engineering", "Vector Search", "Embeddings", "Vision AI", "AI Agents"],
    color: "from-secondary/20 to-secondary/5"
  },
  {
    title: "Database Architectures",
    icon: <Database className="w-5 h-5 text-green-400" />,
    skills: ["PostgreSQL", "Qdrant", "SQLite"],
    color: "from-green-400/20 to-green-400/5"
  },
  {
    title: "Engineering Tools",
    icon: <Wrench className="w-5 h-5 text-yellow-400" />,
    skills: ["Docker", "Git", "GitHub", "Linux", "VS Code", "Vercel"],
    color: "from-yellow-400/20 to-yellow-400/5"
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#050816]">
      {/* Background glow highlights */}
      <div className="absolute left-[10%] top-[30%] w-[30vw] h-[30vw] ambient-glow-1 rounded-full opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center lg:text-left mb-16 space-y-4">
          <h2 className="text-xs uppercase tracking-widest text-secondary font-mono font-bold">
            04 // Core Competencies
          </h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-glow-gradient">
            Technical Skillset
          </h3>
          <p className="text-text-muted text-sm sm:text-base max-w-xl">
            A comprehensive list of engineering domains, technologies, and paradigms that I apply to construct robust and intelligent solutions.
          </p>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glassmorphism-card rounded-2xl p-6 relative overflow-hidden group flex flex-col justify-between"
            >
              {/* Radial background hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/2 to-transparent pointer-events-none z-0" />

              <div className="space-y-6 z-10 relative">
                {/* Category Header */}
                <div className="flex items-center gap-3 border-b border-white/5 pb-4">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-300">
                    {cat.icon}
                  </div>
                  <h4 className="font-bold text-text-primary text-base sm:text-lg">
                    {cat.title}
                  </h4>
                </div>

                {/* Skill Badges tags */}
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/3 border border-white/5 text-xs text-text-muted hover:text-text-primary hover:bg-white/10 hover:border-secondary/30 transition-all duration-300 transform hover:translate-y-[-1px] select-none"
                    >
                      <CheckCircle className="w-3 h-3 text-secondary" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
