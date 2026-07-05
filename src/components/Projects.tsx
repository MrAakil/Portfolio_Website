"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Laptop, School, ExternalLink, BookOpen, Layers, CheckCircle2, Shield, BrainCircuit, Activity } from "lucide-react";
import confetti from "canvas-confetti";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  technologies: string[];
  features: string[];
  liveLink: string;
  githubLink: string;
  isAi: boolean;
  visualDesign: React.ReactNode; // High-end inline graphic representation
  caseStudy: {
    problem: string;
    solution: string;
    architecture: string[];
  };
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const projects: Project[] = [
    {
      id: "mrlaptop",
      title: "MrLaptop.lk",
      tagline: "AI-Powered Futuristic E-Commerce Platform",
      description: "A premium electronic retail web system incorporating an interactive 3D showroom, smart product comparison, and real-time WhatsApp & automated email checkout pipelines.",
      technologies: [
        "Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js",
        "GSAP", "Framer Motion", "FastAPI", "Python", "PostgreSQL",
        "SQLAlchemy", "JWT", "Docker"
      ],
      features: [
        "Interactive 3D laptop visualization showroom",
        "Real-time smart specifications comparison engine",
        "JWT-based secure authentication & admin control dashboard",
        "Automated WhatsApp checkout & dynamic PDF invoice mailing",
        "Dockerized environment for cloud deployments",
        "Fully responsive layout optimizing Largest Contentful Paint (LCP)"
      ],
      liveLink: "https://mr-laptop-lk.vercel.app/",
      githubLink: "https://github.com/MrAakil/Mr_Laptop.lk",
      isAi: false,
      visualDesign: (
        <div className="relative w-full h-48 bg-gradient-to-br from-primary/10 to-accent/5 rounded-xl border border-white/5 flex flex-col justify-between p-4 overflow-hidden group">
          {/* Cyber lines decoration */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(79,140,255,0.15),transparent)] pointer-events-none" />

          <div className="flex justify-between items-center z-10">
            <span className="text-[10px] font-mono text-primary font-bold uppercase tracking-widest">3D_SHOWROOM_ACTIVE</span>
            <Laptop className="w-5 h-5 text-secondary animate-bounce" />
          </div>

          {/* Inline vector laptop wireframe mockup */}
          <div className="relative flex-1 flex items-center justify-center py-2 z-10">
            <svg viewBox="0 0 100 50" className="w-32 h-20 text-secondary stroke-[1] stroke-current fill-none">
              {/* Screen */}
              <rect x="25" y="5" width="50" height="32" rx="2" className="animate-pulse" />
              <path d="M 30,10 L 70,10 M 30,15 L 60,15 M 30,20 L 50,20" />
              {/* Keyboard base */}
              <polygon points="20,37 80,37 88,45 12,45" />
              <line x1="15" y1="41" x2="85" y2="41" />
              {/* Laser track lines */}
              <circle cx="50" cy="21" r="5" className="fill-primary/20 animate-ping" />
            </svg>
          </div>

          <div className="flex justify-between items-center text-[10px] text-text-muted font-mono z-10">
            <span>MODELS: 14 ACTIVE</span>
            <span>FPS: 60.00</span>
          </div>
        </div>
      ),
      caseStudy: {
        problem: "Traditional e-commerce templates fail to engage users seeking high-end electronic specifications, leading to shopping cart abandonment and high bounce rates.",
        solution: "Integrated a WebGL-based Three.js 3D catalog showcase paired with a structured product specifications comparator, enabling users to explore parts interactively.",
        architecture: [
          "Client Interface: Next.js App Router, Framer Motion transitions",
          "3D Engine: Three.js mesh loading with custom ambient lighting rigs",
          "Back-End APIs: Python FastAPI handling async product indexing",
          "Data Storage: PostgreSQL managed via SQLAlchemy ORM",
          "Deployment: Docker instances containerizing service nodes"
        ]
      }
    },
    {
      id: "physicstutor",
      title: "Sri Lankan AI Physics Tutor",
      tagline: "AI SaaS Learning & Formula Analytics platform",
      description: "A specialized education suite using Retrieval-Augmented Generation (RAG) and Vision OCR, offering automated quiz generation, diagram solving, and personalized analytics.",
      technologies: [
        "Next.js", "TypeScript", "FastAPI", "Python", "Qdrant",
        "PostgreSQL", "Gemini API", "Groq API", "RAG", "OCR",
        "Vision AI", "Embeddings", "Docker"
      ],
      features: [
        "AI Physics tutor chat integrating localized curriculum RAG",
        "Vision OCR solver converting handdrawn diagrams to equations",
        "Automated personalized quiz generator with immediate analytics",
        "Multi-language translation pipelines (Sinhala, Tamil, English)",
        "Qdrant vector collection sorting concept nodes",
        "Deep student learning path recommendations engine"
      ],
      liveLink: "https://srilanka-ai-academy.vercel.app/",
      githubLink: "https://github.com/MrAakil/Sri-Lanka-A-L-AI-Academy",
      isAi: true,
      visualDesign: (
        <div className="relative w-full h-48 bg-gradient-to-br from-accent/10 to-secondary/5 rounded-xl border border-white/5 flex flex-col justify-between p-4 overflow-hidden group">
          {/* Cyber lines decoration */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(139,92,246,0.15),transparent)] pointer-events-none" />

          <div className="flex justify-between items-center z-10">
            <span className="text-[10px] font-mono text-accent font-bold uppercase tracking-widest">RAG_NEURAL_NODES</span>
            <School className="w-5 h-5 text-accent" />
          </div>

          {/* AI Chat Vector network mock representation */}
          <div className="relative flex-1 flex items-center justify-center py-2 z-10">
            <svg viewBox="0 0 100 50" className="w-32 h-20 text-accent stroke-[1] stroke-current fill-none">
              {/* Main Node */}
              <circle cx="50" cy="25" r="4" className="fill-accent/30 animate-pulse" />
              {/* Secondary Nodes */}
              <circle cx="20" cy="12" r="2.5" className="fill-secondary/20" />
              <circle cx="20" cy="38" r="2.5" className="fill-secondary/20" />
              <circle cx="80" cy="12" r="2.5" className="fill-secondary/20" />
              <circle cx="80" cy="38" r="2.5" className="fill-secondary/20" />
              {/* Connection Lines */}
              <line x1="50" y1="25" x2="20" y2="12" className="stroke-primary/50 animate-pulse" />
              <line x1="50" y1="25" x2="20" y2="38" className="stroke-primary/50" />
              <line x1="50" y1="25" x2="80" y2="12" className="stroke-secondary/50 animate-pulse" />
              <line x1="50" y1="25" x2="80" y2="38" className="stroke-secondary/50" />
              {/* Orbiting particles */}
              <circle cx="35" cy="18" r="1.5" className="fill-secondary animate-ping" />
              <circle cx="65" cy="31" r="1.5" className="fill-primary animate-ping" />
            </svg>
          </div>

          <div className="flex justify-between items-center text-[10px] text-text-muted font-mono z-10">
            <span>VECTORS: 4,096 COLS</span>
            <span>LATENCY: 42MS</span>
          </div>
        </div>
      ),
      caseStudy: {
        problem: "Physics students in Sri Lanka lack interactive native-language tutoring resources mapping exactly to national AL syllabi, especially when solving complex diagrams.",
        solution: "Engineered a Vector RAG pipeline with Qdrant index embeddings translating academic materials, backed by Vision LLMs resolving graphical layouts in real time.",
        architecture: [
          "Context Parsing: PDF scraping matching syllabus schemas",
          "Vector Embeddings: text-embedding models stored in Qdrant",
          "LLM Orchestration: FastAPI querying Gemini and Groq API keys",
          "Visual OCR: Multimodal vision solvers resolving vector forces",
          "Web Frontend: Highly optimized React interface with LaTeX rendering"
        ]
      }
    }
  ];

  // Open modal case study
  const openCaseStudy = (proj: Project) => {
    setSelectedProject(proj);
    // Trigger confetti on case study read to surprise and delight the user!
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ["#4F8CFF", "#00E5FF", "#8B5CF6"]
    });
    setTimeout(() => {
      dialogRef.current?.showModal();
    }, 10);
  };

  // Close modal case study
  const closeCaseStudy = () => {
    dialogRef.current?.close();
    setSelectedProject(null);
  };

  // Light dismiss fallback
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const handleBackdropClick = (e: MouseEvent) => {
        if (e.target !== dialog) return;

        const rect = dialog.getBoundingClientRect();
        const isDialogContent =
          rect.top <= e.clientY &&
          e.clientY <= rect.top + rect.height &&
          rect.left <= e.clientX &&
          e.clientX <= rect.left + rect.width;

        if (!isDialogContent) {
          closeCaseStudy();
        }
      };

      dialog.addEventListener("click", handleBackdropClick);
      return () => dialog.removeEventListener("click", handleBackdropClick);
    }
  }, [selectedProject]);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#050816]">
      {/* Visual background lights */}
      <div className="absolute left-[5%] bottom-[10%] w-[35vw] h-[35vw] ambient-glow-3 rounded-full opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center lg:text-left mb-16 space-y-4">
          <h2 className="text-xs uppercase tracking-widest text-secondary font-mono font-bold">
            02 // Portfolio Works
          </h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-glow-gradient">
            Featured Case Studies
          </h3>
          <p className="text-text-muted text-sm sm:text-base max-w-xl">
            Custom engineered production platforms, bridging interactive WebGL visual frontends with secure backend integrations.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="glassmorphism-card rounded-2xl p-6 flex flex-col justify-between group h-full relative"
            >
              {/* Hover highlight border overlay */}
              <div className="absolute inset-0 border border-white/5 rounded-2xl group-hover:border-primary/30 transition-colors duration-300 pointer-events-none" />

              <div className="space-y-5">
                {/* Visual mockup graphics representation */}
                {proj.visualDesign}

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="text-2xl font-bold text-text-primary group-hover:text-primary transition-colors duration-300">
                      {proj.title}
                    </h4>
                    {proj.isAi && (
                      <span className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-secondary bg-secondary/10 px-2 py-0.5 rounded-full font-mono">
                        <BrainCircuit className="w-2.5 h-2.5" />
                        <span>AI_POWERED</span>
                      </span>
                    )}
                  </div>
                  <p className="text-text-muted text-sm leading-relaxed min-h-[70px]">
                    {proj.description}
                  </p>
                </div>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {proj.technologies.slice(0, 7).map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono px-2 py-0.8 rounded-md bg-white/5 border border-white/5 text-text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                  {proj.technologies.length > 7 && (
                    <span className="text-[10px] font-mono px-2 py-0.8 rounded-md bg-white/5 border border-white/5 text-secondary">
                      +{proj.technologies.length - 7} more
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between gap-4 mt-6 pt-4 border-t border-white/5">
                <button
                  onClick={() => openCaseStudy(proj)}
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 hover:border-primary/40 transition-all duration-300"
                >
                  <BookOpen className="w-3.5 h-3.5 text-secondary" />
                  <span>Case Study</span>
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={proj.githubLink}
                    target="_blank"
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-text-muted hover:text-text-primary transition-colors border border-white/5"
                    aria-label="View Github Repository"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={proj.liveLink}
                    target="_blank"
                    className="flex items-center gap-1 px-3 py-2 text-xs font-semibold text-primary hover:text-secondary transition-colors"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Case Study Overlay Native Dialog Modal */}
      <dialog
        ref={dialogRef}
        closedby="any"
        onClose={closeCaseStudy}
        className="fixed inset-0 m-auto w-full max-w-2xl rounded-2xl glassmorphism bg-[#050816]/98 border border-white/10 shadow-[0_24px_50px_rgba(0,0,0,0.9)] overflow-hidden focus:outline-none z-9999 text-text-primary p-0 backdrop:backdrop-blur-md"
        aria-labelledby="dialog-title"
      >
        {selectedProject && (
          <div className="flex flex-col h-full max-h-[85vh]">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse" />
                <h4 id="dialog-title" className="text-xl font-bold text-text-primary">
                  {selectedProject.title}
                </h4>
              </div>
              <button
                onClick={closeCaseStudy}
                className="text-xs text-text-muted hover:text-text-primary px-2 py-1 rounded bg-white/5 border border-white/5 transition-colors"
              >
                CLOSE
              </button>
            </div>

            {/* Scrollable Modal Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
              <div className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-secondary font-mono">
                  Concept Tagline
                </div>
                <p className="text-lg text-text-primary font-medium">
                  {selectedProject.tagline}
                </p>
              </div>

              <div className="h-px bg-white/5" />

              {/* Core Features list */}
              <div className="space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-secondary font-mono flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-secondary" />
                  <span>Key Architectural Features</span>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-text-muted">
                  {selectedProject.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-primary font-extrabold mt-0.5">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="h-px bg-white/5" />

              {/* Problem/Solution blocks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2 bg-white/2 border border-white/5 rounded-xl p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-red-400 font-mono flex items-center gap-1.5">
                    <Shield className="w-4 h-4" />
                    <span>The Challenge</span>
                  </div>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {selectedProject.caseStudy.problem}
                  </p>
                </div>

                <div className="space-y-2 bg-white/2 border border-white/5 rounded-xl p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-green-400 font-mono flex items-center gap-1.5">
                    <Activity className="w-4 h-4" />
                    <span>The Solution</span>
                  </div>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {selectedProject.caseStudy.solution}
                  </p>
                </div>
              </div>

              <div className="h-px bg-white/5" />

              {/* Full Architecture Layers */}
              <div className="space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-secondary font-mono flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-secondary" />
                  <span>Execution Pipeline Layout</span>
                </div>
                <div className="space-y-2">
                  {selectedProject.caseStudy.architecture.map((layer, idx) => (
                    <div
                      key={idx}
                      className="text-xs sm:text-sm font-mono p-2.5 rounded-lg bg-white/2 border border-white/5 text-text-muted flex justify-between items-center"
                    >
                      <span>{layer.split(":")[0]}</span>
                      <span className="text-primary">{layer.split(":")[1]}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="h-px bg-white/5" />

              {/* Fully cataloged technologies */}
              <div className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-secondary font-mono">
                  Fully Integrated Technology Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer controls */}
            <div className="px-6 py-4 bg-white/2 border-t border-white/5 flex justify-end gap-3">
              <a
                href={selectedProject.githubLink}
                target="_blank"
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold border border-white/10 text-text-primary transition-all duration-300"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={selectedProject.liveLink}
                target="_blank"
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-accent hover:opacity-90 text-xs font-semibold text-white shadow-lg transition-all duration-300"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
