'use client';

import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { SHUBHAM_PROFILE } from '@/data/profile';
import { Mail, Phone, MapPin, Send, Sparkles, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { soundFx } from '@/lib/audio';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    soundFx.playCommandSubmit();
    setSubmitted(true);

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#10b981', '#f59e0b', '#06b6d4'],
      });
    } catch {
      // Ignore confetti fallback
    }
  };

  return (
    <section id="contact" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Direct Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-mono text-xs font-bold">
              <Mail className="w-4 h-4" /> DIRECT INTERFACE
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 font-sans tracking-tight">
              Get in Touch with Shubham
            </h2>

            <p className="text-slate-300 text-sm leading-relaxed font-sans">
              Looking for an enthusiastic AI/ML Developer, Data Specialist, or Cyber Security Practitioner? Let&apos;s build innovative solutions together!
            </p>

            <div className="space-y-4 font-mono text-xs sm:text-sm">
              <a
                href={`mailto:${SHUBHAM_PROFILE.email}`}
                className="flex items-center gap-3 bg-[#0d131f] border border-emerald-900/60 p-4 rounded-lg text-slate-200 hover:border-amber-500/60 transition-colors group"
              >
                <div className="p-2.5 rounded bg-emerald-950 text-emerald-400 group-hover:text-amber-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-slate-400 text-xs">Email Address</p>
                  <p className="font-semibold text-emerald-300 group-hover:text-amber-300">{SHUBHAM_PROFILE.email}</p>
                </div>
              </a>

              <a
                href={`tel:${SHUBHAM_PROFILE.phone}`}
                className="flex items-center gap-3 bg-[#0d131f] border border-emerald-900/60 p-4 rounded-lg text-slate-200 hover:border-emerald-500/60 transition-colors group"
              >
                <div className="p-2.5 rounded bg-emerald-950 text-emerald-400 group-hover:text-amber-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-slate-400 text-xs">Phone / WhatsApp</p>
                  <p className="font-semibold text-emerald-300">{SHUBHAM_PROFILE.phone}</p>
                </div>
              </a>

              <div className="flex items-center gap-3 bg-[#0d131f] border border-emerald-900/60 p-4 rounded-lg text-slate-200">
                <div className="p-2.5 rounded bg-emerald-950 text-amber-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-slate-400 text-xs">Location</p>
                  <p className="font-semibold text-slate-200">{SHUBHAM_PROFILE.location}</p>
                </div>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="flex items-center gap-3 pt-2 font-mono text-xs">
              <a
                href={SHUBHAM_PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-slate-900 border border-slate-700 hover:border-emerald-500 text-slate-200 py-2.5 px-4 rounded flex items-center justify-center gap-2 transition-colors"
              >
                <GithubIcon className="w-4 h-4 text-emerald-400" /> GitHub Profile
              </a>
              <a
                href={SHUBHAM_PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-slate-900 border border-slate-700 hover:border-amber-500 text-slate-200 py-2.5 px-4 rounded flex items-center justify-center gap-2 transition-colors"
              >
                <LinkedinIcon className="w-4 h-4 text-amber-400" /> LinkedIn
              </a>
            </div>
          </div>

          {/* Right Terminal Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#0d131f] border-2 border-emerald-500/40 rounded-xl p-6 sm:p-8 shadow-2xl space-y-5 font-mono relative backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-emerald-950 pb-3">
                <div className="flex items-center gap-2 text-emerald-400 text-sm font-bold">
                  <Terminal className="w-4 h-4 text-amber-400" /> DISPATCH_MESSAGE // CLI_FORM
                </div>
                <span className="text-xs text-slate-400">STATUS: ONLINE</span>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500 flex items-center justify-center mx-auto">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-100 font-sans">Message Dispatched!</h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto">
                    Thank you <span className="text-amber-400 font-bold">{formData.name}</span>! Your message has been sent to Shubham. He will respond back via email.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', message: '' });
                    }}
                    className="mt-4 bg-emerald-500 text-slate-950 font-bold text-xs px-4 py-2 rounded hover:bg-emerald-400 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div className="space-y-1">
                    <label className="text-emerald-400 font-semibold block">&gt; ENTER_NAME *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Rivera"
                      className="w-full bg-[#090d16] border border-emerald-900/80 rounded p-3 text-slate-100 font-mono focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-emerald-400 font-semibold block">&gt; ENTER_EMAIL *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. alex@example.com"
                      className="w-full bg-[#090d16] border border-emerald-900/80 rounded p-3 text-slate-100 font-mono focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-emerald-400 font-semibold block">&gt; ENTER_MESSAGE *</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write project opportunity or query..."
                      className="w-full bg-[#090d16] border border-emerald-900/80 rounded p-3 text-slate-100 font-mono focus:border-amber-400 focus:outline-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 rounded text-xs flex items-center justify-center gap-2 transition-colors shadow-lg"
                  >
                    <Send className="w-4 h-4" /> TRANSMIT MESSAGE TO SHUBHAM
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
