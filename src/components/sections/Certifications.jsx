import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';
import { portfolioData } from '../../data/portfolioData';
import { Award, ExternalLink, Calendar, CheckCircle2 } from 'lucide-react';

export const Certifications = () => {
  const { certifications } = portfolioData;

  return (
    <section id="certifications" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          tag="ACHIEVEMENTS"
          title="Certifications & Badges"
          subtitle="Verified industry certifications earned from leading institutions and platforms."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6 rounded-2xl border border-white/10 hover:border-purple-500/40 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-tr from-blue-600/20 to-purple-600/20 text-purple-400 border border-purple-500/30">
                    <Award className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-purple-400" />
                    <span>{cert.issueDate}</span>
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-purple-400 transition-colors line-clamp-2">
                  {cert.title}
                </h3>
                <p className="text-xs font-semibold text-purple-400 mt-1">
                  {cert.issuer}
                </p>

                {cert.credentialId && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 font-mono">
                    ID: {cert.credentialId}
                  </p>
                )}

                {/* Skills Verified */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {cert.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-800 text-slate-300 border border-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* View Certificate Button */}
              <div className="pt-6 mt-4 border-t border-slate-700/40">
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-purple-400 hover:text-white bg-purple-500/10 hover:bg-purple-600 rounded-xl border border-purple-500/20 transition-all"
                >
                  <span>View Certificate</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
