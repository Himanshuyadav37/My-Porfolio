import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, ArrowRight, ArrowDown, Download, Cpu, GitBranch, Layers } from 'lucide-react';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const handleDownloadResume = () => {
    onOpenResume();
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 pt-28 pb-16 max-w-6xl mx-auto">
      {/* Architectural Background & Ambient Glows */}
      <div className="absolute inset-0 bg-grid-architectural [mask-image:radial-gradient(ellipse_at_center,white_25%,transparent_75%)] opacity-70 pointer-events-none -z-20" />
      <div className="absolute top-[15%] right-[-5%] w-[380px] h-[380px] bg-indigo-500/10 ambient-glow -z-10 animate-float-slow" />
      <div className="absolute bottom-[10%] left-[-5%] w-[300px] h-[300px] bg-emerald-500/10 ambient-glow -z-10 animate-float-slow" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Editorial Intro */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#0E0E12]/90 border border-white/10 rounded-full text-xs text-[#94A3B8] mb-7 shadow-lg backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="font-medium tracking-wide text-white/90">
              Seeking GenAI & Agentic AI Opportunities
            </span>
          </motion.div>

          {/* Hero Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold text-6xl sm:text-7xl lg:text-8xl tracking-tight text-gradient leading-[0.95] mb-6 select-none"
          >
            Himanshu
          </motion.h1>

          {/* Role Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-medium text-xl sm:text-2xl lg:text-[26px] text-white/95 max-w-2xl leading-snug mb-5 tracking-tight"
          >
            Generative AI Engineer <span className="text-white/25 mx-1">|</span> Full-Stack & Software Engineer <span className="text-white/25 mx-1">|</span> Production AI Agents
          </motion.h2>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base text-[#94A3B8] font-light max-w-xl leading-relaxed mb-9"
          >
            Computer Science student passionate about building production-grade AI systems, multi-agent workflows, and robust MERN stack applications. I combine Generative AI models with clean software engineering principles to deploy end-to-end intelligent solutions.
          </motion.p>

          {/* Actions & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row sm:items-center gap-5 w-full sm:w-auto"
          >
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group flex items-center justify-center gap-2 bg-white text-[#060608] font-semibold text-sm px-6 py-3.5 rounded-full hover:bg-neutral-200 transition-all hover:scale-[1.03] active:scale-[0.98] shadow-[0_0_25px_rgba(255,255,255,0.15)]"
              >
                View Projects
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <button
                onClick={handleDownloadResume}
                className="flex items-center justify-center gap-2 bg-[#0E0E12] text-white border border-white/15 hover:border-white/30 font-semibold text-sm px-6 py-3.5 rounded-full hover:bg-white/5 transition-all hover:scale-[1.03] active:scale-[0.98]"
              >
                <Download className="w-4 h-4 text-[#94A3B8]" />
                Resume
              </button>
            </div>

            <div className="flex items-center gap-2.5 sm:border-l sm:border-white/10 sm:pl-5 pt-2 sm:pt-0">
              <a
                href="https://linkedin.com/in/ydvvhimanshu"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 text-[#94A3B8] hover:text-white bg-[#0E0E12] border border-white/10 hover:border-white/25 rounded-full transition-all hover:-translate-y-0.5"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/Himanshuyadav37"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 text-[#94A3B8] hover:text-white bg-[#0E0E12] border border-white/10 hover:border-white/25 rounded-full transition-all hover:-translate-y-0.5"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://leetcode.com/u/himanshu_yadavv/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 text-[#94A3B8] hover:text-white bg-[#0E0E12] border border-white/10 hover:border-white/25 rounded-full transition-all hover:-translate-y-0.5"
                aria-label="LeetCode Profile"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.211.467-1.677 0L6.753 15.65a1.17 1.17 0 0 1 0-1.677l2.697-2.607c.466-.467 1.211-.467 1.677 0l4.975 4.89c.467.466.467 1.211 0 1.677zm3.623-11.8a1.17 1.17 0 0 0-1.677 0l-5.32 5.127a1.17 1.17 0 0 0 0 1.677l5.32 5.127a1.17 1.17 0 0 0 1.677 0 1.17 1.17 0 0 0 0-1.677l-4.48-4.29 4.48-4.29a1.17 1.17 0 0 0 0-1.677z" />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Interactive AI Architecture Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative rounded-2xl bg-[#0E0E12]/90 border border-white/10 p-6 shadow-2xl backdrop-blur-xl overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent" />

            {/* Terminal Header */}
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.06]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              </div>
              <span className="text-[11px] font-mono text-[#94A3B8]">agent_runtime.py</span>
            </div>

            {/* Architecture Nodes */}
            <div className="space-y-3.5">
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#060608]/80 border border-white/[0.06]">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                    <GitBranch className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">LangGraph Orchestrator</p>
                    <p className="text-[11px] font-mono text-[#94A3B8]">Stateful Multi-Agent Loop</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                  ACTIVE
                </span>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#060608]/80 border border-white/[0.06]">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">Hybrid RAG Pipeline</p>
                    <p className="text-[11px] font-mono text-[#94A3B8]">ChromaDB & Pinecone Vectors</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-white/70">v2.4</span>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#060608]/80 border border-white/[0.06]">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-white">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">FastAPI + Docker</p>
                    <p className="text-[11px] font-mono text-[#94A3B8]">Async Production Backend</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-white/70">99.9%</span>
              </div>
            </div>

            {/* Bottom Metrics */}
            <div className="mt-5 pt-4 border-t border-white/[0.06] grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-base font-display font-bold text-white">3+</p>
                <p className="text-[10px] font-mono text-[#94A3B8]">AI Platforms</p>
              </div>
              <div className="border-x border-white/[0.06]">
                <p className="text-base font-display font-bold text-white">150+</p>
                <p className="text-[10px] font-mono text-[#94A3B8]">LeetCode</p>
              </div>
              <div>
                <p className="text-base font-display font-bold text-white">8.10</p>
                <p className="text-[10px] font-mono text-[#94A3B8]">CGPA</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="mt-12 lg:mt-16 flex items-center gap-2 text-xs text-[#94A3B8] font-mono"
      >
        <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        <span>Scroll to explore</span>
      </motion.div>
    </section>
  );
};
