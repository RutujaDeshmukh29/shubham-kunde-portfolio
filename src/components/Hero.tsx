'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { SHUBHAM_PROFILE } from '@/data/profile';
import { InteractiveTerminal } from './InteractiveTerminal';
import { Sparkles, ArrowRight, Briefcase } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const ROLES = [
  'Open for Freelance Projects',
  'Python Automation & Data Dashboards',
  'Django & Firebase Web Apps',
  'Research Paper Co-author (IJARCCE)',
];

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting && displayText === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }, 150);
    } else {
      const speed = isDeleting ? 40 : 80;
      timer = setTimeout(() => {
        setDisplayText((prev) =>
          isDeleting
            ? currentRole.substring(0, prev.length - 1)
            : currentRole.substring(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="about" className="relative pt-8 pb-16 md:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Developer Profile & Bio */}
          <div className="lg:col-span-6 space-y-6">
            {/* Status Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>{SHUBHAM_PROFILE.academicSummary} · Open for freelance projects</span>
            </div>

            {/* Profile Avatar & Name */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 lg:w-40 lg:h-40 rounded-xl overflow-hidden border-2 border-emerald-500 shadow-xl shadow-emerald-950/80 group shrink-0">
                <Image
                  src={SHUBHAM_PROFILE.photoUrl}
                  alt={SHUBHAM_PROFILE.name}
                  fill
                  sizes="(max-width: 640px) 112px, (max-width: 1024px) 144px, 160px"
                  priority
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-emerald-500/10 pointer-events-none"></div>
              </div>

              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-100 tracking-tight font-sans">
                  {SHUBHAM_PROFILE.name}
                </h1>
                <p className="text-xs sm:text-sm font-mono text-amber-400 font-semibold mt-1">
                  📍 {SHUBHAM_PROFILE.location}
                </p>
              </div>
            </div>

            {/* Animated Typing Role */}
            <div className="font-mono text-lg sm:text-xl text-emerald-400 h-8 flex items-center">
              <span className="text-amber-400 font-bold mr-2">&gt;</span>
              <span>{displayText}</span>
              <span className="w-2.5 h-5 bg-emerald-400 ml-1 animate-pulse"></span>
            </div>

            {/* Bio summary */}
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
              {SHUBHAM_PROFILE.bio}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs">
              <a
                href="#contact"
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-4 py-2.5 rounded shadow-lg shadow-amber-950/50 flex items-center gap-2 transition-transform hover:-translate-y-0.5"
              >
                <Briefcase className="w-4 h-4" /> Hire me for a project <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="#services"
                className="bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 border border-emerald-600/60 px-4 py-2.5 rounded flex items-center gap-2 transition-all hover:border-emerald-400"
              >
                <Sparkles className="w-4 h-4 text-emerald-400" /> View Services
              </a>

              <a
                href={SHUBHAM_PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded bg-slate-900 border border-slate-700 text-slate-300 hover:text-emerald-400 hover:border-emerald-500 transition-colors"
                title="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>

              <a
                href={SHUBHAM_PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded bg-slate-900 border border-slate-700 text-slate-300 hover:text-amber-400 hover:border-amber-500 transition-colors"
                title="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>

            {/* Stats Metrics Bento */}
            <div className="grid grid-cols-3 gap-3 pt-4 font-mono">
              {SHUBHAM_PROFILE.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-[#0d131f]/80 border border-emerald-900/60 p-3 rounded-lg hover:border-amber-500/50 transition-colors"
                >
                  <p className="text-xl sm:text-2xl font-extrabold text-amber-400">{stat.value}</p>
                  <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5 leading-tight">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Terminal Window */}
          <div className="lg:col-span-6">
            <InteractiveTerminal />
          </div>
        </div>
      </div>
    </section>
  );
};
