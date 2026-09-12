'use client';

import React, { useState } from 'react';
import { 
  GitFork, 
  ShieldCheck, 
  Calculator, 
  Database, 
  AlertTriangle, 
  HelpCircle,
  ArrowRight,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { RESEARCH_CLAIM_CHAINS, ResearchClaimChain } from '@/lib/data/punjab-evidence';
import { ProvenanceBadge } from '@/components/ui/badge';

export default function EvidenceGraphPage() {
  const [selectedClaimId, setSelectedClaimId] = useState<string>(RESEARCH_CLAIM_CHAINS[0].claimId);
  const activeChain = RESEARCH_CLAIM_CHAINS.find(c => c.claimId === selectedClaimId) || RESEARCH_CLAIM_CHAINS[0];

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      {/* Header */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-mono font-bold text-amber-400">EVIDENCE LAYER</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-slate-300">CLAIM-TO-SOURCE LINEAGE</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-emerald-400">MATHEMATICAL AUDIT</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Interactive Evidence & Claim Graph
            <ProvenanceBadge type="DERIVED_ESTIMATED" label="VERIFIABLE GRAPH" />
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Trace every analytical research assertion directly to its formula, input data, and methodological limitations.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Col: Claim Selectors */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="text-xs font-bold text-white uppercase tracking-wider font-mono border-b border-slate-800 pb-2">
            Research Assertions ({RESEARCH_CLAIM_CHAINS.length})
          </div>

          <div className="space-y-2">
            {RESEARCH_CLAIM_CHAINS.map(chain => (
              <button
                key={chain.claimId}
                onClick={() => setSelectedClaimId(chain.claimId)}
                className={`w-full text-left p-3 rounded-lg text-xs font-mono transition-all cursor-pointer border ${
                  selectedClaimId === chain.claimId
                    ? 'bg-amber-500/10 border-amber-500/40 text-amber-200 shadow-md'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                  <span>{chain.claimId}</span>
                  <span className="text-emerald-400 font-bold">{chain.confidence} CONFIDENCE</span>
                </div>
                <div className="font-semibold text-white line-clamp-2">
                  {chain.claimText}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right 2 Cols: Step-by-Step Interactive Chain */}
        <div className="lg:col-span-2 p-6 rounded-xl bg-slate-900/90 border border-slate-800 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-mono font-bold text-amber-400">
              AUDIT TRAIL FOR: {activeChain.claimId}
            </span>
            <ProvenanceBadge type={activeChain.provenance} label={activeChain.provenance} />
          </div>

          {/* Node 1: Claim */}
          <div className="p-4 rounded-lg bg-slate-950 border border-amber-500/40 space-y-1">
            <div className="text-[10px] font-mono text-amber-400 uppercase font-bold">Step 1 • Analytical Claim</div>
            <h3 className="text-sm font-bold text-white leading-relaxed">{activeChain.claimText}</h3>
          </div>

          <div className="flex justify-center text-slate-600 font-mono text-xs">↓</div>

          {/* Node 2: Evidence Summary */}
          <div className="p-4 rounded-lg bg-slate-950 border border-emerald-500/40 space-y-1">
            <div className="text-[10px] font-mono text-emerald-400 uppercase font-bold">Step 2 • Grounded Evidence Observations</div>
            <p className="text-xs text-slate-300 leading-relaxed font-mono">{activeChain.evidenceSummary}</p>
          </div>

          <div className="flex justify-center text-slate-600 font-mono text-xs">↓</div>

          {/* Node 3: Calculation & Formula */}
          <div className="p-4 rounded-lg bg-slate-950 border border-sky-500/40 space-y-1">
            <div className="text-[10px] font-mono text-sky-400 uppercase font-bold">Step 3 • Calculation Metric & Formula</div>
            <div className="p-2 rounded bg-slate-900 text-sky-300 font-mono text-xs">{activeChain.formula}</div>
          </div>

          <div className="flex justify-center text-slate-600 font-mono text-xs">↓</div>

          {/* Node 4: Official Source */}
          <div className="p-4 rounded-lg bg-slate-950 border border-slate-700 space-y-1">
            <div className="text-[10px] font-mono text-slate-400 uppercase font-bold">Step 4 • Authoritative Source Dataset</div>
            <div className="text-xs font-bold text-white font-mono">{activeChain.sourceDataset}</div>
          </div>

          <div className="flex justify-center text-slate-600 font-mono text-xs">↓</div>

          {/* Node 5: Limitations */}
          <div className="p-4 rounded-lg bg-amber-950/20 border border-amber-800/40 space-y-1">
            <div className="text-[10px] font-mono text-amber-400 uppercase font-bold">Step 5 • Methodological Limitations & Uncertainty</div>
            <p className="text-xs text-slate-300 font-mono leading-relaxed">{activeChain.methodologicalLimitation}</p>
            <div className="text-[11px] text-amber-300/90 font-mono pt-1">
              <strong>What We Still Don&apos;t Know:</strong> {activeChain.whatWeStillDontKnow}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
