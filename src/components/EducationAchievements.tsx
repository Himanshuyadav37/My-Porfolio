import { Card } from './ui/Card';
import { GraduationCap, Calendar, Star } from 'lucide-react';

export const EducationAchievements: React.FC = () => {
  const achievements = [
    {
      title: '150+ LeetCode Solved',
      desc: 'Solved 150+ coding challenges, demonstrating strong foundational skills in Data Structures, Algorithms, and optimization.'
    },
    {
      title: 'Production-Grade AI Apps',
      desc: 'Architected and built multiple end-to-end, high-concurrency LLM platforms with real-world utility.'
    },
    {
      title: 'LLM & Agent Orchestration',
      desc: 'Expertise in designing sophisticated LangGraph state machines, multi-agent networks, and feedback systems.'
    },
    {
      title: 'RAG Pipeline Optimization',
      desc: 'Engineered advanced query translators, parent-document retrievers, and hybrid search methods.'
    },
    {
      title: 'FastAPI System Design',
      desc: 'Created performant asynchronous Python APIs with JWT authentication, memory handling, and rate limiting.'
    },
    {
      title: 'Modern AI Infrastructure',
      desc: 'Deployed LLM pipelines within containerized Docker environments for rapid, reproducible deployments.'
    }
  ];

  return (
    <section id="education" className="py-24 px-6 max-w-6xl mx-auto border-t border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Side: Education */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#A1A1AA] font-semibold font-display">
              04 / Academic Path
            </span>
            <h3 className="font-display font-semibold text-3xl text-white mt-4">
              Education
            </h3>
          </div>

          <Card glow hoverEffect className="flex flex-col gap-6 mt-6 border-[#262626]">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#0B0B0B] border border-white/5 rounded-lg shadow-inner">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-lg text-white">
                  JECRC University
                </h4>
                <p className="text-xs text-[#A1A1AA]">
                  Bachelor of Technology
                </p>
              </div>
            </div>

            <div className="border-t border-white/5 pt-4 flex flex-col gap-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#A1A1AA]">Major:</span>
                <span className="text-white font-medium">Computer Science Engineering</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#A1A1AA]">Expected Graduation:</span>
                <span className="text-white font-medium flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> 2027
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#A1A1AA]">Cumulative CGPA:</span>
                <span className="bg-white text-black font-semibold font-mono text-[10px] px-2 py-0.5 rounded">
                  7.9 / 10
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Side: Achievements */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#A1A1AA] font-semibold font-display">
              05 / Key Milestones
            </span>
            <h3 className="font-display font-semibold text-3xl text-white mt-4">
              Achievements & Focus
            </h3>
          </div>

          <div className="flex flex-col gap-4 mt-6">
            {achievements.map((ach, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 p-4 rounded-lg border border-white/5 bg-[#151515] hover:border-white/15 hover:bg-[#181818] hover:-translate-y-0.5 hover:shadow-md transition-all duration-300"
              >
                <div className="p-2 bg-[#0B0B0B] border border-white/5 rounded-md mt-0.5 shadow-inner">
                  <Star className="w-3.5 h-3.5 text-white" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white font-display">
                    {ach.title}
                  </h4>
                  <p className="text-xs text-[#A1A1AA] mt-1 font-light leading-relaxed">
                    {ach.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
