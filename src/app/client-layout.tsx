"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);

  // Framer Motion scroll progress indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      <CustomCursor />
      
      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <>
          {/* Scroll progress indicator */}
          <motion.div
            style={{ scaleX }}
            className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary via-secondary to-accent origin-left z-99999"
          />

          {/* Glowing background highlights */}
          <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            <div className="absolute top-[10%] left-[-10%] w-[50vw] h-[50vw] rounded-full ambient-glow-1 animate-pulse-slow opacity-60" />
            <div className="absolute bottom-[20%] right-[-15%] w-[45vw] h-[45vw] rounded-full ambient-glow-2 animate-pulse-slow opacity-40" />
            <div className="absolute top-[50%] left-[30%] w-[35vw] h-[35vw] rounded-full ambient-glow-3 animate-pulse-slow opacity-30" />
          </div>

          <Navbar />

          <main className="relative flex-1 z-10">{children}</main>
        </>
      )}
    </>
  );
}
