import React from 'react';
import { Card } from './ui/Card';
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
      icon: <Cpu className="w-5 h-5 text-white" />,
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
      icon: <Server className="w-5 h-5 text-white" />,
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
    <section id="tech-stack" className="py-24 px-6 max-w-6xl mx-auto border-t border-white/5">
      <div className="mb-12">
        <span className="text-xs uppercase tracking-widest text-[#A1A1AA] font-semibold font-display">
          02 / Expertise
        </span>
        <h3 className="font-display font-semibold text-3xl sm:text-4xl text-white mt-4">
          Tech Stack & Capabilities
        </h3>
        <p className="text-sm text-[#A1A1AA] mt-2 font-light">
          A curated taxonomy of my core competencies, from prompt to production pipeline.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Core highlight: GenAI Section spans 2 columns */}
        {categories.map((cat, idx) => (
          <Card
            key={idx}
            glow
            hoverEffect
            className={`
              flex flex-col gap-6 transition-all duration-300
              ${cat.highlighted ? 'lg:col-span-2 border-white/10 bg-gradient-to-br from-[#151515] to-[#1a1c1e] shadow-lg shadow-black/40' : 'border-[#262626]'}
            `}
          >
            <div className="flex items-center gap-3 border-b border-white/5 pb-4">
              <div className="p-2.5 bg-[#0B0B0B] border border-white/5 rounded-lg shadow-inner">
                {cat.icon}
              </div>
              <h4 className="font-display font-semibold text-lg text-white">
                {cat.title}
              </h4>
              {cat.highlighted && (
                <span className="ml-auto text-[9px] uppercase tracking-widest font-bold bg-white text-black px-2.5 py-1 rounded-full shadow-sm">
                  Core Focus
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className={`
                    text-xs font-mono px-3 py-1.5 rounded-md border transition-all duration-200 cursor-default select-none
                    ${
                      cat.highlighted
                        ? 'border-white/10 text-white/80 hover:text-white hover:border-white/30 hover:bg-white/5 bg-[#0B0B0B]/40'
                        : 'border-white/5 text-[#A1A1AA] hover:text-white hover:border-white/20 hover:bg-white/[0.02] bg-[#0b0b0b]/20'
                    }
                  `}
                >
                  {skill}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};
