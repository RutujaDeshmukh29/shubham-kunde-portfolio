'use client';

import React from 'react';
import { SHUBHAM_PROFILE } from '@/data/profile';
import { Briefcase, Building2, Calendar, MapPin, CheckCircle } from 'lucide-react';

export const ExperienceTimeline: React.FC = () => {
  return (
    <section id="experience" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-mono text-xs font-bold">
            <Briefcase className="w-4 h-4" /> EXPERIENCE
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 font-sans tracking-tight">
            Work & Internship Experience
          </h2>
          <p className="text-sm font-mono text-slate-400">
            Practical development, machine learning model building, and vulnerability assessments.
          </p>
        </div>

        {/* Timeline Stack */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {SHUBHAM_PROFILE.experiences.map((exp) => (
            <div
              key={exp.id}
              className="bg-[#0d131f]/90 border border-emerald-900/70 hover:border-emerald-500/60 p-6 sm:p-8 rounded-xl shadow-xl space-y-4 backdrop-blur-md transition-all hover:-translate-y-0.5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-emerald-950">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-100 font-sans">{exp.role}</h3>
                  <div className="flex flex-wrap items-center gap-2 text-emerald-400 font-mono text-xs mt-1">
                    <Building2 className="w-4 h-4 text-amber-400" />
                    <span className="font-semibold">{exp.company}</span>
                    <span>•</span>
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{exp.location}</span>
                    <span>•</span>
                    <Calendar className="w-3.5 h-3.5 text-amber-400" />
                    <span className="text-slate-300">{exp.period}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="bg-amber-950/80 text-amber-300 border border-amber-800/60 px-3 py-1 rounded font-mono text-xs font-bold">
                    {exp.badge}
                  </span>
                </div>
              </div>

              {/* Responsibilities list */}
              <ul className="space-y-2 text-slate-300 text-xs sm:text-sm font-sans">
                {exp.description.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Badges */}
              <div className="pt-2 flex flex-wrap gap-2">
                {exp.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="bg-[#090d16] text-emerald-300 border border-emerald-950 px-2.5 py-1 rounded text-xs font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
