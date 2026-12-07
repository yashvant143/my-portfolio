
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';
import { ProjectModal } from './ProjectModal';
import { portfolioData } from '../../data/portfolioData';

import {
  Github,
  Info,
  FolderGit2,
  Code2,
  ExternalLink
} from 'lucide-react';

export const Projects = () => {
  const { projects } = portfolioData;

  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  // Project Categories
  const categories = [
    'All',
    ...new Set(projects.map((project) => project.category))
  ];

  // Filter Projects
  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <section
      id="projects"
      className="py-20 relative bg-slate-900/40 dark:bg-slate-900/40 light:bg-slate-100/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <SectionHeader
          tag="MY WORK"
          title="Projects & Development"
          subtitle="A collection of academic and personal projects showcasing my development skills and practical learning."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">

          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-all ${
                activeFilter === cat
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-purple-500/20'
                  : 'glass-card text-slate-500 dark:text-slate-400 hover:text-purple-500 border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}

        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >

          <AnimatePresence mode="popLayout">

            {filteredProjects.map((project, idx) => (

              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.06
                }}
                className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/40 transition-all duration-300 flex flex-col group"
              >

                {/* Project Visual Header */}
                <div className="relative h-44 overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 flex items-center justify-center">

                  {/* Decorative Background */}
                  <div className="absolute w-40 h-40 bg-purple-500/10 rounded-full blur-3xl" />

                  <div className="absolute w-32 h-32 bg-blue-500/10 rounded-full blur-3xl right-0 bottom-0" />

                  {/* Project Icon */}
                  <motion.div
                    whileHover={{ scale: 1.08, rotate: 3 }}
                    transition={{ duration: 0.3 }}
                    className="relative z-10 w-20 h-20 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center shadow-2xl"
                  >
                    <FolderGit2
                      size={38}
                      className="text-purple-400"
                    />
                  </motion.div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 text-xs font-semibold rounded-full bg-purple-600/90 text-white">
                      {project.category}
                    </span>
                  </div>

                  {/* Source Code Status */}
                  <div className="absolute top-4 right-4">
                    <span className="flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] font-semibold rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Source Code
                    </span>
                  </div>

                </div>

                {/* Project Information */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">

                  <div>

                    {/* Project Title */}
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-purple-400 transition-colors">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>

                  </div>

                  {/* Technologies */}
                  <div>

                    <div className="flex items-center gap-2 mb-3">
                      <Code2
                        size={15}
                        className="text-purple-400"
                      />

                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        Technologies Used
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">

                      {project.techStack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 text-slate-700 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}

                    </div>

                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-700/30">

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="flex items-center gap-2 text-sm font-semibold text-purple-400 hover:text-purple-300 transition-colors"
                    >
                      <Info size={16} />
                      View Details
                    </button>

                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-purple-600 text-white text-xs font-semibold transition-all"
                      >
                        <Github size={16} />
                        GitHub
                        <ExternalLink size={13} />
                      </a>
                    ) : (
                      <span className="text-xs text-slate-500">
                        Repository unavailable
                      </span>
                    )}

                  </div>

                </div>

              </motion.div>

            ))}

          </AnimatePresence>

        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <FolderGit2
              size={42}
              className="mx-auto text-slate-500 mb-4"
            />

            <p className="text-slate-500 dark:text-slate-400">
              No projects found in this category.
            </p>
          </div>
        )}

      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />

    </section>
  );
};
