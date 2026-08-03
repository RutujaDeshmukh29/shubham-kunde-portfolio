'use client';

import React, { useState } from 'react';
import { SHUBHAM_PROFILE } from '@/data/profile';
import { Cpu, Code2, Database, ShieldCheck, Check } from 'lucide-react';

export const SkillsBento: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All');

  const getIcon = (name: string) => {
    switch (name) {
      case 'Programming Languages':
        return <Code2 className="w-5 h-5 text-amber-400" />;
      case 'Frameworks & ML Libraries':
        return <Cpu className="w-5 h-5 text-emerald-400" />;
      case 'Databases & Cloud':
        return <Database className="w-5 h-5 text-cyan-400" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-rose-400" />;
    }
  };

  const categories = SHUBHAM_PROFILE.skillCategories;
  const filteredCategories = activeTab === 'All'
    ? categories
    : categories.filter((c) => c.title.toLowerCase().includes(activeTab.toLowerCase()));

  return (
    <section id="skills" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-mono text-xs font-bold mb-2">
              <Cpu className="w-4 h-4" /> TECHNICAL MATRIX
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 font-sans tracking-tight">
              Skills & Engineering Expertise
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 font-mono text-xs">
            {['All', 'Languages', 'ML Libraries', 'Databases', 'Cyber Security'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded transition-colors ${
                  activeTab === tab
                    ? 'bg-emerald-500 text-slate-950 font-extrabold shadow-md'
                    : 'bg-[#0d131f] text-slate-300 border border-emerald-900/60 hover:border-emerald-500'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCategories.map((cat, idx) => (
            <div
              key={idx}
              className="bg-[#0d131f]/90 border border-emerald-900/70 hover:border-emerald-500/60 p-6 rounded-xl space-y-4 shadow-xl transition-all hover:-translate-y-1 group backdrop-blur-md"
            >
              <div className="flex items-center justify-between border-b border-emerald-950 pb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-slate-900 border border-emerald-800">
                    {getIcon(cat.title)}
                  </div>
                  <h3 className="text-lg font-bold text-slate-100 font-sans">{cat.title}</h3>
                </div>
                <span className="text-xs font-mono text-emerald-400 font-semibold">
                  {cat.skills.length} Competencies
                </span>
              </div>

              {/* Skills Progress items */}
              <div className="space-y-3 font-mono">
                {cat.skills.map((s, sIdx) => (
                  <div key={sIdx} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-200 font-semibold flex items-center gap-1.5">
                        <span className="text-emerald-400">&gt;</span> {s.name}
                        {s.tag && (
                          <span className="bg-amber-950/60 text-amber-300 border border-amber-800/40 text-[10px] px-1.5 py-0.2 rounded font-normal">
                            {s.tag}
                          </span>
                        )}
                      </span>
                      <span className="text-slate-400">{s.level}%</span>
                    </div>

                    <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-emerald-950">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-amber-400 rounded-full transition-all duration-500"
                        style={{ width: `${s.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills Banner */}
        <div className="mt-8 bg-[#090d16] border border-amber-500/30 p-5 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs">
          <span className="text-amber-400 font-bold flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" /> CORE PROFESSIONAL ATTRIBUTES:
          </span>
          <div className="flex flex-wrap gap-2 justify-center">
            {SHUBHAM_PROFILE.softSkills.map((sk, idx) => (
              <span
                key={idx}
                className="bg-emerald-950/80 text-emerald-300 border border-emerald-800/60 px-3 py-1 rounded"
              >
                ✓ {sk}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
