import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Focus', href: '#focus' },
    { label: 'Tech Stack', href: '#tech-stack' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleDownloadResume = () => {
    // Attempt download of placeholder PDF, else open browser print
    window.open('/Himanshu_Resume.pdf', '_blank');
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 no-print ${
        isScrolled
          ? 'bg-[#0B0B0B]/80 backdrop-blur-md border-b border-[#262626] py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo/Name */}
        <a
          href="#"
          className="font-display font-bold text-lg tracking-wider text-white hover:opacity-85 transition-opacity"
        >
          HIMANSHU
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={handleDownloadResume}
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0B0B0B] bg-white px-4 py-2 rounded-md hover:bg-neutral-200 transition-colors"
          >
            Resume <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white hover:text-[#A1A1AA] transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed inset-0 top-[60px] bg-[#0B0B0B] z-40 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-6 p-8 border-t border-[#262626] h-full">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-[#A1A1AA] hover:text-white transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => {
              setIsOpen(false);
              handleDownloadResume();
            }}
            className="w-full flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#0B0B0B] bg-white py-3 rounded-md hover:bg-neutral-200 transition-colors mt-4"
          >
            Download Resume <ArrowUpRight className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>
    </nav>
  );
};
