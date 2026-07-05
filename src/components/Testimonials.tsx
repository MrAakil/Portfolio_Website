"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageSquare, Quote, Star } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}

const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "test-1",
    name: "Malith Fernando",
    role: "Founder & CEO",
    company: "Lanka Tech Ventures",
    content: "Mraakil delivered a highly premium, custom e-commerce infrastructure for our high-end retail sector. His knowledge in blending 3D showroom elements with robust Python backends is truly world-class.",
    rating: 5
  },
  {
    id: "test-2",
    name: "Dr. Ruwan Perera",
    role: "Senior Lecturer",
    company: "University of Moratuwa",
    content: "Mraakil demonstrates an exceptional aptitude for resolving computational bottlenecks. His AI tutor RAG implementation maps complex curricula into efficient vector query stores with ease.",
    rating: 5
  },
  {
    id: "test-3",
    name: "Sarah Jenkins",
    role: "CTO & Co-Founder",
    company: "Synapse AI (SF Startup)",
    content: "We contracted Mraakil to prototype our document classification pipeline using Groq and Vision models. His code architecture was clean, well-containerized, and delivered ahead of schedule.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#050816] border-t border-white/5">
      {/* Background glow highlights */}
      <div className="absolute left-[5%] top-[20%] w-[35vw] h-[35vw] ambient-glow-1 rounded-full opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-xs uppercase tracking-widest text-secondary font-mono font-bold">
            06 // Client Appraisals
          </h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-glow-gradient">
            Testimonials & Reviews
          </h3>
          <p className="text-text-muted text-sm sm:text-base max-w-xl mx-auto">
            Feedback from startup founders, tech leaders, and academic mentors on my software engineering projects.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="glassmorphism-card rounded-2xl p-6 flex flex-col justify-between relative group"
            >
              {/* Quote bubble absolute icon decoration */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-white/5 group-hover:text-primary/10 transition-colors duration-300 pointer-events-none" />

              <div className="space-y-4">
                {/* Rating Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>

                <p className="text-sm sm:text-base text-text-muted leading-relaxed italic">
                  "{item.content}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-white/5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white font-bold text-sm shadow-md">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-text-primary group-hover:text-primary transition-colors">
                    {item.name}
                  </h4>
                  <p className="text-xs text-text-muted font-mono">
                    {item.role}, <span className="text-secondary">{item.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
