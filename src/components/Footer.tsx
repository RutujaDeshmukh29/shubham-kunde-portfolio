'use client';

import React, { useEffect, useState } from 'react';
import { Terminal, ArrowUp, Heart } from 'lucide-react';
import { SHUBHAM_PROFILE } from '@/data/profile';

export const Footer: React.FC = () => {
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setUptime((prev) => prev + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#090d16] border-t border-emerald-900/60 py-8 font-mono text-xs text-slate-400 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand Prompt */}
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-emerald-400" />
          <span className="text-slate-300 font-bold">shubham-kunde-portfolio</span>
          <span className="text-amber-400">v2.4.0</span>
        </div>

        {/* System Uptime */}
        <div className="flex items-center gap-4 text-[11px]">
          <span className="text-emerald-400">SYS_UPTIME: {uptime}s</span>
          <span>•</span>
          <span className="text-slate-400">HOSTED ON VERCEL / NEXT.JS 15</span>
        </div>

        {/* Back to top & copyright */}
        <div className="flex items-center gap-4">
          <p className="flex items-center gap-1">
            Built for <span className="text-slate-200 font-bold">{SHUBHAM_PROFILE.name}</span> with <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline" />
          </p>

          <button
            onClick={scrollToTop}
            className="p-2 rounded bg-slate-900 border border-emerald-900 text-slate-300 hover:text-amber-400 hover:border-amber-500 transition-colors"
            title="Scroll to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
