'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Play, RotateCcw, Volume2, VolumeX, Sparkles, FileText, ExternalLink } from 'lucide-react';
import { SHUBHAM_PROFILE } from '@/data/profile';
import { soundFx } from '@/lib/audio';

interface CommandOutput {
  id: number;
  command: string;
  output: React.ReactNode;
}

export const InteractiveTerminal: React.FC = () => {
  const [input, setInput] = useState('');
  const [showInit, setShowInit] = useState(true);
  const [history, setHistory] = useState<CommandOutput[]>([]);
  const [isMuted, setIsMuted] = useState(true);
  const terminalBodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  const handleQuickCommand = (cmd: string) => {
    soundFx.playCommandSubmit();
    executeCommand(cmd);
  };

  const toggleSound = () => {
    const muted = soundFx.toggleMute();
    setIsMuted(muted);
  };

  const executeCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    let res: React.ReactNode = null;

    switch (trimmed) {
      case 'help':
        res = (
          <div className="space-y-1 text-sm font-mono text-emerald-400">
            <p className="text-amber-400 font-bold">Available CLI Commands:</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 py-2">
              <span className="text-emerald-300 cursor-pointer hover:text-amber-300" onClick={() => handleQuickCommand('bio')}>▶ bio / about</span>
              <span className="text-emerald-300 cursor-pointer hover:text-amber-300" onClick={() => handleQuickCommand('skills')}>▶ skills</span>
              <span className="text-emerald-300 cursor-pointer hover:text-amber-300" onClick={() => handleQuickCommand('projects')}>▶ projects</span>
              <span className="text-emerald-300 cursor-pointer hover:text-amber-300" onClick={() => handleQuickCommand('paper')}>▶ paper</span>
              <span className="text-emerald-300 cursor-pointer hover:text-amber-300" onClick={() => handleQuickCommand('exp')}>▶ exp</span>
              <span className="text-emerald-300 cursor-pointer hover:text-amber-300" onClick={() => handleQuickCommand('contact')}>▶ contact</span>
              <span className="text-emerald-300 cursor-pointer hover:text-amber-300" onClick={() => handleQuickCommand('cat resume')}>▶ cat resume</span>
              <span className="text-emerald-300 cursor-pointer hover:text-amber-300" onClick={() => handleQuickCommand('sudo')}>▶ sudo</span>
              <span className="text-emerald-300 cursor-pointer hover:text-amber-300" onClick={() => handleQuickCommand('clear')}>▶ clear</span>
            </div>
          </div>
        );
        break;

      case 'bio':
      case 'about':
        res = (
          <div className="space-y-2 text-sm font-mono text-slate-300 border-l-2 border-emerald-500 pl-3">
            <p className="text-emerald-400 font-bold">{SHUBHAM_PROFILE.name} — {SHUBHAM_PROFILE.title}</p>
            <p>{SHUBHAM_PROFILE.bio}</p>
            <p className="text-amber-400">📍 {SHUBHAM_PROFILE.location} | 📧 {SHUBHAM_PROFILE.email}</p>
          </div>
        );
        break;

      case 'skills':
        res = (
          <div className="space-y-2 text-sm font-mono text-slate-300">
            <p className="text-amber-400 font-bold">⚡ Core Tech Stack:</p>
            {SHUBHAM_PROFILE.skillCategories.map((cat, idx) => (
              <div key={idx} className="flex flex-wrap items-center gap-2">
                <span className="text-emerald-400 font-semibold">{cat.title}:</span>
                {cat.skills.map((s, sIdx) => (
                  <span key={sIdx} className="bg-emerald-950/60 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded text-xs">
                    {s.name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        res = (
          <div className="space-y-3 text-sm font-mono text-slate-300">
            <p className="text-amber-400 font-bold">🚀 Featured Engineering Projects:</p>
            {SHUBHAM_PROFILE.projects.map((p, idx) => (
              <div key={idx} className="bg-slate-900/80 p-2.5 rounded border border-emerald-900/60 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-emerald-400 font-bold">{p.title}</span>
                  <span className="text-xs text-amber-300 bg-amber-950/40 border border-amber-800/40 px-2 py-0.5 rounded">
                    {p.category}
                  </span>
                </div>
                <p className="text-xs text-slate-400">{p.description}</p>
                {p.githubUrl && (
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-emerald-300 underline hover:text-amber-300"
                  >
                    View Repository <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        );
        break;

      case 'paper':
        res = (
          <div className="p-3 bg-emerald-950/40 border border-emerald-500/40 rounded space-y-2 font-mono text-sm">
            <div className="flex items-center gap-2 text-amber-400 font-bold">
              <Sparkles className="w-4 h-4" /> Published Paper (IJARCCE)
            </div>
            <p className="text-slate-200">Title: <span className="text-emerald-300 font-semibold">AgroBot: Smart Robotic Lawn Mower</span></p>
            <p className="text-xs text-slate-400">Journal: International Journal of Advanced Research in Computer and Communication Engineering</p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={SHUBHAM_PROFILE.paperLink}
                target="_blank"
                rel="noreferrer"
                className="bg-amber-500 text-slate-950 font-bold px-2.5 py-1 rounded text-xs hover:bg-amber-400 inline-flex items-center gap-1"
              >
                Read Paper Online <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={SHUBHAM_PROFILE.paperCertPdf}
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-800/60 text-emerald-200 border border-emerald-600 px-2.5 py-1 rounded text-xs hover:bg-emerald-700 inline-flex items-center gap-1"
              >
                View Paper Presentation Cert <FileText className="w-3 h-3" />
              </a>
            </div>
          </div>
        );
        break;

      case 'exp':
      case 'experience':
        res = (
          <div className="space-y-2 text-sm font-mono text-slate-300">
            <p className="text-amber-400 font-bold">💼 Industry Internships:</p>
            {SHUBHAM_PROFILE.experiences.map((exp, idx) => (
              <div key={idx} className="border-l-2 border-amber-500 pl-3 py-1">
                <p className="text-emerald-300 font-bold">{exp.role} @ {exp.company}</p>
                <p className="text-xs text-slate-400">{exp.location} | {exp.period} | {exp.badge}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        res = (
          <div className="space-y-1 text-sm font-mono text-emerald-300">
            <p className="text-amber-400 font-bold">📬 Connect with Shubham D. Kunde:</p>
            <p>Email: <a href={`mailto:${SHUBHAM_PROFILE.email}`} className="underline text-emerald-400 hover:text-amber-300">{SHUBHAM_PROFILE.email}</a></p>
            <p>Location: {SHUBHAM_PROFILE.location}</p>
            <p>GitHub: <a href={SHUBHAM_PROFILE.github} target="_blank" rel="noreferrer" className="underline text-emerald-400 hover:text-amber-300">{SHUBHAM_PROFILE.github}</a></p>
            <p>LinkedIn: <a href={SHUBHAM_PROFILE.linkedin} target="_blank" rel="noreferrer" className="underline text-emerald-400 hover:text-amber-300">{SHUBHAM_PROFILE.linkedin}</a></p>
          </div>
        );
        break;

      case 'cat resume':
      case 'resume':
        window.open(SHUBHAM_PROFILE.resumePdf, '_blank');
        res = (
          <div className="text-sm font-mono text-emerald-300 flex items-center gap-2">
            <FileText className="w-4 h-4 text-amber-400" /> Opening official resume document: <span className="underline font-bold text-amber-300 cursor-pointer" onClick={() => window.open(SHUBHAM_PROFILE.resumePdf, '_blank')}>Shubham Kunde CV.pdf</span>
          </div>
        );
        break;

      case 'sudo':
        res = (
          <div className="text-sm font-mono text-amber-400 font-bold">
            [ACCESS GRANTED] Developer root permissions unlocked. Welcome, Admin Shubham! 🚀
          </div>
        );
        break;

      case 'clear':
        soundFx.playClearSound();
        setShowInit(false);
        setHistory([]);
        return;

      default:
        res = (
          <div className="text-sm font-mono text-rose-400">
            Command not recognized: &quot;{cmdStr}&quot;. Type <span className="underline cursor-pointer text-amber-300" onClick={() => handleQuickCommand('help')}>help</span> for options.
          </div>
        );
        break;
    }

    setHistory((prev) => [
      ...prev,
      {
        id: Date.now(),
        command: cmdStr,
        output: res,
      },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    soundFx.playCommandSubmit();
    executeCommand(input);
    setInput('');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    soundFx.playKeyClick();
  };

  return (
    <div className="w-full bg-[#0d131f]/95 border-2 border-emerald-500/30 rounded-lg shadow-2xl shadow-emerald-950/80 overflow-hidden font-mono backdrop-blur-md">
      {/* Terminal Window Header Bar */}
      <div className="bg-[#131c2e] px-4 py-2.5 flex items-center justify-between border-b border-emerald-900/60 select-none">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
          </div>
          <span className="ml-2 text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" /> shubham@hacker-node:~
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleSound}
            title={isMuted ? 'Unmute Terminal Audio' : 'Mute Terminal Audio'}
            className="p-1 rounded text-slate-400 hover:text-amber-400 transition-colors"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>
          <button
            onClick={() => handleQuickCommand('clear')}
            title="Clear Terminal Output"
            className="p-1 rounded text-slate-400 hover:text-emerald-400 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Quick Action Badges */}
      <div className="bg-[#0a0e17] px-4 py-2 flex flex-wrap gap-1.5 border-b border-emerald-950 text-xs">
        <span className="text-slate-400 self-center mr-1">Quick Run:</span>
        {['help', 'bio', 'skills', 'projects', 'paper', 'exp', 'contact', 'cat resume'].map((cmd) => (
          <button
            key={cmd}
            onClick={() => handleQuickCommand(cmd)}
            className="bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 border border-emerald-800/60 px-2 py-0.5 rounded flex items-center gap-1 transition-colors"
          >
            <Play className="w-2.5 h-2.5 text-amber-400 fill-amber-400" /> {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Content Screen */}
      <div ref={terminalBodyRef} className="p-4 min-h-[320px] max-h-[420px] overflow-y-auto space-y-4 text-slate-200 text-sm">
        {showInit && (
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold">
              <span className="text-amber-400">shubham@hacker-node:~$</span>
              <span>shubham --init</span>
            </div>
            <div className="pl-4 space-y-2 text-emerald-400 font-mono text-sm">
              <p className="text-amber-400 font-bold">⚡ SHUBHAM D. KUNDE · FREELANCE &amp; AI TERMINAL</p>
              <p>
                Type{' '}
                <span
                  className="text-emerald-300 font-semibold uppercase underline cursor-pointer hover:text-amber-300"
                  onClick={() => handleQuickCommand('help')}
                >
                  help
                </span>{' '}
                to view available terminal commands.
              </p>
              <p className="text-slate-400">B.Tech CSE student | Diploma in AI/ML | Published Co-author</p>
            </div>
          </div>
        )}
        {history.map((item) => (
          <div key={item.id} className="space-y-1.5">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold">
              <span className="text-amber-400">shubham@hacker-node:~$</span>
              <span>{item.command}</span>
            </div>
            <div className="pl-4">{item.output}</div>
          </div>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="border-t border-emerald-900/60 bg-[#090d16] px-4 py-3 flex items-center gap-2">
        <span className="text-amber-400 font-bold text-sm">shubham@hacker-node:~$</span>
        <input
          type="text"
          value={input}
          onChange={handleInputChange}
          placeholder="Type 'help', 'skills', 'paper', 'projects'..."
          className="flex-1 bg-transparent text-emerald-300 font-mono text-sm outline-none placeholder:text-slate-600 focus:ring-0"
        />
        <button
          type="submit"
          className="text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-3 py-1 rounded transition-colors"
        >
          EXECUTE
        </button>
      </form>
    </div>
  );
};
