'use client';

import React from 'react';
import { Sparkles, FileText, ExternalLink, Award, CheckCircle2 } from 'lucide-react';
import { SHUBHAM_PROFILE } from '@/data/profile';
import { GithubIcon } from './SocialIcons';

export const ResearchPaperCard: React.FC = () => {
  const agrobot = SHUBHAM_PROFILE.projects.find((p) => p.id === 'agrobot');

  return (
    <section id="research" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-500/50 text-amber-400 font-mono text-xs font-bold">
            <Award className="w-4 h-4" /> PUBLISHED RESEARCH AUTHOR
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 font-sans tracking-tight">
            International Research Paper Publication
          </h2>
          <p className="text-sm font-mono text-slate-400">
            Co-authored and published AI robotics research paper in IJARCCE Journal.
          </p>
        </div>

        {/* Feature Bento Card */}
        <div className="bg-[#0d131f]/95 border-2 border-amber-500/40 rounded-xl p-6 sm:p-8 shadow-2xl shadow-amber-950/30 relative overflow-hidden backdrop-blur-md">
          <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-amber-500/20 text-amber-300 border border-amber-500/50 px-2.5 py-1 rounded text-xs font-mono font-bold">
                  IJARCCE JOURNAL
                </span>
                <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 px-2.5 py-1 rounded text-xs font-mono">
                  AI & IoT Robotics
                </span>
                <span className="text-xs font-mono text-slate-400">Published Peer-Reviewed Paper</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-100 font-sans">
                AgroBot — AI-Powered Smart Robotic Lawn Mower
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
                {agrobot?.longDescription}
              </p>

              {/* Highlights checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs text-slate-200">
                {agrobot?.highlights.map((h, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2 pt-2">
                {agrobot?.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="bg-[#131c2e] text-emerald-300 border border-emerald-900 px-2.5 py-1 rounded text-xs font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Action Callouts */}
            <div className="lg:col-span-4 bg-[#090d16] border border-amber-500/30 p-6 rounded-lg space-y-4 font-mono">
              <div className="text-center space-y-1 pb-2 border-b border-amber-900/40">
                <p className="text-amber-400 font-bold text-sm">RESEARCH RESOURCES</p>
                <p className="text-xs text-slate-400">Direct Paper & Code Access</p>
              </div>

              <a
                href={SHUBHAM_PROFILE.paperLink}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-2.5 px-4 rounded text-xs flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <Sparkles className="w-4 h-4 fill-slate-950" /> Read Journal Paper Online <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={SHUBHAM_PROFILE.paperCertPdf}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-emerald-950 hover:bg-emerald-900 text-emerald-300 border border-emerald-600/60 py-2.5 px-4 rounded text-xs flex items-center justify-center gap-2 transition-all"
              >
                <FileText className="w-4 h-4 text-emerald-400" /> View Paper Presentation Cert
              </a>

              <a
                href={SHUBHAM_PROFILE.agrobotGithub}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 py-2.5 px-4 rounded text-xs flex items-center justify-center gap-2 transition-all"
              >
                <GithubIcon className="w-4 h-4" /> AgroBot GitHub Repository <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
