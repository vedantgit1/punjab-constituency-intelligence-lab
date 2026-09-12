'use client';

import React, { useState } from 'react';
import { 
  Newspaper, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Info,
  ExternalLink,
  ChevronDown
} from 'lucide-react';
import { PUNJAB_NARRATIVE_STREAM, MediaNarrativeItem } from '@/lib/data/punjab-narratives';
import { ProvenanceBadge } from '@/components/ui/badge';

export default function NarrativeMonitorPage() {
  const [narratives, setNarratives] = useState<MediaNarrativeItem[]>(PUNJAB_NARRATIVE_STREAM);
  const [selectedSentiment, setSelectedSentiment] = useState<string>('ALL');
  const [selectedState, setSelectedState] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const toggleVerification = (id: string) => {
    setNarratives(prev => prev.map(item => {
      if (item.id !== id) return item;
      const nextState: MediaNarrativeItem['verificationState'] = 
        item.verificationState === 'UNVERIFIED' ? 'REVIEWED' :
        item.verificationState === 'REVIEWED' ? 'VERIFIED' : 'UNVERIFIED';
      return { ...item, verificationState: nextState };
    }));
  };

  const filtered = narratives.filter(item => {
    const matchSent = selectedSentiment === 'ALL' || item.sentiment === selectedSentiment;
    const matchState = selectedState === 'ALL' || item.verificationState === selectedState;
    const matchQuery = !searchQuery || 
      item.headline.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.sourceOutlet.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSent && matchState && matchQuery;
  });

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      {/* Header */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-mono font-bold text-sky-400">NARRATIVE INTELLIGENCE</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-slate-300">REGIONAL PRESS MONITOR</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-purple-400">AI-ASSISTED CLASSIFICATION</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Media & Public Narrative Monitor
            <ProvenanceBadge type="AI_GENERATED" label="AI-ASSISTED CLASSIFICATION" />
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Tracks published regional journalism with algorithmic sentiment labeling and human research verification workflows.
          </p>
        </div>
      </div>

      {/* Critical Media Volume Distinction */}
      <div className="p-3.5 rounded-lg bg-amber-950/40 border border-amber-500/40 text-xs text-amber-200 font-mono flex items-center gap-2.5">
        <Info className="w-4 h-4 text-amber-400 shrink-0" />
        <span>
          <strong>ANALYTICAL GUARDRAIL:</strong> Media volume reflects editorial agenda and celebrity candidate prominence, NOT empirical public sentiment. All sentiment scores are AI-assisted algorithmic inferences, NOT ground-truth facts.
        </span>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search headline, outlet, topic..."
              className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none"
            />
          </div>

          <div>
            <select
              value={selectedSentiment}
              onChange={(e) => setSelectedSentiment(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Sentiment Classifications</option>
              <option value="Positive">Positive</option>
              <option value="Negative">Negative</option>
              <option value="Neutral">Neutral</option>
              <option value="Mixed">Mixed</option>
            </select>
          </div>

          <div>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Human Verification States</option>
              <option value="VERIFIED">Verified by Analyst</option>
              <option value="REVIEWED">Reviewed by Analyst</option>
              <option value="UNVERIFIED">Unverified (Raw Ingestion)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Narrative Feed */}
      <div className="space-y-4">
        {filtered.map((item) => (
          <div key={item.id} className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="text-white font-semibold">{item.sourceOutlet}</span>
                <span className="text-slate-600">•</span>
                <span className="text-slate-400">{item.publicationDate}</span>
                <span className="text-slate-600">•</span>
                <span className="text-amber-400">AC #{item.acNumber}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-950 text-purple-300 border border-purple-800">
                  AI: {item.sentiment} ({Math.round(item.sentimentConfidence * 100)}%)
                </span>

                {/* Human Verification Badge Toggle */}
                <button
                  onClick={() => toggleVerification(item.id)}
                  className={`px-2.5 py-0.5 rounded text-[10px] font-bold font-mono border cursor-pointer transition-colors ${
                    item.verificationState === 'VERIFIED' ? 'bg-emerald-950 text-emerald-300 border-emerald-800' :
                    item.verificationState === 'REVIEWED' ? 'bg-sky-950 text-sky-300 border-sky-800' :
                    'bg-slate-800 text-slate-400 border-slate-700'
                  }`}
                  title="Click to advance verification state (Unverified -> Reviewed -> Verified)"
                >
                  STATE: {item.verificationState} ↺
                </button>
              </div>
            </div>

            <h2 className="text-base font-bold text-white">
              {item.headline}
            </h2>

            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {item.summary}
            </p>

            {item.analystNote && (
              <div className="p-2.5 rounded bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-400">
                <strong className="text-amber-400">Analyst Review Note:</strong> {item.analystNote}
              </div>
            )}

            <div className="text-[10px] font-mono text-slate-500 pt-1 border-t border-slate-900">
              CAVEAT: {item.mediaFrequencyCaveat}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
