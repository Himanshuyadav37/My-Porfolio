import React from 'react';
import { Github, Linkedin, ArrowRight, ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const handleDownloadResume = () => {
    window.open('/Himanshu_Resume.pdf', '_blank');
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-start px-6 pt-24 max-w-5xl mx-auto">
      {/* Subtle status badge */}
      <div className="flex items-center gap-2 px-3 py-1 bg-[#151515] border border-[#262626] rounded-full text-xs text-[#A1A1AA] mb-8 animate-pulse">
        <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
        <span>Seeking GenAI & Agentic AI Opportunities</span>
      </div>

      {/* Large Typographic Name */}
      <h1 className="font-display font-bold text-6xl sm:text-8xl tracking-tight text-white mb-6">
        Himanshu
      </h1>

      {/* Professional Headline */}
      <h2 className="font-display font-medium text-xl sm:text-3xl text-white max-w-3xl leading-snug mb-6">
        Generative AI Engineer <span className="text-[#A1A1AA]">|</span> AI Engineer <span className="text-[#A1A1AA]">|</span> Building Production-Ready AI Agents & LLM Applications
      </h2>

      {/* Brief Professional Intro */}
      <p className="text-base sm:text-lg text-[#A1A1AA] font-light max-w-2xl leading-relaxed mb-10">
        Computer Science student passionate about building production-grade AI systems using Large Language Models, Retrieval-Augmented Generation (RAG), Multi-Agent Systems, LangGraph, FastAPI, Docker, and modern AI infrastructure.
      </p>

      {/* Action Buttons & Socials */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-6 w-full sm:w-auto">
        <div className="flex items-center gap-4">
          <a
            href="#projects"
            className="flex items-center gap-2 bg-white text-[#0B0B0B] font-semibold text-sm px-6 py-3 rounded-lg hover:bg-neutral-200 transition-colors"
          >
            View Projects <ArrowRight className="w-4 h-4" />
          </a>
          <button
            onClick={handleDownloadResume}
            className="flex items-center gap-2 bg-[#151515] text-white border border-[#262626] font-semibold text-sm px-6 py-3 rounded-lg hover:bg-[#202020] transition-colors"
          >
            Download Resume
          </button>
        </div>

        {/* Social Icons with hairline dividers */}
        <div className="flex items-center gap-4 border-t sm:border-t-0 sm:border-l border-[#262626] pt-4 sm:pt-0 sm:pl-6">
          <a
            href="https://linkedin.com/in/ydvvhimanshu"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-[#A1A1AA] hover:text-white border border-transparent hover:border-[#262626] hover:bg-[#151515] rounded-lg transition-all"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="https://github.com/Himanshuyadav37"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-[#A1A1AA] hover:text-white border border-transparent hover:border-[#262626] hover:bg-[#151515] rounded-lg transition-all"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://leetcode.com/u/himanshu_yadavv/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-[#A1A1AA] hover:text-white border border-transparent hover:border-[#262626] hover:bg-[#151515] rounded-lg transition-all"
            aria-label="LeetCode Profile"
          >
            {/* Custom LeetCode SVG */}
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
