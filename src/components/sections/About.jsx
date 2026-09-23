import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';
import { portfolioData } from '../../data/portfolioData';
import { Code, Coffee, Sparkles, Globe, Target, Award } from 'lucide-react';

const iconMap = {
  Code: <Code className="w-5 h-5 text-purple-400" />,
  Coffee: <Coffee className="w-5 h-5 text-amber-400" />,
  Sparkles: <Sparkles className="w-5 h-5 text-pink-400" />,
  Globe: <Globe className="w-5 h-5 text-blue-400" />,
};

export const About = () => {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-20 relative bg-slate-900/40 dark:bg-slate-900/40 light:bg-slate-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          tag="DISCOVER"
          title={about.title}
          subtitle={about.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Career Objective & Fun Facts */}
          <div className="lg:col-span-6 space-y-8">
            {/* Career Objective Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 relative overflow-hidden"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Career Objective
                </h3>
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                {about.careerObjective}
              </p>
            </motion.div>

            {/* Fun Facts Grid */}
            <div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-purple-400" />
                <span>Fun Facts & Highlights</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {about.funFacts.map((fact, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="glass-card p-4 rounded-xl border border-white/5 flex items-start gap-3 hover:border-purple-500/30 transition-colors"
                  >
                    <div className="p-2 rounded-lg bg-slate-800/80 shrink-0 mt-0.5">
                      {iconMap[fact.icon] || <Sparkles className="w-5 h-5 text-purple-400" />}
                    </div>
                    <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
                      {fact.text}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Technologies I Love */}
            <div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                Technologies I Love
              </h4>
              <div className="flex flex-wrap gap-2">
                {about.technologiesILove.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/20 hover:bg-purple-500/20 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Journey Timeline */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                My Journey
              </h3>

              <div className="relative border-l-2 border-purple-500/30 pl-6 ml-3 space-y-8">
                {about.myJourney.map((step, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.15 }}
                    className="relative"
                  >
                    {/* Glowing Bullet Dot */}
                    <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-purple-500 border-4 border-slate-900 shadow-md shadow-purple-500/50" />
                    
                    <span className="inline-block px-2.5 py-0.5 mb-1 text-xs font-semibold text-purple-400 bg-purple-500/10 rounded-full border border-purple-500/20">
                      {step.year}
                    </span>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {step.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                      {step.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
