import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';
import { portfolioData } from '../../data/portfolioData';
import { FileText, Download, CheckCircle, ExternalLink } from 'lucide-react';

export const ResumeSection = () => {
  const { resume, personalInfo } = portfolioData;

  return (
    <section id="resume" className="py-20 relative bg-slate-900/40 dark:bg-slate-900/40 light:bg-slate-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          tag="DOCUMENTATION"
          title="Resume & Curriculum Vitae"
          subtitle={resume.subtitle}
        />

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-8 sm:p-10 rounded-3xl border border-white/10 relative overflow-hidden"
          >
            {/* Glowing Accent background */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              
              {/* Left Column Info */}
              <div className="space-y-4 text-center md:text-left flex-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold">
                  <FileText className="w-4 h-4" />
                  <span>PDF Document • Updated 2026</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  {personalInfo.name}'s Resume
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed max-w-md">
                  Looking for a full version of my resume with complete project details, work experience, and contact numbers? Download the PDF below.
                </p>

                {/* Resume Highlights */}
                <div className="space-y-2 pt-2">
                  {resume.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                      <CheckCircle className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column Preview Card / CTA Buttons */}
              <div className="flex flex-col sm:flex-row md:flex-col gap-4 w-full md:w-auto shrink-0">
                <a
                  href={personalInfo.resumeUrl}
                  download="Yashvant_Soni_Resume.pdf"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl shadow-xl shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-105 transition-all"
                >
                  <Download className="w-5 h-5" />
                  <span>Download PDF</span>
                </a>

                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700 border border-slate-700 rounded-2xl transition-all hover:scale-105"
                >
                  <ExternalLink className="w-4 h-4 text-purple-400" />
                  <span>View in Browser</span>
                </a>
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
