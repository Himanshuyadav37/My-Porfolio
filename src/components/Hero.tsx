import React from 'react';
import { Github, Linkedin, ArrowRight, ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const handleDownloadResume = () => {
    window.open('/Himanshu_Resume.pdf', '_blank');
  };

  return (
    <section className="relative min-h-[95vh] flex flex-col justify-center items-start px-6 pt-28 max-w-5xl mx-auto overflow-visible">
      {/* Premium ambient backdrop light & grids */}
      <div className="absolute inset-0 bg-grid-dots [mask-image:radial-gradient(ellipse_at_center,white_30%,transparent_80%)] opacity-60 pointer-events-none -z-20" />
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] bg-white/5 rounded-full ambient-glow pointer-events-none -z-10 animate-float" />
      <div className="absolute bottom-[10%] left-[-10%] w-[250px] h-[250px] bg-white/[0.02] rounded-full ambient-glow pointer-events-none -z-10" />

      {/* Subtle status badge with custom dual-ring pulse */}
      <div className="flex items-center gap-2.5 px-3.5 py-1.5 bg-[#151515] border border-white/5 rounded-full text-xs text-[#A1A1AA] mb-8 shadow-md shadow-black/40 hover:border-white/10 transition-colors duration-300">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-70"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
        </span>
        <span className="font-medium tracking-wide">Seeking GenAI & Agentic AI Opportunities</span>
      </div>

      {/* Large Typographic Name with Premium Gradient */}
      <h1 className="font-display font-bold text-7xl sm:text-9xl tracking-tight text-white mb-6 select-none text-gradient leading-none">
        Himanshu
      </h1>

      {/* Professional Headline */}
      <h2 className="font-display font-medium text-2xl sm:text-3xl text-white max-w-3xl leading-snug mb-6 tracking-tight">
        Generative AI Engineer <span className="text-white/20">|</span> Full-Stack & Software Engineer <span className="text-white/20">|</span> Building Production-Ready AI Agents & LLM Applications
      </h2>

      {/* Brief Professional Intro */}
      <p className="text-base sm:text-lg text-[#A1A1AA] font-light max-w-2xl leading-relaxed mb-10">
        Computer Science student passionate about building production-grade AI systems, multi-agent workflows, and robust MERN stack applications. I combine Generative AI models with clean software engineering principles to deploy end-to-end intelligent solutions.
      </p>

      {/* Action Buttons & Socials */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-6 w-full sm:w-auto">
        <div className="flex items-center gap-4">
          <a
            href="#projects"
            className="group flex items-center gap-2 bg-white text-[#0B0B0B] font-semibold text-sm px-6 py-3.5 rounded-lg hover:bg-neutral-200 transition-all hover:scale-105 active:scale-95 shadow-md shadow-white/5"
          >
            View Projects <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
          <button
            onClick={handleDownloadResume}
            className="flex items-center gap-2 bg-[#151515] text-white border border-[#262626] hover:border-white/20 font-semibold text-sm px-6 py-3.5 rounded-lg hover:bg-[#1a1a1a] transition-all hover:scale-105 active:scale-95 shadow-sm"
          >
            Download Resume
          </button>
        </div>

        {/* Social Icons with hairline dividers */}
        <div className="flex items-center gap-4 border-t sm:border-t-0 sm:border-l border-white/5 pt-4 sm:pt-0 sm:pl-6">
          <a
            href="https://linkedin.com/in/ydvvhimanshu"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 text-[#A1A1AA] hover:text-white border border-transparent hover:border-white/10 hover:bg-[#151515] rounded-lg transition-all hover:-translate-y-0.5 active:translate-y-0"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="https://github.com/Himanshuyadav37"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 text-[#A1A1AA] hover:text-white border border-transparent hover:border-white/10 hover:bg-[#151515] rounded-lg transition-all hover:-translate-y-0.5 active:translate-y-0"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://leetcode.com/u/himanshu_yadavv/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 text-[#A1A1AA] hover:text-white border border-transparent hover:border-white/10 hover:bg-[#151515] rounded-lg transition-all hover:-translate-y-0.5 active:translate-y-0"
            aria-label="LeetCode Profile"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 fill-current"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.211.467-1.677 0L6.753 15.65a1.17 1.17 0 0 1 0-1.677l2.697-2.607c.466-.467 1.211-.467 1.677 0l4.975 4.89c.467.466.467 1.211 0 1.677zm3.623-11.8a1.17 1.17 0 0 0-1.677 0l-5.32 5.127a1.17 1.17 0 0 0 0 1.677l5.32 5.127a1.17 1.17 0 0 0 1.677 0 1.17 1.17 0 0 0 0-1.677l-4.48-4.29 4.48-4.29a1.17 1.17 0 0 0 0-1.677z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Decorative arrow down to next section */}
      <div className="absolute bottom-8 left-6 hidden sm:flex items-center gap-2 text-xs text-[#A1A1AA] font-light">
        <ArrowDown className="w-4 h-4 animate-bounce" />
        <span>Scroll to explore</span>
      </div>
    </section>
  );
};
