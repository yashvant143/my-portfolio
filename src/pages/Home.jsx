import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { ScrollProgress } from '../components/ui/ScrollProgress';
import { ScrollToTop } from '../components/ui/ScrollToTop';

import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Skills } from '../components/sections/Skills';
import { Projects } from '../components/sections/Projects';
import { Experience } from '../components/sections/Experience';
import { Education } from '../components/sections/Education';
import { Certifications } from '../components/sections/Certifications';
import { ResumeSection } from '../components/sections/ResumeSection';
import { Contact } from '../components/sections/Contact';

import { useActiveSection } from '../hooks/useActiveSection';

const sectionIds = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'certifications',
  'resume',
  'contact',
];

export const Home = () => {
  const activeSection = useActiveSection(sectionIds);

  return (
    <div className="min-h-screen bg-[#090d16] dark:bg-[#090d16] light:bg-slate-50 text-slate-100 dark:text-slate-100 light:text-slate-900 transition-colors duration-300">
      <ScrollProgress />
      <Navbar activeSection={activeSection} />

      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <ResumeSection />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
};
