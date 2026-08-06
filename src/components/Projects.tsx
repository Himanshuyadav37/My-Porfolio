import React from 'react';
import { Card } from './ui/Card';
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
      description: 'An enterprise-grade AI platform capable of planning, writing, debugging, testing, documenting, and managing complex software codebases. Utilizes multiple specialized AI agents coordinated through stateful LangGraph workflows to mimic a full engineering team.',
      tech: ['FastAPI', 'React', 'LangGraph', 'LangChain', 'MongoDB', 'Docker', 'JWT', 'ChromaDB', 'Groq', 'Python'],
      features: [
        'Multi-Agent Workflow coordination',
        'Specialized Planner & Coder Agents',
        'Automated Debugger & Tester feedback loops',
        'Short/Long-term Project Memory',
        'Advanced Code-RAG context mapping',
        'JWT Auth & Persistent Workspace storage'
      ],
      githubUrl: 'https://github.com/Himanshuyadav37/NeuroForge',
      demoUrl: 'https://neuroforge-rouge.vercel.app/login',
    },
    {
      id: '02',
      title: 'Acadly AI',
      tagline: 'AI-Powered Learning & Interview Preparation Platform',
      description: 'An adaptive personalized educational assistant. Supports automatic summaries, coding feedback, custom quiz generation, algorithmic roadmap generation, mock interviews with dynamic feedback, and customized multi-mode tutoring.',
      tech: ['FastAPI', 'React', 'OpenAI APIs', 'LlamaIndex', 'ChromaDB', 'Tailwind CSS', 'PostgreSQL', 'Python'],
      features: [
        'Multi-mode personalized AI Tutor',
        'Real-time interactive Coding Assistant',
        'Automatic Quiz & Flashcard generation',
        'Mock Interview Mode with instant evaluation',
        'Roadmap & curriculum planner',
        'Notes summary & Revision scheduling'
      ],
      githubUrl: 'https://github.com/Himanshuyadav37/acadly',
      demoUrl: 'https://acadly-main.onrender.com/',
    },
    {
      id: '03',
      title: 'ArchGuard AI',
      tagline: 'Multi-Agent AI Code Review & Architecture Analysis Platform',
      description: 'A static analysis and architecture reviewer that ingests code repositories to map dependencies, flags architectural design violations, checks for security anti-patterns, and offers automated PR reviews through coordination of auditing agents.',
      tech: ['Python', 'FastAPI', 'LangGraph', 'Pinecone', 'GitHub API', 'Docker', 'React', 'Space Grotesk'],
      features: [
        'Repository structure parsing & graph rendering',
        'Automated Pull Request reviewing agents',
        'Architectural design pattern recognition',
        'Refactoring suggestion generation',
        'Pinecone-based codebase vector caching',
        'Standardized compliance reporting'
      ],
      githubUrl: 'https://github.com/Himanshuyadav37/Multi-Agent-Software-Architecture-Reviewer',
      demoUrl: 'https://multi-agent-software-architecture-reviewer-mnjp9eata2f5bpbg9xl.streamlit.app/',
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto border-t border-white/5">
      <div className="mb-16">
        <span className="text-xs uppercase tracking-widest text-[#A1A1AA] font-semibold font-display">
          03 / Work
        </span>
        <h3 className="font-display font-semibold text-3xl sm:text-4xl text-white mt-4">
          Featured Projects
        </h3>
        <p className="text-sm text-[#A1A1AA] mt-2 font-light">
          A showcase of multi-agent workflows, semantic search, and robust backend engineering.
        </p>
      </div>

      <div className="flex flex-col gap-12">
        {projectsList.map((project) => (
          <Card key={project.id} glow hoverEffect className="p-8 sm:p-10 flex flex-col lg:flex-row gap-8 lg:gap-12 border-[#262626]">
            {/* Left: Metadata & Descriptions */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 text-xs font-mono text-[#A1A1AA] mb-4 select-none">
                  <span>PROJECT {project.id}</span>
                  <span className="w-1 h-1 bg-white/10 rounded-full"></span>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-emerald-400 font-medium">Active Build</span>
                </div>
                <h4 className="font-display font-bold text-2.5xl sm:text-3xl text-white mb-2 tracking-tight">
                  {project.title}
                </h4>
                <p className="text-xs text-[#A1A1AA] uppercase tracking-wider font-semibold font-display mb-4">
                  {project.tagline}
                </p>
                <p className="text-sm text-[#A1A1AA] font-light leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              {/* Technologies used */}
              <div className="flex flex-wrap gap-2 mb-6 lg:mb-0">
                {project.tech.map((t) => (
                  <span key={t} className="text-[10px] font-mono border border-white/5 bg-[#0B0B0B]/85 text-[#A1A1AA] hover:text-white hover:border-white/20 px-2.5 py-1 rounded-full transition-colors cursor-default">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Key Features & Call to actions */}
            <div className="flex-1 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/5 pt-8 lg:pt-0 lg:pl-12">
              <div>
                <h5 className="text-xs font-mono uppercase tracking-wider text-white mb-4">
                  Key Capabilities
                </h5>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {project.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-xs text-[#A1A1AA] font-light leading-snug">
                      <span className="flex items-center justify-center p-0.5 bg-white/10 rounded-full text-white shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-semibold text-[#A1A1AA] hover:text-white transition-colors duration-200"
                >
                  <Github className="w-4 h-4" /> Codebase
                </a>
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#0B0B0B] bg-white hover:bg-neutral-200 px-4 py-2.5 rounded transition-all hover:scale-105 active:scale-95 ml-auto"
                  >
                    Live Demo <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-[10px] font-mono text-neutral-600 uppercase ml-auto tracking-wider font-semibold">
                    Internal Deployment
                  </span>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};
