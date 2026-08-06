import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Focus', href: '#focus' },
  { label: 'Tech Stack', href: '#tech-stack' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // active section detection based on current scroll position
      const scrollPosition = window.scrollY + 120; // offset for navbar height + buffer
      
      let currentSection = '';
      for (const link of navLinks) {
        const el = document.querySelector(link.href);
        if (el) {
          const top = (el as HTMLElement).offsetTop;
          const height = (el as HTMLElement).offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            currentSection = link.href;
          }
        }
      }
      
      if (window.scrollY < 50) {
        currentSection = '';
      }
      
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDownloadResume = () => {
    window.open('/Himanshu_Resume.pdf', '_blank');
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-350 no-print ${
        isScrolled
          ? 'bg-[#0B0B0B]/75 backdrop-blur-md border-b border-white/5 py-4 shadow-lg shadow-black/30'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo/Name */}
        <a
          href="#"
          className="font-display font-bold text-lg tracking-wider text-white hover:text-neutral-300 transition-colors"
        >
          HIMANSHU
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`relative text-xs font-semibold uppercase tracking-wider transition-colors duration-300 py-1.5 group ${
                activeSection === link.href ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              {link.label}
              <span
                className={`absolute bottom-0 left-0 w-full h-[1.5px] bg-white transform origin-left transition-transform duration-300 ease-out ${
                  activeSection === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </a>
          ))}
          <button
            onClick={handleDownloadResume}
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0B0B0B] bg-white px-4 py-2 rounded-md hover:bg-neutral-200 transition-all hover:scale-105 active:scale-95 shadow-md shadow-white/5"
          >
            Resume <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white hover:text-[#A1A1AA] transition-colors focus:outline-none p-1"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed inset-0 top-[60px] bg-[#0B0B0B]/95 backdrop-blur-lg z-40 transition-all duration-300 border-t border-white/5 ${
          isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
        }`}
      >
        <div className="flex flex-col gap-6 p-8 h-full">
          {navLinks.map((link, idx) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              style={{ transitionDelay: `${idx * 50}ms` }}
              className={`text-xl font-medium tracking-wide border-b border-white/5 pb-2 transition-all transform ${
                isOpen ? 'translate-x-0' : 'translate-x-4'
              } ${
                activeSection === link.href ? 'text-white font-semibold pl-2 border-l-2 border-l-white border-b-transparent' : 'text-[#A1A1AA] hover:text-white'
              }`}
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
