"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import CommandPalette from "./CommandPalette";

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "GitHub", href: "#github" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Set up IntersectionObserver for active nav state
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -50% 0px", // Detect when section is in middle of viewport
      threshold: 0
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    NAV_LINKS.forEach((link) => {
      const id = link.href.substring(1);
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.substring(1);
    const el = document.getElementById(id);
    if (el) {
      setIsMobileMenuOpen(false);
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-999 transition-all duration-300 ${
        isScrolled
          ? "py-3 bg-[#050816]/75 dark:bg-[#050816]/75 backdrop-blur-md border-b border-white/5"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, "#home")}
          className="flex items-center gap-2 font-mono font-bold tracking-tighter text-lg pointer-events-auto"
        >
          <div className="relative w-7 h-7 rounded-lg bg-gradient-to-tr from-primary via-secondary to-accent flex items-center justify-center text-white text-sm shadow-[0_0_15px_rgba(79,140,255,0.4)] animate-pulse">
            A
          </div>
          <span className="text-text-primary">mraakil<span className="text-secondary font-extrabold">.</span>dev</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1.5 px-2 py-1.5 rounded-full border border-white/5 bg-white/2 pointer-events-auto">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-300 ${
                  isActive
                    ? "text-white bg-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Action Controls (Resume, Theme, Search) */}
        <div className="hidden md:flex items-center gap-3 pointer-events-auto">
          {/* Command Palette Trigger */}
          <CommandPalette />


          {/* Resume Download button */}
          <a
            href="/Mohammed_Aakil_Resume.pdf"
            download="Mohammed_Aakil_Resume.pdf"
            className="flex items-center gap-1.5 px-4 py-1.8 text-xs font-medium text-white bg-gradient-to-r from-primary to-accent hover:from-primary/95 hover:to-accent/95 rounded-full shadow-[0_0_20px_rgba(79,140,255,0.3)] hover:shadow-[0_0_25px_rgba(79,140,255,0.5)] transition-all duration-300 transform hover:scale-[1.02] border border-white/10"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile menu trigger & config */}
        <div className="flex lg:hidden items-center gap-2 pointer-events-auto">
          <CommandPalette />
          

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 rounded-full border border-white/10 bg-white/5 text-text-primary"
            aria-label="Open Navigation Menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#050816]/95 backdrop-blur-lg border-b border-white/10 py-6 px-6 lg:hidden flex flex-col gap-4 z-998">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium tracking-wide transition-all ${
                    isActive
                      ? "text-white bg-white/10 border-l-2 border-secondary pl-3"
                      : "text-text-muted hover:text-text-primary pl-4"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="h-px bg-white/5 my-2" />

          <a
            href="/Mohammed_Aakil_Resume.pdf"
            download="Mohammed_Aakil_Resume.pdf"
            className="flex items-center justify-center gap-2 py-3 text-sm font-semibold text-white bg-gradient-to-r from-primary to-accent rounded-xl"
          >
            <span>Download Resume</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}
