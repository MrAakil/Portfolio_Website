"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, School, Calendar, MapPin, Sparkles } from "lucide-react";

interface ExpItem {
  id: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  type: "work" | "education";
  description: string[];
  skills: string[];
}

const EXPERIENCE_DATA: ExpItem[] = [
  {
    id: "freelance-ai",
    role: "AI Full Stack Developer & Founder",
    company: "Freelance / Startup Projects",
    location: "Sri Lanka (Remote)",
    duration: "Jan 2025 - Present",
    type: "work",
    description: [
      "Architected specialized Retrieval-Augmented Generation (RAG) educational tutoring modules, lowering system query response latencies.",
      "Built interactive 3D WebGL meshes catalogs using React Three Fiber, Framer Motion, and Tailwind CSS v4, driving active user retention.",
      "Configured robust async FastAPI endpoints integrating Gemini and Groq API backends with PostgreSQL DB nodes."
    ],
    skills: ["Next.js", "FastAPI", "Qdrant", "Gemini API", "Three.js", "Docker"]
  },
  {
    id: "academic-moratuwa",
    role: "B.Sc. (Hons) in Information Technology",
    company: "University of Moratuwa",
    location: "Moratuwa, Sri Lanka",
    duration: "Mar 2025 - Present",
    type: "education",
    description: [
      "Acquiring advanced understanding of data structures, algorithm optimization, systems operations, network configurations, and database relations.",
      "Participating in student tech hackathons, engineering autonomous solutions, and researching generative AI patterns."
    ],
    skills: ["Data Structures", "PostgreSQL", "Python", "Linux", "Software Architecture"]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#050816]">
      {/* Background glow highlights */}
      <div className="absolute right-[5%] bottom-[15%] w-[35vw] h-[35vw] ambient-glow-3 rounded-full opacity-20 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-xs uppercase tracking-widest text-secondary font-mono font-bold">
            05 // Career & Education
          </h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-glow-gradient">
            Work Experience
          </h3>
          <p className="text-text-muted text-sm sm:text-base max-w-xl mx-auto">
            A chronicle of my academic track at University of Moratuwa and practical software engineering milestones.
          </p>
        </div>

        {/* Timeline Line */}
        <div className="relative border-l-2 border-white/5 pl-8 sm:pl-12 ml-4 sm:ml-6 space-y-12 py-4">
          {EXPERIENCE_DATA.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative group"
            >
              {/* Floating icon bullet on timeline */}
              <span className="absolute -left-[49px] sm:-left-[57px] top-1 w-8 h-8 rounded-full bg-[#050816] border border-white/10 flex items-center justify-center group-hover:border-secondary transition-all duration-300 shadow-md">
                {item.type === "work" ? (
                  <Briefcase className="w-4.5 h-4.5 text-secondary" />
                ) : (
                  <School className="w-4.5 h-4.5 text-accent" />
                )}
              </span>

              {/* Glowing badge for Current role */}
              {idx === 0 && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-secondary/20 bg-secondary/5 text-secondary text-[10px] font-bold font-mono uppercase tracking-widest mb-3">
                  <Sparkles className="w-3 h-3 animate-spin" />
                  <span>Current / Active</span>
                </span>
              )}

              {/* Item Card Content */}
              <div className="glassmorphism-card rounded-2xl p-6 relative">
                <div className="absolute inset-0 border border-white/2 rounded-2xl pointer-events-none group-hover:border-white/10 transition-colors" />

                {/* Header info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-text-primary group-hover:text-primary transition-colors">
                      {item.role}
                    </h4>
                    <span className="text-sm font-semibold text-text-muted">
                      {item.company}
                    </span>
                  </div>
                  <div className="flex flex-col sm:items-end text-xs font-mono text-text-muted">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-secondary" />
                      {item.duration}
                    </span>
                    <span className="flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-accent" />
                      {item.location}
                    </span>
                  </div>
                </div>

                {/* Duties list */}
                <ul className="space-y-2 mb-5 text-sm text-text-muted leading-relaxed list-none">
                  {item.description.map((duty, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-secondary font-bold font-mono select-none mt-0.5">&gt;</span>
                      <span>{duty}</span>
                    </li>
                  ))}
                </ul>

                {/* Skill tags */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[10px] font-mono px-2 py-0.8 rounded-md bg-white/3 border border-white/5 text-text-muted hover:text-text-primary transition-colors"
                    >
                      {skill}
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
