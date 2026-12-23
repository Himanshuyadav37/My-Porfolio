import React from 'react';
import { Card } from './ui/Card';
import { Reveal } from './ui/Reveal';
import { GraduationCap, Calendar, Star } from 'lucide-react';

export const EducationAchievements: React.FC = () => {
  const achievements = [
    {
      title: '150+ LeetCode Solved',
      desc: 'Solved 150+ coding challenges, demonstrating strong foundational skills in Data Structures, Algorithms, and optimization.',
    },
    {
      title: 'Production-Grade AI Apps',
      desc: 'Architected and built multiple end-to-end, high-concurrency LLM platforms with real-world utility.',
    },
    {
      title: 'LLM & Agent Orchestration',
      desc: 'Expertise in designing sophisticated LangGraph state machines, multi-agent networks, and feedback systems.',
    },
    {
      title: 'RAG Pipeline Optimization',
      desc: 'Engineered advanced query translators, parent-document retrievers, and hybrid search methods.',
    },
    {
      title: 'FastAPI System Design',
      desc: 'Created performant asynchronous Python APIs with JWT authentication, memory handling, and rate limiting.',
    },
    {
      title: 'Modern AI Infrastructure',
      desc: 'Deployed LLM pipelines within containerized Docker environments for rapid, reproducible deployments.',
    },
  ];

  return (
    <section id="education" className="py-24 sm:py-32 px-6 max-w-6xl mx-auto border-t border-white/[0.06]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Side: Education */}
        <Reveal className="lg:col-span-5 flex flex-col gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-indigo-400 font-semibold">
              04 / Academic Path
            </span>
            <h3 className="font-display font-bold text-3xl text-white mt-3 tracking-tight">
              Education
            </h3>
          </div>

          <Card className="flex flex-col gap-6 mt-2">
            <div className="flex items-center gap-3.5">
              <div className="p-3 bg-[#060608] border border-white/10 rounded-xl shadow-inner">
                <GraduationCap className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-lg text-white">
                  JECRC University
                </h4>
                <p className="text-xs text-[#94A3B8]">Bachelor of Technology</p>
              </div>
            </div>

            <div className="border-t border-white/[0.06] pt-4 flex flex-col gap-3.5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#94A3B8]">Major</span>
                <span className="text-white font-medium text-right">Computer Science Engineering</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#94A3B8]">Expected Graduation</span>
                <span className="text-white font-medium flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#94A3B8]" /> 2027
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#94A3B8]">Cumulative CGPA</span>
                <span className="bg-white text-[#060608] font-bold font-mono text-[11px] px-2.5 py-0.5 rounded-full">
                  8.10 / 10
                </span>
              </div>
            </div>
          </Card>
        </Reveal>

        {/* Right Side: Achievements */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <Reveal>
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold">
              04B / Key Milestones
            </span>
            <h3 className="font-display font-bold text-3xl text-white mt-3 tracking-tight">
              Achievements & Focus
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
            {achievements.map((ach, idx) => (
              <Reveal key={ach.title} delay={0.05 * idx}>
                <div className="h-full flex items-start gap-3.5 p-4 rounded-2xl border border-white/[0.08] bg-[#0E0E12]/90 hover:border-white/20 hover:-translate-y-0.5 transition-all duration-300">
                  <div className="p-2 bg-[#060608] border border-white/10 rounded-lg mt-0.5 shrink-0">
                    <Star className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white font-display">
                      {ach.title}
                    </h4>
                    <p className="text-xs text-[#94A3B8] mt-1 font-light leading-relaxed">
                      {ach.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
