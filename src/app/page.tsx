'use client';

import React from 'react';
import { MatrixBackground } from '@/components/MatrixBackground';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { TechMarquee } from '@/components/TechMarquee';
import { Services } from '@/components/Services';
import { ResearchPaperCard } from '@/components/ResearchPaperCard';
import { SkillsBento } from '@/components/SkillsBento';
import { ProjectsBento } from '@/components/ProjectsBento';
import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { CertificationsGrid } from '@/components/CertificationsGrid';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#090d16] text-slate-100 selection:bg-amber-500 selection:text-slate-950 overflow-x-hidden">
      {/* Ambient Grid & Particle Canvas */}
      <MatrixBackground />

      {/* Main Layout Stack */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <TechMarquee />
          <Services />
          <SkillsBento />
          <ProjectsBento />
          <ResearchPaperCard />
          <ExperienceTimeline />
          <CertificationsGrid />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
