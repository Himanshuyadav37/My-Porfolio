import React from 'react';
import { Card } from './ui/Card';
import { Bot, Database, Cpu } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto border-t border-[#262626]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Side: Category Label & Large Subheading */}
        <div className="lg:col-span-4 flex flex-col justify-between">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#A1A1AA] font-semibold font-display">
              01 / About Me
            </span>
            <h3 className="font-display font-semibold text-3xl sm:text-4xl text-white mt-4 leading-tight">
              Engineering the intelligence layer.
            </h3>
          </div>
          <div className="hidden lg:block text-xs text-[#A1A1AA] font-mono mt-8">
            // Constantly building, scaling, and iterating
          </div>
        </div>

        {/* Right Side: Detailed Professional Narrative */}
        <div className="lg:col-span-8 flex flex-col gap-8 text-base text-[#A1A1AA] font-light leading-relaxed">
          <p>
            As a Computer Science student, I have focused my development path on the rapidly evolving landscape of <strong className="text-white font-medium">Generative AI and Agentic Systems</strong>. Rather than just wrapping API endpoints, I specialize in bridging the gap between raw foundation models and production-ready applications.
          </p>
          <p>
            My engineering focus lies in designing sophisticated multi-agent orchestrations using <strong className="text-white font-medium">LangGraph</strong>, implementing highly-performant backends with <strong className="text-white font-medium">FastAPI and Python</strong>, and structuring optimized <strong className="text-white font-medium">Retrieval-Augmented Generation (RAG)</strong> systems. I build software architectures that allow autonomous agents to plan, make tool calls, and reference persistent vector stores securely.
          </p>
          <p>
            I am driven by clean code principles, containerized deployments, and robust infrastructure. Through rigorous project development and continuously studying modern AI architectures (including MCP and Multi-Agent frameworks), I aim to build systems that solve real-world problems.
          </p>
        </div>
      </div>

      {/* Focus Pillars (Row of 3 cards) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
        <Card glow hoverEffect className="flex flex-col gap-4">
          <div className="p-3 bg-[#0B0B0B] border border-[#262626] rounded-lg w-fit">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <h4 className="font-display font-semibold text-lg text-white">Agentic Orchestration</h4>
          <p className="text-xs text-[#A1A1AA] leading-relaxed">
            Structuring complex agent logic, state-machines, feedback-loops, and memory layers using LangGraph to go beyond simple single-turn prompts.
          </p>
        </Card>

        <Card glow hoverEffect className="flex flex-col gap-4">
          <div className="p-3 bg-[#0B0B0B] border border-[#262626] rounded-lg w-fit">
            <Database className="w-5 h-5 text-white" />
          </div>
          <h4 className="font-display font-semibold text-lg text-white">Advanced RAG Pipelines</h4>
          <p className="text-xs text-[#A1A1AA] leading-relaxed">
            Optimizing contextual retrieval with semantic embeddings, hybrid search, metadata pre-filtering, and vector storage (ChromaDB, Pinecone).
          </p>
        </Card>

        <Card glow hoverEffect className="flex flex-col gap-4">
          <div className="p-3 bg-[#0B0B0B] border border-[#262626] rounded-lg w-fit">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <h4 className="font-display font-semibold text-lg text-white">Production AI Backends</h4>
          <p className="text-xs text-[#A1A1AA] leading-relaxed">
            Developing high-concurrency REST APIs using FastAPI, managing asynchronous processing, and containerizing with Docker for reliable scaling.
          </p>
        </Card>
      </div>
    </section>
  );
};
