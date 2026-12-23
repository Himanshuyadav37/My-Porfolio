import React from 'react';
import { Card } from './ui/Card';
import { Reveal } from './ui/Reveal';
import { ExternalLink, Github, Check } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  features: string[];
  githubUrl: string;
  demoUrl?: string;
}

export const Projects: React.FC = () => {
  const projectsList: Project[] = [
    {
      id: '01',
      title: 'NeuroForge AI',
      tagline: 'Autonomous Multi-Agent AI Software Engineering Platform',
      description:
        'An enterprise-grade AI platform capable of planning, writing, debugging, testing, documenting, and managing complex software codebases. Utilizes multiple specialized AI agents coordinated through stateful LangGraph workflows to mimic a full engineering team.',
      tech: ['FastAPI', 'React', 'LangGraph', 'LangChain', 'MongoDB', 'Docker', 'JWT', 'ChromaDB', 'Groq', 'Python'],
      features: [
        'Multi-Agent Workflow coordination',
        'Specialized Planner & Coder Agents',
        'Automated Debugger & Tester feedback loops',
        'Short/Long-term Project Memory',
        'Advanced Code-RAG context mapping',
        'JWT Auth & Persistent Workspace storage',
      ],
      githubUrl: 'https://github.com/Himanshuyadav37/NeuroForge',
      demoUrl: 'https://neuroforge-rouge.vercel.app/login',
    },
    {
      id: '02',
      title: 'Acadly AI',
      tagline: 'AI-Powered Learning & Interview Preparation Platform',
      description:
        'An adaptive personalized educational assistant. Supports automatic summaries, coding feedback, custom quiz generation, algorithmic roadmap generation, mock interviews with dynamic feedback, and customized multi-mode tutoring.',
      tech: ['FastAPI', 'React', 'OpenAI APIs', 'LlamaIndex', 'ChromaDB', 'Tailwind CSS', 'PostgreSQL', 'Python'],
      features: [
        'Multi-mode personalized AI Tutor',
        'Real-time interactive Coding Assistant',
        'Automatic Quiz & Flashcard generation',
        'Mock Interview Mode with instant evaluation',
        'Roadmap & curriculum planner',
        'Notes summary & Revision scheduling',
      ],
      githubUrl: 'https://github.com/Himanshuyadav37/acadly',
      demoUrl: 'https://acadly-main.onrender.com/',
    },
    {
      id: '03',
      title: 'ArchGuard AI',
      tagline: 'Multi-Agent AI Code Review & Architecture Analysis Platform',
      description:
        'A static analysis and architecture reviewer that ingests code repositories to map dependencies, flags architectural design violations, checks for security anti-patterns, and offers automated PR reviews through coordination of auditing agents.',
      tech: ['Python', 'FastAPI', 'LangGraph', 'Pinecone', 'GitHub API', 'Docker', 'React', 'Space Grotesk'],
      features: [
        'Repository structure parsing & graph rendering',
        'Automated Pull Request reviewing agents',
        'Architectural design pattern recognition',
        'Refactoring suggestion generation',
        'Pinecone-based codebase vector caching',
        'Standardized compliance reporting',
      ],
      githubUrl: 'https://github.com/Himanshuyadav37/Multi-Agent-Software-Architecture-Reviewer',
      demoUrl: 'https://multi-agent-software-architecture-reviewer-mnjp9eata2f5bpbg9xl.streamlit.app/',
    },
  ];

  return (
    <section id="projects" className="py-24 sm:py-32 px-6 max-w-6xl mx-auto border-t border-white/[0.06]">
      <Reveal className="mb-14 sm:mb-16">
        <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold">
          03 / Featured Work
        </span>
        <h3 className="font-display font-bold text-3xl sm:text-4xl text-white mt-3 tracking-tight">
          Featured Projects
        </h3>
        <p className="text-sm sm:text-base text-[#94A3B8] mt-2 font-light max-w-xl">
          A showcase of multi-agent workflows, semantic search, and robust backend engineering.
        </p>
      </Reveal>

      <div className="flex flex-col gap-10">
        {projectsList.map((project, idx) => (
          <Reveal key={project.id} delay={0.08 * idx}>
            <Card className="p-6 sm:p-10">
              <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                {/* Left: Metadata & Description */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#94A3B8] mb-4">
                      <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-white">
                        PROJECT {project.id}
                      </span>
                      <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                        </span>
                        Active Build
                      </span>
                    </div>

                    <h4 className="font-display font-bold text-2xl sm:text-3xl text-white mb-2 tracking-tight">
                      {project.title}
                    </h4>
                    <p className="text-xs text-indigo-300/90 uppercase tracking-wider font-semibold font-display mb-4">
                      {project.tagline}
                    </p>
                    <p className="text-sm text-[#94A3B8] font-light leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Pills */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono border border-white/[0.08] bg-[#060608]/80 text-[#94A3B8] hover:text-white hover:border-white/25 px-2.5 py-1 rounded-md transition-colors cursor-default"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Key Features & Action Links */}
                <div className="lg:w-[340px] shrink-0 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-white/[0.06] pt-6 lg:pt-0 lg:pl-8">
                  <div>
                    <h5 className="text-xs font-mono uppercase tracking-wider text-white/80 mb-4">
                      Key Architecture
                    </h5>
                    <ul className="space-y-2.5">
                      {project.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-xs text-[#94A3B8] font-light">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 pt-2">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-white text-[#060608] font-semibold text-xs px-4 py-3 rounded-xl hover:bg-neutral-200 transition-all hover:scale-[1.02] active:scale-[0.98]"
                      >
                        Live Demo <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 bg-[#060608] text-white border border-white/15 hover:border-white/30 font-semibold text-xs px-4 py-3 rounded-xl hover:bg-white/5 transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <Github className="w-3.5 h-3.5" /> Source
                    </a>
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
