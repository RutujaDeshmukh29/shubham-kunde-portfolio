'use client';

import React, { useState } from 'react';
import { Terminal, Volume2, VolumeX, Download, Menu, X, FileText } from 'lucide-react';
import { SHUBHAM_PROFILE } from '@/data/profile';
import { soundFx } from '@/lib/audio';

export const Navbar: React.FC = () => {
  const [isMuted, setIsMuted] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleSound = () => {
    const muted = soundFx.toggleMute();
    setIsMuted(muted);
  };

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Skills', href: '#skills' },
    { label: 'Research Paper', href: '#research' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#090d16]/90 backdrop-blur-md border-b border-emerald-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="p-1.5 rounded bg-emerald-950 border border-emerald-500/50 group-hover:border-amber-400 transition-colors">
            <Terminal className="w-5 h-5 text-emerald-400 group-hover:text-amber-400 transition-colors" />
          </div>
          <div className="font-mono text-sm font-bold flex items-center gap-1">
            <span className="text-slate-100">shubham</span>
            <span className="text-emerald-400">@dev</span>
            <span className="text-amber-400 animate-pulse">:~$</span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-5 font-mono text-xs">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-slate-300 hover:text-emerald-400 transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-amber-400 hover:after:w-full after:transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Status Indicator Pill */}
          <div className="hidden xl:flex items-center gap-2 bg-emerald-950/60 border border-emerald-800/80 px-2.5 py-1 rounded-full text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="text-emerald-300 font-semibold">OPEN FOR FREELANCE PROJECTS</span>
          </div>

          {/* Sound Toggle with Audio FX Label (default OFF) */}
          <button
            onClick={toggleSound}
            title={isMuted ? 'Enable Terminal Audio FX' : 'Mute Terminal Audio FX'}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-slate-900 border border-emerald-900 text-slate-300 hover:text-amber-400 hover:border-amber-500/50 transition-colors font-mono text-xs"
          >
            {isMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-[10px] text-slate-400">AUDIO: OFF</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-[10px] text-emerald-400 font-bold">AUDIO: ON</span>
              </>
            )}
          </button>

          {/* Resume Download CTA */}
          <a
            href={SHUBHAM_PROFILE.resumePdf}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs px-3 py-1.5 rounded transition-all shadow-md shadow-emerald-950/60"
          >
            <Download className="w-3.5 h-3.5" /> CV
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded text-slate-300 hover:text-emerald-400"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0a0e17] border-b border-emerald-900/60 px-4 py-4 space-y-3 font-mono text-sm">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-slate-300 hover:text-amber-400 py-1"
            >
              &gt; {link.label}
            </a>
          ))}
          <a
            href={SHUBHAM_PROFILE.resumePdf}
            target="_blank"
            rel="noreferrer"
            className="w-full flex items-center justify-center gap-2 bg-emerald-500 text-slate-950 font-bold py-2 rounded text-xs mt-2"
          >
            <FileText className="w-4 h-4" /> Download Resume PDF
          </a>
        </div>
      )}
    </header>
  );
};
