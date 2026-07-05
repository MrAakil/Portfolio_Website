"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Activity, Code2, Globe, Cpu, Hourglass } from "lucide-react";

interface StatItem {
  id: string;
  label: string;
  target: number;
  suffix: string;
  icon: React.ReactNode;
}

const STATS_DATA: StatItem[] = [
  {
    id: "projects",
    label: "Projects Completed",
    target: 3,
    suffix: "+",
    icon: <Globe className="w-5 h-5 text-primary" />
  },
  {
    id: "repos",
    label: "GitHub Repositories",
    target: 20,
    suffix: "",
    icon: <Code2 className="w-5 h-5 text-secondary" />
  },
  {
    id: "tech",
    label: "Technologies Learned",
    target: 32,
    suffix: "+",
    icon: <Activity className="w-5 h-5 text-accent" />
  },
  {
    id: "ai",
    label: "AI Applications Built",
    target: 4,
    suffix: "",
    icon: <Cpu className="w-5 h-5 text-secondary animate-pulse" />
  },
  {
    id: "years",
    label: "Years Coding",
    target: 1,
    suffix: "+",
    icon: <Hourglass className="w-5 h-5 text-primary" />
  }
];

function CountingNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000; // 2 seconds
    const startTime = performance.now();

    const updateCount = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing out curve
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      
      const currentVal = Math.floor(easeProgress * target);
      setCount(currentVal);

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(updateCount);
  }, [isInView, target]);

  return (
    <span ref={ref} className="text-4xl sm:text-5xl font-black tracking-tight text-white font-mono">
      {count}
      <span className="text-secondary font-extrabold">{suffix}</span>
    </span>
  );
}

export default function Achievements() {
  return (
    <section className="py-20 relative overflow-hidden bg-[#050816] border-y border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(0,229,255,0.03),transparent)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8">
          {STATS_DATA.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="glassmorphism-card rounded-xl p-5 flex flex-col justify-between items-center text-center space-y-4 relative group"
            >
              {/* Top border neon line glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-[2px] bg-primary group-hover:w-full transition-all duration-500 rounded-full" />

              <div className="p-2.5 rounded-full bg-white/5 border border-white/10 group-hover:bg-primary/10 transition-colors">
                {stat.icon}
              </div>

              <div className="flex flex-col items-center">
                <CountingNumber target={stat.target} suffix={stat.suffix} />
                <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-text-muted mt-2">
                  {stat.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
