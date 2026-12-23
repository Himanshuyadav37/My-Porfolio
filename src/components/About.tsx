import React from 'react';
import { Card } from './ui/Card';
import { Reveal } from './ui/Reveal';
import { Bot, Database, Cpu } from 'lucide-react';

export const About: React.FC = () => {
  const pillars = [
    {
      icon: <Bot className="w-5 h-5 text-indigo-400" />,
      title: 'Agentic Orchestration',
      desc: 'Structuring complex agent logic, state-machines, feedback-loops, and memory layers using LangGraph to go beyond simple single-turn prompts.',
    },
    {
      icon: <Database className="w-5 h-5 text-emerald-400" />,
      title: 'Advanced RAG Pipelines',
      desc: 'Optimizing contextual retrieval with semantic embeddings, hybrid search, metadata pre-filtering, and vector storage (ChromaDB, Pinecone).',
    },
    {
      icon: <Cpu className="w-5 h-5 text-white" />,
      title: 'Production AI Backends',
      desc: 'Developing high-concurrency REST APIs using FastAPI, managing asynchronous processing, and containerizing with Docker for reliable scaling.',
    },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 px-6 max-w-6xl mx-auto border-t border-white/[0.06]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left Side */}
        <Reveal className="lg:col-span-4 flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold">
              01 / About Me
            </span>
            <h3 className="font-display font-bold text-3xl sm:text-4xl text-white mt-3 leading-tight tracking-tight">
              Engineering the intelligence layer.
            </h3>
          </div>
          <div className="hidden lg:block text-xs text-[#94A3B8] font-mono mt-8 opacity-70">
            // Constantly building, scaling, and iterating
          </div>
        </Reveal>

        {/* Right Side */}
        <Reveal delay={0.1} className="lg:col-span-8 flex flex-col gap-6 text-sm sm:text-base text-[#94A3B8] font-light leading-relaxed">
          <p>
            As a Computer Science student, I have focused my development path on the intersection of{' '}
            <strong className="text-white font-medium">Generative AI, Agentic Systems, and Full-Stack Engineering</strong>. Rather than just wrapping API endpoints, I specialize in bridging the gap between raw foundation models, modern MERN architectures, and production-ready applications.
          </p>
          <p>
            My engineering focus lies in designing sophisticated multi-agent orchestrations using{' '}
            <strong className="text-white font-medium">LangGraph</strong>, implementing highly-performant backends with{' '}
            <strong className="text-white font-medium">FastAPI and Node.js</strong>, and building robust client interfaces with{' '}
            <strong className="text-white font-medium">React and Tailwind</strong>. I construct reliable MERN applications and RAG systems that allow autonomous agents to plan, interact with databases (MongoDB/PostgreSQL), and process stateful memory securely.
          </p>
          <p>
            I am driven by core software engineering principles, containerized deployments, and modular layouts. By integrating GenAI intelligence directly into full-stack web applications and applying rigorous algorithm design, I aim to build end-to-end software architectures that solve complex real-world challenges.
          </p>
        </Reveal>
      </div>

      {/* Focus Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14 sm:mt-16">
        {pillars.map((pillar, idx) => (
          <Reveal key={pillar.title} delay={0.1 * (idx + 1)}>
            <Card className="h-full flex flex-col gap-4">
              <div className="p-3 bg-[#060608] border border-white/10 rounded-xl w-fit shadow-inner">
                {pillar.icon}
              </div>
              <h4 className="font-display font-semibold text-lg text-white">
                {pillar.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#94A3B8] font-light leading-relaxed">
                {pillar.desc}
              </p>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
