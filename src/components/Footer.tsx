'use client';

import React from 'react';
import { Terminal, ArrowUp } from 'lucide-react';
import { SHUBHAM_PROFILE } from '@/data/profile';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#090d16] border-t border-emerald-900/60 py-8 font-mono text-xs text-slate-400 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand Prompt */}
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-emerald-400" />
          <span className="text-slate-200 font-bold">{SHUBHAM_PROFILE.name}</span>
          <span className="text-slate-500">·</span>
          <span className="text-emerald-400">Navi Mumbai, India</span>
        </div>

        {/* Availability */}
        <div className="flex items-center gap-3 text-[11px]">
          <span className="text-amber-400 font-semibold">Open for Freelance Projects</span>
          <span>•</span>
          <span className="text-slate-400">Python · Dashboards · Django · Firebase</span>
        </div>

        {/* Back to top & copyright */}
        <div className="flex items-center gap-4">
          <p className="text-slate-400">
            © {new Date().getFullYear()} <span className="text-slate-200 font-bold">{SHUBHAM_PROFILE.name}</span>
          </p>

          <button
            onClick={scrollToTop}
            className="p-2 rounded bg-slate-900 border border-emerald-900 text-slate-300 hover:text-amber-400 hover:border-amber-500 transition-colors"
            title="Scroll to Top"
            aria-label="Scroll to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
