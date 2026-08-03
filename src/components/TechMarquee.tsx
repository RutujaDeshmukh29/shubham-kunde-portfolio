'use client';

import React from 'react';
import { Cpu, Terminal, Database, Code2, ShieldCheck, Sparkles, Layers, FileCode } from 'lucide-react';

const TECH_ITEMS_ROW1 = [
  { name: 'Python', icon: Code2, color: 'text-amber-400' },
  { name: 'Machine Learning', icon: Cpu, color: 'text-emerald-400' },
  { name: 'Django', icon: Terminal, color: 'text-emerald-300' },
  { name: 'Pandas & NumPy', icon: Layers, color: 'text-amber-300' },
  { name: 'MySQL', icon: Database, color: 'text-cyan-400' },
  { name: 'Cyber Security', icon: ShieldCheck, color: 'text-rose-400' },
  { name: 'Power BI', icon: Sparkles, color: 'text-amber-400' },
  { name: 'AWS Cloud', icon: Database, color: 'text-amber-500' },
];

const TECH_ITEMS_ROW2 = [
  { name: 'Android Studio', icon: Terminal, color: 'text-emerald-400' },
  { name: 'C Programming', icon: FileCode, color: 'text-cyan-300' },
  { name: 'Firebase', icon: Database, color: 'text-amber-400' },
  { name: 'Java', icon: Code2, color: 'text-rose-300' },
  { name: 'Vulnerability Testing', icon: ShieldCheck, color: 'text-amber-300' },
  { name: 'Matplotlib', icon: Layers, color: 'text-emerald-400' },
  { name: 'HTML5 & CSS3', icon: FileCode, color: 'text-amber-400' },
  { name: 'Git & GitHub', icon: Terminal, color: 'text-emerald-300' },
];

export const TechMarquee: React.FC = () => {
  return (
    <div className="py-8 bg-[#090d16]/90 border-y border-emerald-950 overflow-hidden font-mono select-none">
      <div className="max-w-7xl mx-auto px-4 mb-4 flex items-center justify-between text-xs text-slate-400">
        <span className="flex items-center gap-1.5 font-bold text-emerald-400">
          <Terminal className="w-3.5 h-3.5" /> STACK_MARQUEE // CONTINUOUS_FEED
        </span>
        <span className="text-amber-400">STATUS: ACTIVE</span>
      </div>

      {/* Row 1: Left Scroll */}
      <div className="flex gap-4 animate-marquee whitespace-nowrap py-1">
        {[...TECH_ITEMS_ROW1, ...TECH_ITEMS_ROW1, ...TECH_ITEMS_ROW1].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="inline-flex items-center gap-2 bg-[#0d131f] border border-emerald-900/60 px-4 py-2 rounded-lg text-sm text-slate-200 hover:border-amber-500/60 transition-colors shadow-md"
            >
              <Icon className={`w-4 h-4 ${item.color}`} />
              <span className="font-semibold">{item.name}</span>
            </div>
          );
        })}
      </div>

      {/* Row 2: Right Reverse Scroll */}
      <div className="flex gap-4 animate-marquee-reverse whitespace-nowrap py-1 mt-3">
        {[...TECH_ITEMS_ROW2, ...TECH_ITEMS_ROW2, ...TECH_ITEMS_ROW2].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="inline-flex items-center gap-2 bg-[#0d131f] border border-emerald-900/60 px-4 py-2 rounded-lg text-sm text-slate-200 hover:border-emerald-500/60 transition-colors shadow-md"
            >
              <Icon className={`w-4 h-4 ${item.color}`} />
              <span className="font-semibold">{item.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
