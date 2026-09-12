'use client';

import React, { useState, useMemo } from 'react';
import { 
  AlertCircle, 
  Filter, 
  Search, 
  ShieldCheck, 
  ExternalLink, 
  ChevronRight,
  Info,
  Calendar,
  Layers
} from 'lucide-react';
import { PUNJAB_ISSUES_REGISTRY, IssueEvidenceRecord } from '@/lib/data/punjab-issues';
import { ProvenanceBadge } from '@/components/ui/badge';
import { ALL_117_CONSTITUENCIES } from '@/lib/data/punjab-geo';

export default function IssueIntelligencePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['ALL', 'Agriculture', 'Groundwater', 'Employment', 'Drugs', 'Healthcare', 'Industrial', 'Border Security'];

  const filteredIssues = useMemo(() => {
    return PUNJAB_ISSUES_REGISTRY.filter(issue => {
      const matchCat = selectedCategory === 'ALL' || issue.category === selectedCategory;
      const matchSev = selectedSeverity === 'ALL' || issue.severityLevel === selectedSeverity;
      const matchQuery = !searchQuery || 
        issue.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        issue.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        issue.primarySource.toLowerCase().includes(searchQuery.toLowerCase());

      return matchCat && matchSev && matchQuery;
    });
  }, [selectedCategory, selectedSeverity, searchQuery]);

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      {/* Header */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-mono font-bold text-rose-400">ISSUE INTELLIGENCE</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-slate-300">DOCUMENTED FIELD EVIDENCE</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-emerald-400">CAG & CGWB AUDITED</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Punjab Public Issues & Evidence Tracker
            <ProvenanceBadge type="VERIFIED_PUBLIC" label="GOVERNMENT AUDITS & PUBLIC DATA" />
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Structured repository of verified agrarian, environmental, civic, and economic challenges across Punjab.
          </p>
        </div>
      </div>

      {/* Critical Methodological Distinction Banner */}
      <div className="p-3.5 rounded-lg bg-amber-950/40 border border-amber-500/40 text-xs text-amber-200 flex items-center gap-2.5 font-mono">
        <Info className="w-4 h-4 text-amber-400 shrink-0" />
        <span>
          <strong>ANALYTICAL RULE:</strong> Media coverage frequency does NOT equal public importance or citizen priority. Issues documented here are validated against official audits, regulatory orders, and scientific assessments, not press volume.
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
              placeholder="Search issues, citations, sources..."
              className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none"
            />
          </div>

          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none cursor-pointer"
            >
              {categories.map(c => (
                <option key={c} value={c}>{c === 'ALL' ? 'All Categories' : c}</option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={selectedSeverity}
              onChange={(e) => setSelectedSeverity(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Severity Tiers</option>
              <option value="Critical">Critical Severity</option>
              <option value="High">High Severity</option>
              <option value="Moderate">Moderate Severity</option>
            </select>
          </div>
        </div>
      </div>

      {/* Issues Grid */}
      <div className="space-y-4">
        {filteredIssues.map((issue) => (
          <div key={issue.id} className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800 font-bold text-[10px]">
                  {issue.category}
                </span>
                <span className="text-slate-400">Severity: <strong className="text-rose-400">{issue.severityLevel}</strong></span>
                <span className="text-slate-600">•</span>
                <span className="text-slate-400">Scope: {issue.geographyScope}</span>
              </div>

              <div className="flex items-center gap-2 text-slate-400">
                <Calendar className="w-3.5 h-3.5" />
                <span>{issue.reportedDate}</span>
              </div>
            </div>

            <h2 className="text-base font-bold text-white">
              {issue.title}
            </h2>

            <p className="text-xs text-slate-300 leading-relaxed">
              {issue.description}
            </p>

            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/80 text-xs font-mono space-y-1">
              <div className="text-[10px] text-amber-400 uppercase font-bold">Analytical Interpretation:</div>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                {issue.analyticalNote}
              </p>
            </div>

            <div className="pt-2 border-t border-slate-800/60 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
              <div>
                PRIMARY SOURCE: <strong className="text-slate-200">{issue.primarySource}</strong>
              </div>
              <div className="text-emerald-400 font-bold">
                EVIDENCE STRENGTH: {issue.evidenceStrength}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
