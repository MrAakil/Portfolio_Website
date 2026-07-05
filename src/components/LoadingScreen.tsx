"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

const TERMINAL_LOGS = [
  "Initializing portfolio context...",
  "Loading neural networks & synapses...",
  "Retrieving credentials (mraakil)...",
  "Connecting to University of Moratuwa node...",
  "Fetching project database: MrLaptop.lk...",
  "Compiling RAG pipeline: AI Physics Tutor...",
  "Injecting Three.js WebGL rendering engines...",
  "Applying custom Framer Motion physics...",
  "Synchronizing UI components with theme variables...",
  "System compiled successfully. Launching portfolio..."
];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [currentLog, setCurrentLog] = useState("");
  const [logIndex, setLogIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Increment progress organically
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        // Organic progress curve
        const increment = prev < 30 ? 4 : prev < 70 ? 2 : prev < 90 ? 1 : 3;
        return Math.min(prev + increment, 100);
      });
    }, 40);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Update logs based on progress ranges
    const index = Math.min(
      Math.floor((progress / 100) * TERMINAL_LOGS.length),
      TERMINAL_LOGS.length - 1
    );
    setLogIndex(index);
    setCurrentLog(TERMINAL_LOGS[index]);

    if (progress === 100) {
      const timeout = setTimeout(() => {
        setIsDone(true);
        // Wait for exit animation to complete before calling onComplete
        setTimeout(onComplete, 600);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          className="fixed inset-0 bg-[#050816] z-99999 flex flex-col justify-between p-6 sm:p-12 font-mono select-none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20, transition: { duration: 0.5, ease: "easeInOut" } }}
        >
          {/* Top Bar decoration */}
          <div className="flex justify-between items-center text-xs text-text-muted border-b border-white/5 pb-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500/80" />
              <span className="w-2 h-2 rounded-full bg-yellow-500/80" />
              <span className="w-2 h-2 rounded-full bg-green-500/80" />
              <span className="ml-2 font-semibold text-text-primary text-[10px] sm:text-xs">SYSTEM_BOOT_LOG</span>
            </div>
            <div className="text-[10px] sm:text-xs text-right">SECURE_CHANNEL: 2026.06.30</div>
          </div>

          {/* Center Content: Terminal Logs & Progress */}
          <div className="flex-1 flex flex-col justify-center max-w-2xl mx-auto w-full">
            <div className="space-y-4">
              <div className="text-secondary text-xs sm:text-sm font-semibold tracking-wider">
                &gt; ANTIGRAVITY ENGINE V1.0.0
              </div>

              {/* Log History */}
              <div className="h-40 overflow-hidden text-[11px] sm:text-sm text-text-muted space-y-1.5 flex flex-col justify-end">
                {TERMINAL_LOGS.slice(0, logIndex).map((log, idx) => (
                  <div key={idx} className="opacity-40">
                    <span className="text-primary font-bold">✓</span> {log}
                  </div>
                ))}
                <motion.div
                  key={logIndex}
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-text-primary flex items-center gap-2"
                >
                  <span className="text-secondary animate-pulse font-bold">&gt;</span>
                  {currentLog}
                  <span className="w-1.5 h-3.5 bg-secondary inline-block animate-pulse" />
                </motion.div>
              </div>

              {/* Progress Slider */}
              <div className="relative pt-6">
                <div className="flex justify-between mb-2 text-xs sm:text-sm">
                  <span className="text-text-muted">INITIALIZING CORE</span>
                  <span className="text-secondary font-bold font-mono">{progress}%</span>
                </div>
                <div className="w-full bg-white/5 h-[3px] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary via-secondary to-accent"
                    style={{ width: `${progress}%` }}
                    layoutId="progressBar"
                  />
                </div>
                {/* Radial Glow underneath progress */}
                <div
                  className="absolute left-0 right-0 top-0 bottom-0 pointer-events-none opacity-30 blur-2xl transition-all duration-300"
                  style={{
                    background: `radial-gradient(circle at ${progress}%, var(--color-secondary) 0%, transparent 60%)`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Bottom Bar: Brand details */}
          <div className="flex flex-col sm:flex-row justify-between items-center text-[10px] text-text-muted border-t border-white/5 pt-4 gap-2">
            <div>ANTIGRAVITY COGNITIVE CORE SYSTEM</div>
            <div className="flex gap-4">
              <span>LATENCY: 12MS</span>
              <span>R3F: VERIFIED</span>
              <span>TAILWIND_V4: ACTIVE</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
