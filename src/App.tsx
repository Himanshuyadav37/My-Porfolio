import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { WorkFocus } from './components/WorkFocus';
import { TechStack } from './components/TechStack';
import { Projects } from './components/Projects';
import { EducationAchievements } from './components/EducationAchievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

const App: React.FC = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="relative bg-[#060608] text-[#F8FAFC] min-h-screen selection:bg-white selection:text-[#060608] overflow-x-hidden">
      {/* Top Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-indigo-400 via-white to-emerald-400 origin-left z-[60]"
      />

      {/* Subtle global noise & ambient background */}
      <div className="fixed inset-0 bg-noise pointer-events-none z-0" />

      {/* Sticky / Floating frosted glass header */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main page content wrapper */}
      <main className="relative z-10">
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <About />
        <TechStack />
        <Projects />
        <EducationAchievements />
        <WorkFocus />
        <Contact />
      </main>

      {/* Footnote */}
      <Footer />

      {/* In-App Resume Viewer Modal */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
};

export default App;
