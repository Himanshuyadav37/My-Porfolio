import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#262626] bg-[#0B0B0B] py-8 px-6 text-center no-print">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[#A1A1AA]">
          &copy; {new Date().getFullYear()} Himanshu. All rights reserved.
        </p>
        <p className="text-xs text-[#A1A1AA] font-light">
          Designed & Built by <span className="text-white font-medium">Himanshu</span>
        </p>
      </div>
    </footer>
  );
};
