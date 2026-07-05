"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Code, ArrowUpRight, Cpu } from "lucide-react";

// Dynamically load HeroCanvas to bypass SSR errors and keep initial bundle size minimal
const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-transparent">
      <div className="relative w-16 h-16 rounded-full border border-primary/20 flex items-center justify-center animate-spin">
        <div className="absolute top-0 w-3 h-3 bg-secondary rounded-full" />
      </div>
    </div>
  ),
});

const TYPEWRITER_WORDS = [
  "AI Full Stack Engineer",
  "Startup Founder",
  "IT Undergraduate @ UOM",
  "Complex Problem Solver"
];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullWord = TYPEWRITER_WORDS[wordIndex];
    const speed = isDeleting ? 30 : 80;

    if (!isDeleting && currentText === fullWord) {
      // Wait at the end of the word
      timer = setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % TYPEWRITER_WORDS.length);
    } else {
      timer = setTimeout(() => {
        setCurrentText((prev) =>
          isDeleting ? prev.slice(0, -1) : fullWord.slice(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, wordIndex]);

  const handleScrollDown = () => {
    const aboutEl = document.getElementById("about");
    aboutEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 px-6"
    >
      {/* Premium Vercel-like cyber mesh grid background overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 relative">
        {/* Left Side Info */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold font-mono uppercase tracking-widest"
          >
            <Cpu className="w-3.5 h-3.5 animate-pulse" />
            <span>Open for Opportunities</span>
          </motion.div>

          <div className="space-y-4 max-w-2xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-none text-glow-gradient"
            >
              Building next-gen <br />
              <span className="text-primary-gradient">Autonomous AI</span> products.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="h-8 flex items-center"
            >
              <span className="text-secondary text-lg sm:text-2xl font-mono font-bold tracking-tight">
                {currentText}
                <span className="w-1.5 h-5 bg-secondary inline-block ml-1 animate-pulse" />
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-text-muted text-base sm:text-lg max-w-xl font-normal leading-relaxed"
            >
              I am an IT Undergraduate at the University of Moratuwa, specializing in
              full-stack applications, vector-based RAG engines, and interactive web layouts.
              Solving complex data problems with modular and efficient code.
            </motion.p>
          </div>

          {/* Action Call buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center justify-center gap-2 px-7 py-3.5 bg-gradient-to-r from-primary via-primary to-accent hover:from-primary/90 hover:to-accent/90 text-sm font-semibold rounded-xl text-white shadow-[0_4px_25px_rgba(79,140,255,0.4)] transition-all duration-300 transform hover:scale-[1.02]"
            >
              <span>View Projects</span>
              <Code className="w-4 h-4" />
            </a>

            <a
              href="/Mohammed_Aakil_Resume.pdf"
              download="Mohammed_Aakil_Resume.pdf"
              className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-white/10 hover:border-primary/50 bg-white/5 hover:bg-white/10 text-sm font-semibold text-text-primary transition-all duration-300 transform hover:scale-[1.02]"
            >
              <span>Download Resume</span>
              <ArrowUpRight className="w-4 h-4 text-text-muted" />
            </a>
          </motion.div>
        </div>

        {/* Right Side 3D Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="lg:col-span-5 h-[350px] sm:h-[500px] w-full"
        >
          <HeroCanvas />
        </motion.div>
      </div>

      {/* Down Scroll Indicator */}
      <motion.button
        onClick={handleScrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted hover:text-text-primary transition-colors cursor-pointer z-10"
      >
        <span className="text-[10px] uppercase font-mono tracking-widest">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-secondary" />
        </motion.div>
      </motion.button>
    </section>
  );
}
