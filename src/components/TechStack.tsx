import React from 'react';
import { Card } from './ui/Card';
import { Reveal } from './ui/Reveal';
import { Cpu, Code, Server, AppWindow, Cloud } from 'lucide-react';

interface TechCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
  highlighted?: boolean;
}

export const TechStack: React.FC = () => {
  const categories: TechCategory[] = [
    {
      title: 'AI & Generative AI',
      icon: <Cpu className="w-5 h-5 text-indigo-400" />,
      highlighted: true,
      skills: [
        'LLMs',
        'Prompt Engineering',
        'LangChain',
        'LangGraph',
        'RAG',
        'Advanced RAG',
        'AI Agents',
        'Multi-Agent Systems',
        'Agent Memory',
        'Tool Calling',
        'MCP (Model Context Protocol)',
        'Hugging Face',
        'Transformers',
        'Vector Databases',
        'ChromaDB',
        'Pinecone',
        'LlamaIndex',
        'OpenAI APIs',
        'Groq APIs',
        'Embeddings',
      ],
    },
    {
      title: 'Backend & MERN Stack',
      icon: <Server className="w-5 h-5 text-emerald-400" />,
      skills: ['FastAPI', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'REST APIs', 'SQL'],
    },
    {
      title: 'Software Engineering & Core CS',
      icon: <Code className="w-5 h-5 text-white" />,
      skills: ['Data Structures & Algorithms (DSA)', 'Object-Oriented Programming (OOP)', 'Python', 'Java', 'SQL (PostgreSQL / MySQL)'],
    },
    {
      title: 'Frontend Development',
      icon: <AppWindow className="w-5 h-5 text-white" />,
      skills: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
    },
    {
      title: 'DevOps & Infrastructure',
      icon: <Cloud className="w-5 h-5 text-white" />,
      skills: ['Docker', 'Git', 'GitHub', 'GitHub Actions', 'CI/CD'],
    },
  ];

  return (
    <section id="tech-stack" className="py-24 sm:py-32 px-6 max-w-6xl mx-auto border-t border-white/[0.06]">
      <Reveal className="mb-12 sm:mb-14">
        <span className="text-xs font-mono uppercase tracking-widest text-indigo-400 font-semibold">
          02 / Expertise
        </span>
        <h3 className="font-display font-bold text-3xl sm:text-4xl text-white mt-3 tracking-tight">
          Tech Stack & Capabilities
        </h3>
        <p className="text-sm sm:text-base text-[#94A3B8] mt-2 font-light max-w-xl">
          A curated taxonomy of my core competencies, from prompt engineering to production pipelines.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {categories.map((cat, idx) => (
          <Reveal
            key={cat.title}
            delay={0.06 * idx}
            className={cat.highlighted ? 'lg:col-span-2' : ''}
          >
            <Card
              className={`h-full flex flex-col gap-6 ${
                cat.highlighted
                  ? 'border-indigo-500/20 bg-gradient-to-br from-[#0E0E12] via-[#11121A] to-[#0E0E12]'
                  : ''
              }`}
            >
              <div className="flex items-center gap-3 border-b border-white/[0.06] pb-4">
                <div className="p-2.5 bg-[#060608] border border-white/10 rounded-xl shadow-inner">
                  {cat.icon}
                </div>
                <h4 className="font-display font-semibold text-base sm:text-lg text-white">
                  {cat.title}
                </h4>
                {cat.highlighted && (
                  <span className="ml-auto text-[10px] font-mono uppercase tracking-widest font-semibold bg-white text-[#060608] px-2.5 py-1 rounded-full">
                    Core Focus
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`
                      text-xs font-mono px-3 py-1.5 rounded-lg border transition-all duration-200 cursor-default select-none
                      ${
                        cat.highlighted
                          ? 'border-white/10 text-white/85 hover:text-white hover:border-indigo-400/40 hover:bg-indigo-500/10 bg-[#060608]/60'
                          : 'border-white/[0.06] text-[#94A3B8] hover:text-white hover:border-white/20 hover:bg-white/[0.04] bg-[#060608]/40'
                      }
                    `}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
