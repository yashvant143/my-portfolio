import React from 'react';
import { Modal } from '../ui/Modal';
import { Github, ExternalLink, CheckCircle2, Sparkles } from 'lucide-react';

export const ProjectModal = ({ project, isOpen, onClose }) => {
  if (!project) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={project.title}>
      <div className="space-y-6">
        {/* Project Image Header */}
        <div className="relative w-full h-56 sm:h-72 rounded-xl overflow-hidden border border-white/10 shadow-lg">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-purple-600 text-white shadow-md">
              {project.category}
            </span>
          </div>
        </div>

        {/* Detailed Description */}
        <div>
          <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">
            Overview
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {project.longDescription || project.description}
          </p>
        </div>

        {/* Key Features Bullet List */}
        {project.features && project.features.length > 0 && (
          <div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Key Features</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 p-2.5 rounded-lg bg-slate-800/40 dark:bg-slate-800/40 light:bg-slate-100 border border-white/5"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack Badges */}
        <div>
          <h4 className="text-base font-bold text-slate-900 dark:text-white mb-3">
            Technologies Used
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/20"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-700/50">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg hover:scale-102 transition-transform"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Demo</span>
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700 border border-slate-700 rounded-xl transition-all hover:scale-102"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Repo</span>
            </a>
          )}
        </div>
      </div>
    </Modal>
  );
};
