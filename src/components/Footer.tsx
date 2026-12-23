import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/[0.08] bg-[#060608] py-8 px-6 no-print">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <p className="text-xs text-[#94A3B8]">
          &copy; {new Date().getFullYear()} <span className="text-white font-medium">Himanshu</span>. All rights reserved.
        </p>
        <p className="text-xs text-[#94A3B8] font-mono">
          Crafted with React, Tailwind CSS &amp; Framer Motion
        </p>
      </div>
    </footer>
  );
};
