'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowRight, 
  ShieldCheck, 
  Activity, 
  Database, 
  Compass, 
  Layers, 
  BarChart3, 
  FileText, 
  Cpu, 
  BookOpen, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { TopographicCanvas } from '@/components/home/TopographicCanvas';
import { ProvenanceBadge } from '@/components/ui/badge';

export default function HomePage() {
  const router = useRouter();
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleEnterLab = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      router.push('/dashboard');
    }, 950);
  };

  return (
    <div className="relative min-h-screen bg-[#070B12] text-slate-100 flex flex-col justify-between overflow-hidden">
      {/* Dynamic Punjab Topographic Cartography Field */}
      <TopographicCanvas isTransitioning={isTransitioning} />

      {/* Atmospheric Gradient Overlays */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#070B12]/80 via-transparent to-[#070B12] pointer-events-none z-1" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/5 via-transparent to-transparent pointer-events-none z-1" />

      {/* Top Header / Status Bar */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between border-b border-slate-800/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center font-bold text-slate-950 text-sm shadow-lg shadow-amber-900/40">
            ਪੰਜਾਬ
          </div>
          <div>
            <div className="text-xs font-mono font-semibold tracking-wider text-amber-400">
              PCIL • PUNJAB CONSTITUENCY INTELLIGENCE LAB
            </div>
            <div className="text-[10px] text-slate-400 font-mono">
              EVIDENCE-FIRST RESEARCH WORKSTATION
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <ProvenanceBadge type="VERIFIED_PUBLIC" label="ECI & CENSUS VERIFIED" />
          <div className="text-xs font-mono text-slate-400 border-l border-slate-800 pl-4">
            STATUS: <span className="text-emerald-400 font-semibold">ONLINE</span>
          </div>
          <Link
            href="/dashboard/methodology"
            className="text-xs font-medium text-slate-300 hover:text-amber-400 transition-colors"
          >
            Methodology
          </Link>
          <button
            onClick={handleEnterLab}
            className="px-3.5 py-1.5 rounded text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-all flex items-center gap-1.5 shadow-md shadow-amber-900/30 cursor-pointer"
          >
            Launch Terminal <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 w-full max-w-5xl mx-auto px-6 pt-16 pb-12 flex-1 flex flex-col justify-center items-center text-center">
        {/* Research Pipeline Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900/90 border border-slate-700/70 text-xs font-mono text-slate-300 mb-8 backdrop-blur-md shadow-inner">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span>DATA</span>
          <span className="text-slate-600">→</span>
          <span>EVIDENCE</span>
          <span className="text-slate-600">→</span>
          <span>ANALYSIS</span>
          <span className="text-slate-600">→</span>
          <span>INTELLIGENCE</span>
          <span className="text-slate-600">→</span>
          <span className="text-amber-300 font-semibold">BRIEF</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl leading-[1.08] mb-6 font-sans">
          PUNJAB <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600">
            CONSTITUENCY
          </span> <br />
          INTELLIGENCE LAB
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-xl text-slate-300 max-w-2xl font-normal leading-relaxed mb-10">
          An evidence-first research environment for understanding Punjab&apos;s electoral, demographic, geographic, and public-issue landscape.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-14">
          <button
            id="enter-lab-btn"
            onClick={handleEnterLab}
            disabled={isTransitioning}
            className="w-full sm:w-auto px-8 py-4 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm tracking-wide shadow-xl shadow-amber-900/40 hover:shadow-amber-900/60 transition-all flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>{isTransitioning ? 'INITIALIZING WORKSTATION...' : 'ENTER INTELLIGENCE LAB'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <Link
            href="/dashboard/methodology"
            className="w-full sm:w-auto px-6 py-4 rounded-lg bg-slate-900/80 hover:bg-slate-800/90 border border-slate-700/80 text-slate-200 font-medium text-sm transition-all flex items-center justify-center gap-2 hover:border-slate-600"
          >
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>EXPLORE THE METHODOLOGY</span>
          </Link>
        </div>

        {/* Real Empirical Metrics Grid */}
        <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl">
          <div className="p-4 rounded-lg bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm text-left">
            <div className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">Assembly Seats</div>
            <div className="text-2xl font-bold text-white font-mono mt-1">117 ACs</div>
            <div className="text-[11px] text-amber-400/90 mt-0.5">3 Regions • 23 Districts</div>
          </div>

          <div className="p-4 rounded-lg bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm text-left">
            <div className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">Electoral Cycles</div>
            <div className="text-2xl font-bold text-white font-mono mt-1">2017 & 2022</div>
            <div className="text-[11px] text-emerald-400/90 mt-0.5">ECI Form 20 Verified</div>
          </div>

          <div className="p-4 rounded-lg bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm text-left">
            <div className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">Demographics</div>
            <div className="text-2xl font-bold text-white font-mono mt-1">Census 2011</div>
            <div className="text-[11px] text-sky-400/90 mt-0.5">PCA Official Baseline</div>
          </div>

          <div className="p-4 rounded-lg bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm text-left">
            <div className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">AI Copilot</div>
            <div className="text-2xl font-bold text-white font-mono mt-1">14 Tools</div>
            <div className="text-[11px] text-purple-400/90 mt-0.5">Grounded Non-Hallucinatory</div>
          </div>
        </div>
      </main>

      {/* Footer Provenance Note */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between border-t border-slate-800/50 text-[11px] text-slate-400 font-mono">
        <div>
          ETHICAL BOUNDARY: AGGREGATE ELECTORAL & DEMOGRAPHIC INTELLIGENCE • ZERO INDIVIDUAL PROFILING
        </div>
        <div className="flex items-center gap-4 mt-2 sm:mt-0">
          <span className="flex items-center gap-1 text-emerald-400">
            <ShieldCheck className="w-3.5 h-3.5" /> PROVENANCE GROUNDED
          </span>
          <span>TAGLINE: FROM ELECTORAL DATA TO DECISION-GRADE INTELLIGENCE</span>
        </div>
      </footer>

      {/* Transition Overlay */}
      {isTransitioning && (
        <div className="fixed inset-0 bg-[#070B12] z-50 transition-opacity duration-1000 flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-full border-2 border-amber-500 border-t-transparent animate-spin mb-4" />
          <div className="text-xs font-mono uppercase tracking-widest text-amber-400">
            Expanding Punjab Cartographic Grid...
          </div>
        </div>
      )}
    </div>
  );
}
