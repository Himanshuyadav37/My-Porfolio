import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { WorkFocus } from './components/WorkFocus';
import { TechStack } from './components/TechStack';
import { Projects } from './components/Projects';
import { EducationAchievements } from './components/EducationAchievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-[#0B0B0B] text-white min-h-screen selection:bg-white selection:text-[#0B0B0B]">
      {/* Sticky frosted glass header */}
      <Navbar />

      {/* Main page content wrapper */}
      <main className="relative z-10">
        <Hero />
        <About />
        <WorkFocus />
        <TechStack />
        <Projects />
        <EducationAchievements />
        <Contact />
      </main>

      {/* Footnote */}
      <Footer />
    </div>
  );
};

export default App;
