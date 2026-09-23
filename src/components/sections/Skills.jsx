import React, { useState } from 'react';
import { motion } from 'framer-motion';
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
  FileText,
  Palette,
  Globe,
  Cpu,
  Zap,
  Share2,
  Shield,
  Box,
  HardDrive,
  Flame,
  Code2,
  FileCode2,
  GitBranch,
  Send,
  Cloud,
  Brain,
  CheckCircle,
  Sparkles,
  MessageSquare
} from 'lucide-react';

const categoryIconMap = {
  Layout: <Layout className="w-5 h-5" />,
  Server: <Server className="w-5 h-5" />,
  Database: <Database className="w-5 h-5" />,
  Terminal: <Terminal className="w-5 h-5" />,
  Wrench: <Wrench className="w-5 h-5" />,
  Users: <Users className="w-5 h-5" />,
};

const skillIconMap = {
  Code: <Code className="w-4 h-4 text-blue-400" />,
  Layers: <Layers className="w-4 h-4 text-indigo-400" />,
  FileCode: <FileCode className="w-4 h-4 text-amber-400" />,
  FileText: <FileText className="w-4 h-4 text-cyan-400" />,
  Palette: <Palette className="w-4 h-4 text-sky-400" />,
  Globe: <Globe className="w-4 h-4 text-teal-400" />,
  Cpu: <Cpu className="w-4 h-4 text-purple-400" />,
  Zap: <Zap className="w-4 h-4 text-pink-400" />,
  Server: <Server className="w-4 h-4 text-emerald-400" />,
  Share2: <Share2 className="w-4 h-4 text-rose-400" />,
  Shield: <Shield className="w-4 h-4 text-emerald-400" />,
  Box: <Box className="w-4 h-4 text-blue-400" />,
  Database: <Database className="w-4 h-4 text-emerald-500" />,
  HardDrive: <HardDrive className="w-4 h-4 text-green-400" />,
  Flame: <Flame className="w-4 h-4 text-orange-500" />,
  Code2: <Code2 className="w-4 h-4 text-blue-400" />,
  FileCode2: <FileCode2 className="w-4 h-4 text-yellow-400" />,
  GitBranch: <GitBranch className="w-4 h-4 text-orange-400" />,
  Send: <Send className="w-4 h-4 text-orange-500" />,
  Cloud: <Cloud className="w-4 h-4 text-purple-400" />,
  Brain: <Brain className="w-4 h-4 text-pink-400" />,
  Users: <Users className="w-4 h-4 text-blue-400" />,
  CheckCircle: <CheckCircle className="w-4 h-4 text-emerald-400" />,
  Sparkles: <Sparkles className="w-4 h-4 text-purple-400" />,
  MessageSquare: <MessageSquare className="w-4 h-4 text-indigo-400" />,
};

export const Skills = () => {
  const { skills } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredCategories =
    activeCategory === 'all'
      ? skills.categories
      : skills.categories.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          tag="TECHNICAL EXPERTISE"
          title="Skills & Competencies"
          subtitle="A breakdown of my technical stack, frameworks, tools, and professional skill set."
        />

        {/* Filter Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all ${
              activeCategory === 'all'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-purple-500/20'
                : 'glass-card text-slate-400 hover:text-white border border-white/5'
            }`}
          >
            All Skills
          </button>
          {skills.categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-purple-500/20'
                  : 'glass-card text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              {categoryIconMap[cat.icon]}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6 rounded-2xl border border-white/10 hover:border-purple-500/30 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                    {categoryIconMap[cat.icon]}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {cat.description}
                    </p>
                  </div>
                </div>

                {/* Skill items progress list */}
                <div className="space-y-4 mt-6">
                  {cat.items.map((skill, sIdx) => (
                    <div key={sIdx}>
                      <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5 font-medium">
                        <span className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                          {skillIconMap[skill.icon] || <Code className="w-4 h-4 text-purple-400" />}
                          <span>{skill.name}</span>
                        </span>
                        <span className="text-purple-400 font-semibold">{skill.level}%</span>
                      </div>
                      {/* Animated Progress Bar */}
                      <div className="w-full h-2 rounded-full bg-slate-800/80 dark:bg-slate-800/80 light:bg-slate-200 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 + sIdx * 0.05 }}
                          className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
