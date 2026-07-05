"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import confetti from "canvas-confetti";

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side validations
    if (!formState.name || !formState.email || !formState.message) {
      setStatus("error");
      setErrorMessage("Please fill out all required fields.");
      return;
    }

    setStatus("submitting");

    try {
      // Simulate API submit delay (e.g. sending to serverless handler)
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setStatus("success");
      setFormState({ name: "", email: "", subject: "", message: "" });

      // Trigger a gorgeous confetti burst to delight the user!
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 },
        colors: ["#4F8CFF", "#00E5FF", "#8B5CF6"]
      });
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMessage("An unexpected error occurred. Please try again later.");
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#050816]">
      {/* Background ambient light */}
      <div className="absolute right-[5%] bottom-[5%] w-[40vw] h-[40vw] ambient-glow-2 rounded-full opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Column: Info, Location, and Socials */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="text-xs uppercase tracking-widest text-secondary font-mono font-bold text-center lg:text-left">
                07 // Connectivity Node
              </h2>
              <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-glow-gradient text-center lg:text-left leading-tight">
                Let's Build Something Great.
              </h3>
              <p className="text-text-muted text-sm sm:text-base leading-relaxed text-center lg:text-left max-w-md">
                I am open to freelance collaborations, full-time contracts, research partnerships, or simply chatting about AI integrations.
              </p>
            </div>

            {/* Direct details cards */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/2 border border-white/5 hover:border-primary/20 transition-all duration-300">
                <div className="p-2.5 rounded-lg bg-primary/10 border border-primary/20 text-primary">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-text-muted uppercase tracking-wider">Direct Mail</div>
                  <a href="mailto:aakilmohammed213@gmail.com" className="text-sm font-bold text-text-primary hover:text-primary transition-colors">
                    aakilmohammed213@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/2 border border-white/5 hover:border-secondary/20 transition-all duration-300">
                <div className="p-2.5 rounded-lg bg-secondary/10 border border-secondary/20 text-secondary">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-text-muted uppercase tracking-wider">LinkedIn Connect</div>
                  <a href="https://www.linkedin.com/in/mohammed-aakil/" target="_blank" className="text-sm font-bold text-text-primary hover:text-secondary transition-colors">
                    linkedin.com/in/mohammed-aakil
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/2 border border-white/5 hover:border-accent/20 transition-all duration-300">
                <div className="p-2.5 rounded-lg bg-accent/10 border border-accent/20 text-accent">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-text-muted uppercase tracking-wider">Current Node</div>
                  <span className="text-sm font-bold text-text-primary">
                    Puttalam, Sri Lanka
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glassmorphism-card rounded-2xl p-6 sm:p-8"
            >
              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-semibold text-text-muted uppercase tracking-wider font-mono">
                      Your Name <span className="text-secondary">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-text-primary focus:outline-none focus:border-primary/50 transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-semibold text-text-muted uppercase tracking-wider font-mono">
                      Your Email <span className="text-secondary">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-text-primary focus:outline-none focus:border-primary/50 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs font-semibold text-text-muted uppercase tracking-wider font-mono">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formState.subject}
                    onChange={handleInputChange}
                    placeholder="Project inquiry / Say Hello"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-text-primary focus:outline-none focus:border-primary/50 transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-semibold text-text-muted uppercase tracking-wider font-mono">
                    Message Body <span className="text-secondary">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={handleInputChange}
                    placeholder="I want to discuss integrating a RAG pipeline into my web layout..."
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-text-primary focus:outline-none focus:border-primary/50 transition-colors resize-none"
                  />
                </div>

                {/* Status messages indicator */}
                {status === "error" && (
                  <div className="flex items-center gap-2 p-3.5 rounded-lg border border-red-500/20 bg-red-500/5 text-xs text-red-400 font-mono">
                    <AlertCircle className="w-4.5 h-4.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {status === "success" && (
                  <div className="flex items-center gap-2 p-3.5 rounded-lg border border-green-500/20 bg-green-500/5 text-xs text-green-400 font-mono animate-bounce">
                    <CheckCircle2 className="w-4.5 h-4.5" />
                    <span>Thank you! Your message was sent successfully.</span>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-primary to-accent hover:opacity-90 disabled:opacity-50 text-sm font-semibold rounded-xl text-white shadow-lg transition-all duration-300 transform active:scale-98"
                >
                  {status === "submitting" ? (
                    <div className="w-5 h-5 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                  ) : (
                    <>
                      <span>Transmit Message</span>
                      <Send className="w-4 h-4 text-white/80" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
