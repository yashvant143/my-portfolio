
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';
import { portfolioData } from '../../data/portfolioData';

import {
  Layout,
  Server,
  Database,
  Terminal,
  Wrench,
  Users,
  Code,
  Layers,
  FileCode,
  Palette,
  Globe,
  Cpu,
  Zap,
  Shield,
  HardDrive,
  GitBranch,
  Send,
  Cloud,
  Brain,
  MessageSquare,
  Coffee,
  Atom,
  Wind,
  Table,
  BookOpen,
  RefreshCw,
  Clock,
  Monitor,
  Github
} from 'lucide-react';

// Category Icons
const categoryIconMap = {
  Layout: Layout,
  Server: Server,
  Database: Database,
  Terminal: Terminal,
  Wrench: Wrench,
  Users: Users,
  Code: Code,
  Monitor: Monitor
};

// Skill Icons
const skillIconMap = {
  Code: Code,
  Layers: Layers,
  FileCode: FileCode,
  Palette: Palette,
  Globe: Globe,
  Cpu: Cpu,
  Zap: Zap,
  Server: Server,
  Shield: Shield,
  HardDrive: HardDrive,
  GitBranch: GitBranch,
  Send: Send,
  Cloud: Cloud,
  Brain: Brain,
  MessageSquare: MessageSquare,
  Coffee: Coffee,
  Atom: Atom,
  Wind: Wind,
  Table: Table,
  Github: Github,
  BookOpen: BookOpen,
  RefreshCw: RefreshCw,
  Clock: Clock
};

export const Skills = () => {
  const { skills } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredCategories =
    activeCategory === 'all'
      ? skills.categories
      : skills.categories.filter(
          (cat) => cat.id === activeCategory
        );

  return (
    <section id="skills" className="py-20 relative">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <SectionHeader
          tag="MY SKILLS"
          title="Skills & Technologies"
          subtitle="Technologies, frameworks, and tools I use for software development."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">

          <button
            onClick={() => setActiveCategory('all')}
            className={`px-5 py-2.5 text-sm font-semibold rounded-xl transition-all ${
              activeCategory === 'all'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-purple-500/20'
                : 'glass-card text-slate-500 dark:text-slate-400 hover:text-purple-500 border border-white/10'
            }`}
          >
            All Skills
          </button>

          {skills.categories.map((cat) => {
            const Icon = categoryIconMap[cat.icon] || Code;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl transition-all ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-purple-500/20'
                    : 'glass-card text-slate-500 dark:text-slate-400 hover:text-purple-500 border border-white/10'
                }`}
              >
                <Icon size={16} />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">

            {filteredCategories.map((cat, idx) => {
              const CategoryIcon =
                categoryIconMap[cat.icon] || Code;

              return (
                <motion.div
                  layout
                  key={cat.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="glass-card p-6 rounded-2xl border border-white/10 hover:border-purple-500/40 transition-all duration-300"
                >

                  {/* Category Header */}
                  <div className="flex items-start gap-4 mb-6">

                    <div className="p-3 rounded-xl bg-purple-500/10 text-purple-500 border border-purple-500/20">
                      <CategoryIcon size={23} />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {cat.name}
                      </h3>

                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {cat.description}
                      </p>
                    </div>

                  </div>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-3">

                    {cat.items.map((skill, sIdx) => {
                      const SkillIcon =
                        skillIconMap[skill.icon] || Code;

                      return (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            duration: 0.25,
                            delay: sIdx * 0.04
                          }}
                          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/60 text-slate-700 dark:text-slate-200 hover:border-purple-500/50 hover:bg-purple-500/10 hover:text-purple-500 transition-all duration-300"
                        >
                          <SkillIcon
                            size={16}
                            className="text-purple-500"
                          />

                          <span className="text-sm font-medium">
                            {skill.name}
                          </span>
                        </motion.div>
                      );
                    })}

                  </div>

                </motion.div>
              );
            })}

          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
