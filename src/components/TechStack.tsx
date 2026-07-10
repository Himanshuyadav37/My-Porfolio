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
      title: 'Backend Engineering',
      icon: <Server className="w-5 h-5 text-white" />,
      skills: ['FastAPI', 'Node.js', 'Express.js', 'REST APIs', 'SQL'],
    },
    {
      title: 'Programming Languages',
      icon: <Code className="w-5 h-5 text-white" />,
      skills: ['Python', 'Java', 'SQL (PostgreSQL / MySQL)'],
    },
    {
      title: 'Frontend Development',
      icon: <AppWindow className="w-5 h-5 text-white" />,
      skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
    },
    {
      title: 'DevOps & Infrastructure',
      icon: <Cloud className="w-5 h-5 text-white" />,
      skills: ['Docker', 'Git', 'GitHub', 'GitHub Actions', 'CI/CD'],
    },
  ];

  return (
    <section id="tech-stack" className="py-24 px-6 max-w-6xl mx-auto border-t border-[#262626]">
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
              flex flex-col gap-6
              ${cat.highlighted ? 'lg:col-span-2 border-white/20 bg-gradient-to-br from-[#151515] to-[#1a1a1a]' : ''}
            `}
          >
            <div className="flex items-center gap-3 border-b border-[#262626] pb-4">
              <div className="p-2.5 bg-[#0B0B0B] border border-[#262626] rounded-lg">
                {cat.icon}
              </div>
              <h4 className="font-display font-semibold text-lg text-white">
                {cat.title}
              </h4>
              {cat.highlighted && (
                <span className="ml-auto text-[10px] uppercase tracking-wider font-semibold bg-white text-black px-2 py-0.5 rounded">
                  Core Focus
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2.5">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className={`
                    text-xs font-mono px-3 py-1.5 rounded-md border
                    ${
                      cat.highlighted
                        ? 'border-[#333333] hover:border-white/40 hover:text-white bg-[#0B0B0B]/40'
                        : 'border-[#262626] hover:border-[#404040] hover:text-white bg-[#0B0B0B]/20'
                    }
                    text-[#A1A1AA] transition-colors cursor-default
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
