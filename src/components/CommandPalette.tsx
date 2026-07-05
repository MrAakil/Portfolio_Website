"use client";

import React, { useEffect, useRef, useState } from "react";
import { Search, Terminal, Laptop, School, Compass, ArrowUp, Mail, FileText } from "lucide-react";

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

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  category: "navigation" | "projects" | "actions" | "socials";
  icon: React.ReactNode;
  action: () => void;
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close command palette
  const closePalette = () => {
    setIsOpen(false);
    dialogRef.current?.close();
  };

  // Open command palette
  const openPalette = () => {
    setIsOpen(true);
    setSearch("");
    setSelectedIndex(0);
    // Use setTimeout so the dialog is rendered in DOM before opening
    setTimeout(() => {
      dialogRef.current?.showModal();
      inputRef.current?.focus();
    }, 10);
  };

  // Smooth scroll helper
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      closePalette();
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const commandItems: CommandItem[] = [
    // Navigation
    {
      id: "nav-home",
      title: "Go to Home / Hero",
      subtitle: "Scroll to the beginning of the page",
      category: "navigation",
      icon: <Compass className="w-4 h-4 text-primary" />,
      action: () => scrollTo("home")
    },
    {
      id: "nav-about",
      title: "Go to About Me",
      subtitle: "Read my background and timeline",
      category: "navigation",
      icon: <Compass className="w-4 h-4 text-primary" />,
      action: () => scrollTo("about")
    },
    {
      id: "nav-projects",
      title: "Go to Featured Projects",
      subtitle: "View Sri Lankan AI Physics Tutor and MrLaptop.lk",
      category: "navigation",
      icon: <Compass className="w-4 h-4 text-primary" />,
      action: () => scrollTo("projects")
    },
    {
      id: "nav-github",
      title: "Go to GitHub Showcase",
      subtitle: "Browse fetched repositories and contributions",
      category: "navigation",
      icon: <Compass className="w-4 h-4 text-primary" />,
      action: () => scrollTo("github")
    },
    {
      id: "nav-skills",
      title: "Go to Skills",
      subtitle: "Inspect technical competencies",
      category: "navigation",
      icon: <Compass className="w-4 h-4 text-primary" />,
      action: () => scrollTo("skills")
    },
    {
      id: "nav-experience",
      title: "Go to Experience",
      subtitle: "Check career path and University history",
      category: "navigation",
      icon: <Compass className="w-4 h-4 text-primary" />,
      action: () => scrollTo("experience")
    },
    {
      id: "nav-contact",
      title: "Go to Contact",
      subtitle: "Get in touch or send a message",
      category: "navigation",
      icon: <Compass className="w-4 h-4 text-primary" />,
      action: () => scrollTo("contact")
    },
    // Projects
    {
      id: "proj-laptop",
      title: "Project: MrLaptop.lk",
      subtitle: "Futuristic e-commerce with 3D showroom",
      category: "projects",
      icon: <Laptop className="w-4 h-4 text-secondary" />,
      action: () => scrollTo("projects")
    },
    {
      id: "proj-physics",
      title: "Project: Sri Lankan AI Physics Tutor",
      subtitle: "AI SaaS tutor with RAG and OCR features",
      category: "projects",
      icon: <School className="w-4 h-4 text-secondary" />,
      action: () => scrollTo("projects")
    },
    // Actions
    {
      id: "action-resume",
      title: "Download Resume",
      subtitle: "Open PDF CV in new tab",
      category: "actions",
      icon: <FileText className="w-4 h-4 text-accent" />,
      action: () => {
        closePalette();
        window.open("#", "_blank"); // Replace with actual resume link
      }
    },
    {
      id: "action-scroll-top",
      title: "Scroll to Top",
      subtitle: "Instantly jump to the very top",
      category: "actions",
      icon: <ArrowUp className="w-4 h-4 text-accent" />,
      action: () => {
        closePalette();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    // Socials
    {
      id: "social-github",
      title: "Follow on GitHub",
      subtitle: "Check my repositories (@MrAakil)",
      category: "socials",
      icon: <GithubIcon className="w-4 h-4 text-text-muted" />,
      action: () => {
        closePalette();
        window.open("https://github.com/MrAakil", "_blank");
      }
    },
    {
      id: "social-linkedin",
      title: "Connect on LinkedIn",
      subtitle: "Professional network connection",
      category: "socials",
      icon: <LinkedinIcon className="w-4 h-4 text-text-muted" />,
      action: () => {
        closePalette();
        window.open("https://www.linkedin.com/in/mohammed-aakil/", "_blank");
      }
    },
    {
      id: "social-email",
      title: "Send an Email",
      subtitle: "Open default mail client",
      category: "socials",
      icon: <Mail className="w-4 h-4 text-text-muted" />,
      action: () => {
        closePalette();
        window.location.href = "mailto:aakilmohammed213@gmail.com";
      }
    }
  ];

  // Filter items based on search input
  const filteredItems = commandItems.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
  );

  // Monitor keys for Ctrl+K, Cmd+K, arrow navigation, and enter key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle palette open/close with Cmd+K or Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) {
          closePalette();
        } else {
          openPalette();
        }
      }

      if (!isOpen) return;

      // Handle Arrow Navigation
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredItems.length));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % Math.max(1, filteredItems.length));
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          filteredItems[selectedIndex].action();
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        closePalette();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, selectedIndex, filteredItems]);

  // Set up backdrop click dismissal (closedby fallback for non-supporting browsers)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Detect native closedby support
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
          closePalette();
        }
      };

      dialog.addEventListener("click", handleBackdropClick);
      return () => dialog.removeEventListener("click", handleBackdropClick);
    }
  }, []);

  // Sync selected index when search changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [search]);

  return (
    <>
      {/* Floating K trigger button on navbar */}
      <button
        onClick={openPalette}
        className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 hover:border-primary/50 bg-white/5 hover:bg-white/10 text-xs text-text-muted hover:text-text-primary transition-all duration-300 pointer-events-auto"
        aria-label="Open Command Palette"
      >
        <Search className="w-3.5 h-3.5" />
        <span>Search</span>
        <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-mono border border-white/5">⌘K</kbd>
      </button>

      {/* Mobile search floating trigger */}
      <button
        onClick={openPalette}
        className="md:hidden flex items-center justify-center w-8 h-8 rounded-full border border-white/10 bg-white/5 text-text-muted pointer-events-auto"
        aria-label="Open Search"
      >
        <Search className="w-4 h-4" />
      </button>

      {/* Native Dialog Modal */}
      <dialog
        ref={dialogRef}
        closedby="any"
        onClose={closePalette}
        className="fixed inset-0 m-auto w-full max-w-xl rounded-2xl glassmorphism bg-[#050816]/95 border border-white/10 shadow-[0_24px_50px_rgba(0,0,0,0.8)] overflow-hidden focus:outline-none z-9999 text-text-primary p-0 backdrop:backdrop-blur-md"
        aria-labelledby="dialog-title"
      >
        <div className="flex flex-col h-full max-h-[450px]">
          {/* Header search input */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
            <Terminal className="w-4.5 h-4.5 text-secondary animate-pulse" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Type a command or search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-transparent text-sm text-text-primary focus:outline-none placeholder-white/40"
              aria-label="Search command palette"
            />
            <button
              onClick={closePalette}
              className="text-xs text-text-muted hover:text-text-primary px-2 py-1 rounded bg-white/5 border border-white/5"
            >
              ESC
            </button>
          </div>

          {/* List options */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1 scrollbar-thin">
            {filteredItems.length > 0 ? (
              filteredItems.map((item, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <button
                    key={item.id}
                    onClick={item.action}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`w-full flex items-center justify-between text-left px-3.5 py-2.5 rounded-xl transition-all duration-150 ${isSelected
                        ? "bg-white/10 border-l-2 border-secondary pl-3"
                        : "bg-transparent border-l-2 border-transparent pl-3.5 hover:bg-white/5"
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                        {item.icon}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-text-primary">{item.title}</div>
                        <div className="text-xs text-text-muted">{item.subtitle}</div>
                      </div>
                    </div>
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white/5 border border-white/5 text-text-muted">
                      {item.category}
                    </span>
                  </button>
                );
              })
            ) : (
              <div className="py-12 text-center text-sm text-text-muted">
                No matching commands found.
              </div>
            )}
          </div>

          {/* Footer controls */}
          <div className="flex justify-between items-center px-4 py-2 bg-white/2 border-t border-white/5 text-[10px] text-text-muted">
            <div className="flex items-center gap-4">
              <span>↑↓ Navigation</span>
              <span>↵ Select</span>
            </div>
            <div>
              <span>⌘K to toggle</span>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
