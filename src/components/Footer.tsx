"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp, Mail } from "lucide-react";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
import { AnimatePresence, motion } from "framer-motion";

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.substring(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#050816] border-t border-white/5 py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Logo and Brand details */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2">
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "#home")}
            className="flex items-center gap-2 font-mono font-bold tracking-tighter text-md"
          >
            <div className="w-5.5 h-5.5 rounded bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white text-[10px] font-extrabold shadow-sm">
              A
            </div>
            <span className="text-text-primary">mraakil<span className="text-secondary font-bold">.</span>dev</span>
          </a>
          <p className="text-xs text-text-muted">
            AI Engineering & Full-Stack Applications.
          </p>
        </div>

        {/* Quick Links */}
        <nav className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs text-text-muted font-medium">
          <a href="#home" onClick={(e) => handleLinkClick(e, "#home")} className="hover:text-text-primary transition-colors">Home</a>
          <a href="#about" onClick={(e) => handleLinkClick(e, "#about")} className="hover:text-text-primary transition-colors">About</a>
          <a href="#projects" onClick={(e) => handleLinkClick(e, "#projects")} className="hover:text-text-primary transition-colors">Projects</a>
          <a href="#github" onClick={(e) => handleLinkClick(e, "#github")} className="hover:text-text-primary transition-colors">GitHub</a>
          <a href="#skills" onClick={(e) => handleLinkClick(e, "#skills")} className="hover:text-text-primary transition-colors">Skills</a>
          <a href="#experience" onClick={(e) => handleLinkClick(e, "#experience")} className="hover:text-text-primary transition-colors">Experience</a>
          <a href="#contact" onClick={(e) => handleLinkClick(e, "#contact")} className="hover:text-text-primary transition-colors">Contact</a>
        </nav>

        {/* Social media connections */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/MrAakil"
            target="_blank"
            className="p-2 rounded-full border border-white/5 bg-white/2 hover:bg-white/5 text-text-muted hover:text-text-primary transition-colors"
            aria-label="View Github"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/mohammed-aakil/"
            target="_blank"
            className="p-2 rounded-full border border-white/5 bg-white/2 hover:bg-white/5 text-text-muted hover:text-text-primary transition-colors"
            aria-label="View LinkedIn"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href="mailto:aakilmohammed213@gmail.com"
            className="p-2 rounded-full border border-white/5 bg-white/2 hover:bg-white/5 text-text-muted hover:text-text-primary transition-colors"
            aria-label="Send Mail"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[10px] text-text-muted gap-4">
        <div>
          &copy; {new Date().getFullYear()} mraakil.dev. All rights reserved.
        </div>
        <div className="flex gap-4">
          <a href="#" className="hover:text-text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-text-primary transition-colors">Terms of Service</a>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            onClick={scrollToTop}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="fixed bottom-6 right-6 p-3 rounded-full bg-gradient-to-tr from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white shadow-[0_4px_20px_rgba(79,140,255,0.4)] border border-white/10 transition-transform duration-200 z-999 hover:scale-105 pointer-events-auto"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
