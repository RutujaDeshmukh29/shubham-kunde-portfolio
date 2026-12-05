'use client';

import React from 'react';
import { BarChart3, Terminal, Globe, Flame, ArrowRight, Briefcase } from 'lucide-react';
import { SHUBHAM_PROFILE, ServiceItem } from '@/data/profile';

export const Services: React.FC = () => {
  const getIcon = (iconName: ServiceItem['iconName']) => {
    switch (iconName) {
      case 'BarChart3':
        return <BarChart3 className="w-5 h-5 text-amber-400" />;
      case 'Terminal':
        return <Terminal className="w-5 h-5 text-emerald-400" />;
      case 'Globe':
        return <Globe className="w-5 h-5 text-cyan-400" />;
      case 'Flame':
        return <Flame className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <section id="services" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-mono text-xs font-bold">
              <Briefcase className="w-4 h-4" /> FREELANCE SERVICES
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 font-sans tracking-tight">
              Services
            </h2>
            <p className="text-sm font-mono text-slate-400 max-w-2xl">
              Practical automation, data dashboards, and web apps built for small businesses and teams.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-extrabold text-xs px-4 py-2.5 rounded shadow-lg shadow-amber-950/40 transition-transform hover:-translate-y-0.5 self-start md:self-auto"
          >
            Discuss your project <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SHUBHAM_PROFILE.services.map((service) => (
            <div
              key={service.id}
              className="bg-[#0d131f]/90 border border-emerald-900/70 hover:border-amber-500/60 p-6 rounded-xl space-y-4 shadow-xl transition-all hover:-translate-y-1 backdrop-blur-md flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded bg-slate-900 border border-emerald-800/80">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="text-[11px] font-mono text-emerald-300 bg-emerald-950/80 border border-emerald-800/70 px-2.5 py-1 rounded">
                    {service.deliverable}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-100 font-sans">
                  {service.title}
                </h3>

                <p className="text-slate-300 text-sm leading-relaxed font-sans">
                  {service.description}
                </p>
              </div>

              <div className="pt-3 border-t border-emerald-950 flex items-center justify-between font-mono text-xs">
                <span className="text-slate-400">Open for freelance projects</span>
                <a
                  href="#contact"
                  className="text-amber-400 hover:text-amber-300 font-bold inline-flex items-center gap-1 transition-colors"
                >
                  Hire me <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
