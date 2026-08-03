'use client';

import React from 'react';
import { SHUBHAM_PROFILE } from '@/data/profile';
import { ExternalLink, Sparkles, FolderGit2, FileText } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export const ProjectsBento: React.FC = () => {
  return (
    <section id="projects" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-mono text-xs font-bold">
            <FolderGit2 className="w-4 h-4" /> ENGINEERING REPOSITORIES
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 font-sans tracking-tight">
            Featured Projects & Systems
          </h2>
          <p className="text-sm font-mono text-slate-400">
            Real-world software engineering, machine learning pipelines, and hardware robotics.
          </p>
        </div>

        {/* Projects Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SHUBHAM_PROFILE.projects.map((project) => (
            <div
              key={project.id}
              className="bg-[#0d131f]/90 border border-emerald-900/70 hover:border-amber-500/60 p-6 rounded-xl space-y-4 flex flex-col justify-between transition-all hover:-translate-y-1 shadow-xl group backdrop-blur-md"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-amber-400 bg-amber-950/60 border border-amber-800/40 px-2.5 py-1 rounded">
                    {project.category}
                  </span>
                  {project.id === 'agrobot' && (
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 border border-emerald-800 px-2 py-0.5 rounded flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-amber-400" /> Published Paper
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-slate-100 font-sans group-hover:text-amber-400 transition-colors">
                  {project.title}
                </h3>

                <p className="text-xs font-mono text-emerald-400 font-semibold">{project.subtitle}</p>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-sans">
                  {project.description}
                </p>

                {/* Tech Stack badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="bg-[#131c2e] text-slate-300 border border-emerald-950 px-2 py-0.5 rounded text-[11px] font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Links */}
              <div className="pt-4 border-t border-emerald-950 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-300 hover:text-emerald-400 flex items-center gap-1 transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" /> Code Repo <ExternalLink className="w-3 h-3" />
                  </a>
                )}

                {project.paperUrl && (
                  <a
                    href={project.paperUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" /> Paper Link <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
