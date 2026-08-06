import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Mail, Linkedin, Github, Copy, Check, ArrowUpRight } from 'lucide-react';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const emailAddress = 'ydvhimanshu461@gmail.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const socials = [
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/ydvvhimanshu',
      icon: <Linkedin className="w-4 h-4" />,
      tag: 'ydvvhimanshu'
    },
    {
      name: 'GitHub',
      url: 'https://github.com/Himanshuyadav37',
      icon: <Github className="w-4 h-4" />,
      tag: 'Himanshuyadav37'
    },
    {
      name: 'LeetCode',
      url: 'https://leetcode.com/u/himanshu_yadavv/',
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
          <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.211.467-1.677 0L6.753 15.65a1.17 1.17 0 0 1 0-1.677l2.697-2.607c.466-.467 1.211-.467 1.677 0l4.975 4.89c.467.466.467 1.211 0 1.677zm3.623-11.8a1.17 1.17 0 0 0-1.677 0l-5.32 5.127a1.17 1.17 0 0 0 0 1.677l5.32 5.127a1.17 1.17 0 0 0 1.677 0 1.17 1.17 0 0 0 0-1.677l-4.48-4.29 4.48-4.29a1.17 1.17 0 0 0 0-1.677z" />
        </svg>
      ),
      tag: 'himanshu_yadavv'
    }
  ];

  return (
    <section id="contact" className="py-24 px-6 max-w-6xl mx-auto border-t border-[#262626]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Header Info */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#A1A1AA] font-semibold font-display">
              07 / Connect
            </span>
            <h3 className="font-display font-semibold text-3xl sm:text-4xl text-white mt-4 leading-tight">
              Let's build something intelligent.
            </h3>
            <p className="text-sm text-[#A1A1AA] mt-4 font-light leading-relaxed">
              I am open to discussions regarding Generative AI roles, backend agent architecture internships, research collaborations, or custom LLM consulting.
            </p>
          </div>
          
          <div className="hidden lg:block text-[10px] font-mono text-[#555] mt-8">
            // No phone details displayed. Secure communications only.
          </div>
        </div>

        {/* Right Contact Grid */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Email Card (With Copy Action) */}
          <Card glow hoverEffect className="p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-[#262626]">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#0b0b0b] border border-white/5 rounded-xl text-white shadow-inner">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-[#A1A1AA] block">
                  Direct Inquiries
                </span>
                <a
                  href={`mailto:${emailAddress}`}
                  className="text-lg font-medium text-white hover:text-neutral-300 transition-colors"
                >
                  {emailAddress}
                </a>
              </div>
            </div>

            <button
              onClick={handleCopyEmail}
              className={`flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider px-4 py-2.5 rounded-lg transition-all duration-300 w-full sm:w-auto self-end sm:self-auto hover:scale-105 active:scale-95 shadow-sm ${
                copied
                  ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/10'
                  : 'bg-white text-[#0B0B0B] hover:bg-neutral-200'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Copy Email
                </>
              )}
            </button>
          </Card>

          {/* Social Links Matrix */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-[#151515] hover:border-white/15 hover:bg-[#181818] hover:-translate-y-1 hover:shadow-lg hover:shadow-black/40 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#0b0b0b] border border-white/5 rounded-lg text-[#A1A1AA] group-hover:text-white group-hover:border-white/10 transition-colors shadow-inner">
                    {social.icon}
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-white block">
                      {social.name}
                    </span>
                    <span className="text-[10px] text-[#A1A1AA] font-mono">
                      {social.tag}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A1A1AA] group-hover:text-white transition-colors duration-200" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
