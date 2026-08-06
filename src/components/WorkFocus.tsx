import React from 'react';
import { Card } from './ui/Card';
import { Bot, Sparkles, Network, Search, Cpu, RefreshCw, Terminal, Eye } from 'lucide-react';

interface FocusItem {
  index: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

export const WorkFocus: React.FC = () => {
  const focusAreas: FocusItem[] = [
    {
      index: '01',
      title: 'AI Agents',
      desc: 'Designing stateful, autonomous systems capable of planning, executing tools, and correcting their own errors.',
      icon: <Bot className="w-4 h-4 text-white" />
    },
    {
      index: '02',
      title: 'Generative AI',
      desc: 'Developing specialized applications leveraging frontier models to generate structured outputs and reason about complex tasks.',
      icon: <Sparkles className="w-4 h-4 text-white" />
    },
    {
      index: '03',
      title: 'LangGraph Workflows',
      desc: 'Constructing robust, cyclic multi-agent loops and hierarchical supervisor nodes that enforce predictability and control state.',
      icon: <Network className="w-4 h-4 text-white" />
    },
    {
      index: '04',
      title: 'RAG Pipelines',
      desc: 'Building performant indexes and vector retrievals incorporating hybrid lexical/semantic queries and re-ranking.',
      icon: <Search className="w-4 h-4 text-white" />
    },
    {
      index: '05',
      title: 'FastAPI APIs',
      desc: 'Writing production-ready asynchronous Python endpoints featuring background tasks, clean middleware, and typed schemas.',
      icon: <Terminal className="w-4 h-4 text-white" />
    },
    {
      index: '06',
      title: 'AI Automation',
      desc: 'Automating developer workflows, architectural validation, and content creation using coordinate model interfaces.',
      icon: <RefreshCw className="w-4 h-4 text-white" />
    },
    {
      index: '07',
      title: 'LLM Applications',
      desc: 'Deploying robust text-generation, code-writing, and reasoning tools tailored for specific business and educational tasks.',
      icon: <Cpu className="w-4 h-4 text-white" />
    },
    {
      index: '08',
      title: 'Production AI Systems',
      desc: 'Structuring application deployments with containerized Docker environments, secure telemetry, and prompt caching.',
      icon: <Eye className="w-4 h-4 text-white" />
    }
  ];

  return (
    <section id="focus" className="py-24 px-6 max-w-6xl mx-auto border-t border-white/5">
      <div className="mb-12">
        <span className="text-xs uppercase tracking-widest text-[#A1A1AA] font-semibold font-display">
          06 / Focus Areas
        </span>
        <h3 className="font-display font-semibold text-3xl sm:text-4xl text-white mt-4">
          What I Work On
        </h3>
        <p className="text-sm text-[#A1A1AA] mt-2 font-light">
          My primary areas of practical research, implementation, and engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {focusAreas.map((area) => (
          <Card key={area.index} glow hoverEffect className="flex flex-col justify-between gap-6 p-6 min-h-[220px] border-[#262626]">
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-mono text-[#A1A1AA] border border-white/5 px-2 py-0.5 rounded bg-[#0b0b0b]">
                {area.index}
              </span>
              <div className="p-2 bg-[#0b0b0b] border border-white/5 rounded-md shadow-inner">
                {area.icon}
              </div>
            </div>

            <div>
              <h4 className="font-display font-semibold text-base text-white mb-2">
                {area.title}
              </h4>
              <p className="text-xs text-[#A1A1AA] font-light leading-relaxed">
                {area.desc}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};
