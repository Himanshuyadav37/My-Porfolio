import React from 'react';
import { Card } from './ui/Card';
import { Reveal } from './ui/Reveal';
import { Mail, Linkedin, Github, ArrowUpRight, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const emailAddress = 'ydvhimanshu461@gmail.com';
  const mailtoHref = `mailto:${emailAddress}?subject=${encodeURIComponent('Portfolio Inquiry')}`;

  const socials = [
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/ydvvhimanshu',
      icon: <Linkedin className="w-4 h-4" />,
      tag: 'ydvvhimanshu',
    },
    {
      name: 'GitHub',
      url: 'https://github.com/Himanshuyadav37',
      icon: <Github className="w-4 h-4" />,
      tag: 'Himanshuyadav37',
    },
    {
      name: 'LeetCode',
      url: 'https://leetcode.com/u/himanshu_yadavv/',
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
          <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.211.467-1.677 0L6.753 15.65a1.17 1.17 0 0 1 0-1.677l2.697-2.607c.466-.467 1.211-.467 1.677 0l4.975 4.89c.467.466.467 1.211 0 1.677zm3.623-11.8a1.17 1.17 0 0 0-1.677 0l-5.32 5.127a1.17 1.17 0 0 0 0 1.677l5.32 5.127a1.17 1.17 0 0 0 1.677 0 1.17 1.17 0 0 0 0-1.677l-4.48-4.29 4.48-4.29a1.17 1.17 0 0 0 0-1.677z" />
        </svg>
      ),
      tag: 'himanshu_yadavv',
    },
  ];

  return (
    <section id="contact" className="py-24 sm:py-32 px-6 max-w-6xl mx-auto border-t border-white/[0.06]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Header Info */}
        <Reveal className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold">
              06 / Connect
            </span>
            <h3 className="font-display font-bold text-3xl sm:text-4xl text-white mt-3 leading-tight tracking-tight">
              Let's build something intelligent.
            </h3>
            <p className="text-sm sm:text-base text-[#94A3B8] mt-4 font-light leading-relaxed">
              I am open to discussions regarding Generative AI roles, backend agent architecture internships, research collaborations, or custom LLM consulting.
            </p>
          </div>

          <div className="hidden lg:block text-[11px] font-mono text-[#64748B] mt-8">
            // Secure communications only.
          </div>
        </Reveal>

        {/* Right Contact Grid */}
        <Reveal delay={0.1} className="lg:col-span-7 flex flex-col gap-6">
          {/* Email Card */}
          <Card className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4 min-w-0">
              <div className="p-3 bg-[#060608] border border-white/10 rounded-xl text-white shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-mono uppercase text-[#94A3B8] block">
                  Direct Inquiries
                </span>
                <a
                  href={mailtoHref}
                  className="text-sm sm:text-lg font-medium text-white hover:text-neutral-300 transition-colors truncate block"
                >
                  {emailAddress}
                </a>
              </div>
            </div>

            <a
              href={mailtoHref}
              className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-xl transition-all duration-300 w-full sm:w-auto shrink-0 hover:scale-[1.02] active:scale-[0.98] bg-white text-[#060608] hover:bg-neutral-200"
            >
              <Send className="w-3.5 h-3.5" /> Send Email
            </a>
          </Card>

          {/* Social Links Matrix */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl border border-white/[0.08] bg-[#0E0E12]/90 hover:border-white/25 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 bg-[#060608] border border-white/10 rounded-lg text-[#94A3B8] group-hover:text-white transition-colors shrink-0">
                    {social.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white">{social.name}</p>
                    <p className="text-[11px] font-mono text-[#94A3B8] truncate">{social.tag}</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
