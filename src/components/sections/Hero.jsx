import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Download, ArrowRight, Sparkles, Terminal, Code2 } from 'lucide-react';
import { Link as ScrollLink } from 'react-scroll';
import { portfolioData } from '../../data/portfolioData';

export const Hero = () => {
  const { personalInfo, socialLinks } = portfolioData;

  // Typewriter effect logic
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const roles = personalInfo.typedRoles;
    const currentRole = roles[roleIndex];

    let typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && currentText === currentRole) {
      typingSpeed = 2000; // Pause at full word
      const timer = setTimeout(() => setIsDeleting(true), typingSpeed);
      return () => clearTimeout(timer);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timer = setTimeout(() => {
      setCurrentText(
        isDeleting
          ? currentRole.substring(0, currentText.length - 1)
          : currentRole.substring(0, currentText.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, personalInfo.typedRoles]);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden"
    >
      {/* Background Ambient Glowing Orbs */}
      <div className="glow-purple top-20 left-10 opacity-70 animate-pulse-slow" />
      <div className="glow-blue bottom-10 right-10 opacity-70 animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text Content & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold tracking-wide"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>{personalInfo.availability}</span>
            </motion.div>

            {/* Main Greeting */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-none">
                Hi, I'm{' '}
                <span className="gradient-text">
                  {personalInfo.name}
                </span>
              </h1>
            </motion.div>

            {/* Typewriter Dynamic Role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="h-10 sm:h-12 flex items-center justify-center lg:justify-start"
            >
              <div className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-slate-700 dark:text-slate-200">
                <Terminal className="w-6 h-6 text-purple-500 shrink-0" />
                <span>{currentText}</span>
                <span className="w-0.5 h-6 bg-purple-500 animate-pulse" />
              </div>
            </motion.div>

            {/* Bio Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              {personalInfo.bio}
            </motion.p>

            {/* CTAs & Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <ScrollLink
                to="projects"
                smooth={true}
                duration={500}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-xl shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-105 transition-all cursor-pointer group"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </ScrollLink>

              <a
                href={personalInfo.resumeUrl}
                download="Yashvant_Soni_Resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-200 dark:text-slate-200 light:text-slate-800 bg-slate-800/80 light:bg-slate-200 hover:bg-slate-700 light:hover:bg-slate-300 border border-slate-700/60 light:border-slate-300 rounded-xl transition-all hover:scale-105"
              >
                <Download className="w-4 h-4 text-purple-400" />
                <span>Download Resume</span>
              </a>

              {/* Social Icons Group */}
              <div className="flex items-center gap-2 pl-2">
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-800/60 dark:bg-slate-800/60 light:bg-slate-200 border border-slate-700/50 light:border-slate-300 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-purple-400 hover:border-purple-500/50 transition-all hover:scale-110"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-800/60 dark:bg-slate-800/60 light:bg-slate-200 border border-slate-700/50 light:border-slate-300 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-purple-400 hover:border-purple-500/50 transition-all hover:scale-110"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={socialLinks.email}
                  className="p-3 rounded-xl bg-slate-800/60 dark:bg-slate-800/60 light:bg-slate-200 border border-slate-700/50 light:border-slate-300 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-purple-400 hover:border-purple-500/50 transition-all hover:scale-110"
                  aria-label="Email Yashvant"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </motion.div>

            {/* Quick Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6"
            >
              {personalInfo.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="glass-card p-4 rounded-xl text-center border border-white/5 hover:border-purple-500/30 transition-all"
                >
                  <div className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-400 mt-1 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>

          </div>

          {/* Right Column: Hero Profile Image & Floating Cards */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative w-72 sm:w-80 md:w-96 aspect-square"
            >
              {/* Outer Glowing Ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-blue-600 via-purple-600 to-pink-500 blur-xl opacity-50 animate-pulse-slow" />

              {/* Glass Image Container */}
              <div className="relative w-full h-full rounded-3xl glass-card overflow-hidden p-2 border-2 border-white/20 shadow-2xl">
                <img
                  src={personalInfo.avatar}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover rounded-2xl filter brightness-105 contrast-105"
                />
              </div>

              {/* Floating Badge 1: MERN Stack */}
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -left-4 glass-card px-4 py-2 rounded-2xl flex items-center gap-2 border border-white/10 shadow-lg text-xs font-semibold text-white bg-slate-900/80 backdrop-blur-md"
              >
                <Code2 className="w-4 h-4 text-purple-400" />
                <span>MERN Developer</span>
              </motion.div>

              {/* Floating Badge 2: Tech Stack */}
              <motion.div
                animate={{ y: [6, -6, 6] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -right-4 glass-card px-4 py-2 rounded-2xl flex items-center gap-2 border border-white/10 shadow-lg text-xs font-semibold text-white bg-slate-900/80 backdrop-blur-md"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Modern Web Apps</span>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
