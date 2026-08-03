'use client';

import React from 'react';
import { SHUBHAM_PROFILE } from '@/data/profile';
import { GraduationCap, Award, Check, FileText, ExternalLink } from 'lucide-react';

export const CertificationsGrid: React.FC = () => {
  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Education Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold">
              <GraduationCap className="w-5 h-5 text-amber-400" /> ACADEMIC BACKGROUND
            </div>
            <h2 className="text-3xl font-extrabold text-slate-100 font-sans">
              Education & Qualifications
            </h2>

            <div className="space-y-4">
              {SHUBHAM_PROFILE.education.map((edu, idx) => (
                <div
                  key={idx}
                  className="bg-[#0d131f]/90 border border-emerald-900/70 p-6 rounded-xl space-y-3 backdrop-blur-md hover:border-emerald-500/60 transition-colors"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="text-xs font-mono text-amber-400 font-bold bg-amber-950/60 border border-amber-800/40 px-2.5 py-0.5 rounded">
                      {edu.score}
                    </span>
                    <span className="text-xs font-mono text-slate-400">{edu.period}</span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-100 font-sans">{edu.degree}</h3>
                  <p className="text-xs font-mono text-emerald-400">{edu.institution} — {edu.location}</p>

                  {edu.highlights && (
                    <ul className="space-y-1 text-slate-300 text-xs font-sans pt-1">
                      {edu.highlights.map((h, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold">
              <Award className="w-5 h-5 text-amber-400" /> CREDENTIALS & BADGES
            </div>
            <h2 className="text-3xl font-extrabold text-slate-100 font-sans">
              Certifications & Industry Badges
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SHUBHAM_PROFILE.certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className="bg-[#0d131f]/90 border border-emerald-900/70 p-5 rounded-xl space-y-2.5 backdrop-blur-md hover:border-amber-500/60 transition-colors flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 border border-emerald-800 px-2 py-0.5 rounded">
                      {cert.issuer}
                    </span>
                    <h3 className="text-sm font-bold text-slate-100 font-sans leading-snug">
                      {cert.title}
                    </h3>
                  </div>

                  {cert.pdfUrl && (
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-amber-400 hover:text-amber-300 font-bold underline pt-2"
                    >
                      <FileText className="w-3.5 h-3.5" /> View Certificate PDF <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
