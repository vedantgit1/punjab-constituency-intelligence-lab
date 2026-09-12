'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  Gauge, 
  Sliders, 
  RotateCcw, 
  Info, 
  Calculator, 
  ShieldCheck, 
  CheckCircle2, 
  ChevronRight,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import { useDashboardContext } from '@/lib/context/DashboardContext';
import { ConstituencyRepository } from '@/lib/db/repository';
import { ProvenanceBadge } from '@/components/ui/badge';
import { ALL_117_CONSTITUENCIES } from '@/lib/data/punjab-geo';
import { calculateCompetitiveness, DEFAULT_COMPETITIVENESS_WEIGHTS, CompetitivenessWeights } from '@/lib/analytics/competitiveness';

function CompetitivenessContent() {
  const searchParams = useSearchParams();
  const { selectedAcNumber, setSelectedAcNumber } = useDashboardContext();

  const acQuery = searchParams.get('ac');
  const activeAcNum = acQuery ? parseInt(acQuery, 10) : selectedAcNumber;

  const dossier = ConstituencyRepository.getConstituencyById(activeAcNum) || ConstituencyRepository.getConstituencyById(18)!;
  const { geo, district, regionInfo, electoral } = dossier;

  // State for user-configurable analytical weights
  const [weights, setWeights] = useState<CompetitivenessWeights>(DEFAULT_COMPETITIVENESS_WEIGHTS);

  // Live recalculation using the transparent formula
  const liveComp = calculateCompetitiveness(
    electoral.assembly2022.marginPercentage,
    electoral.assembly2022.turnoutPercentage,
    electoral.assembly2017.marginPercentage,
    electoral.assembly2017.turnoutPercentage,
    electoral.assembly2022.hhiConcentration,
    weights
  );

  const resetWeights = () => {
    setWeights(DEFAULT_COMPETITIVENESS_WEIGHTS);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      {/* Header */}
      <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-mono font-bold text-sky-400">ANALYTICAL ENGINE</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-slate-300">LIVE FACTOR DECOMPOSITION</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-emerald-400">ECI INPUTS</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Transparent Competitiveness Engine
            <ProvenanceBadge type="DERIVED_ESTIMATED" label="DERIVED / ESTIMATED" />
          </h1>
          <p className="text-xs text-slate-400 max-w-2xl mt-1 leading-relaxed">
            Deconstructs electoral fluidity into transparent mathematical factors. Adjust weights below to observe real-time score and tier shifts.
          </p>
        </div>

        {/* Constituency Picker */}
        <div className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
          <span className="text-xs font-mono text-slate-400">EVALUATING:</span>
          <select
            value={geo.acNumber}
            onChange={(e) => setSelectedAcNumber(parseInt(e.target.value, 10))}
            className="bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-xs font-mono font-bold text-amber-300 focus:outline-none cursor-pointer"
          >
            {ALL_117_CONSTITUENCIES.map(c => (
              <option key={c.acNumber} value={c.acNumber}>
                #{c.acNumber} {c.name} ({c.regionCode})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Explicit Non-Prediction Disclaimer Banner */}
      <div className="p-3.5 rounded-lg bg-amber-950/40 border border-amber-500/40 text-xs text-amber-200 flex items-center gap-2.5">
        <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
        <span>
          <strong>RESEARCH INDEX — NOT AN ELECTION PREDICTION:</strong> This index measures historical structural fluidity and victory buffer based strictly on verified past returns. It does not forecast candidate victory or voter polling intention.
        </span>
      </div>

      {/* Main Score & Sliders Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Overall Live Score Card */}
        <div className="p-6 rounded-xl bg-gradient-to-b from-slate-900 to-[#0A1222] border border-slate-800 flex flex-col justify-between space-y-6">
          <div>
            <div className="text-xs font-mono uppercase text-slate-400 tracking-wider">
              Calculated Competitiveness Index
            </div>
            <div className="flex items-baseline gap-3 mt-2">
              <span className="text-5xl font-black text-white font-mono">
                {liveComp.overallScore}
              </span>
              <span className="text-xl text-slate-500 font-mono">/ 100</span>
            </div>

            <div className="mt-3">
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold font-mono border ${
                liveComp.overallScore >= 75 ? 'bg-rose-950 text-rose-300 border-rose-800' :
                liveComp.overallScore >= 50 ? 'bg-amber-950 text-amber-300 border-amber-800' :
                liveComp.overallScore >= 30 ? 'bg-sky-950 text-sky-300 border-sky-800' :
                'bg-slate-800 text-slate-300 border-slate-700'
              }`}>
                {liveComp.tier}
              </span>
            </div>

            <p className="text-xs text-slate-300 mt-4 leading-relaxed font-mono">
              Evaluated for <strong>{geo.name} (#{geo.acNumber})</strong>. Margin in 2022 was {electoral.assembly2022.marginPercentage}% ({electoral.assembly2022.marginVotes.toLocaleString()} votes), with turnout volatility of {liveComp.factors.turnoutVolatility}% vs 2017.
            </p>
          </div>

          {/* Factor Contributions Table */}
          <div className="space-y-2 pt-4 border-t border-slate-800 text-xs font-mono">
            <div className="text-[10px] text-slate-400 uppercase tracking-wide mb-1">
              Active Factor Contributions:
            </div>
            <div className="flex justify-between p-2 rounded bg-slate-950 border border-slate-800">
              <span className="text-slate-300">Margin Factor ({(weights.marginWeight * 100).toFixed(0)}%):</span>
              <strong className="text-amber-400">+{liveComp.contributions.marginContribution} pts</strong>
            </div>
            <div className="flex justify-between p-2 rounded bg-slate-950 border border-slate-800">
              <span className="text-slate-300">Volatility Factor ({(weights.volatilityWeight * 100).toFixed(0)}%):</span>
              <strong className="text-sky-400">+{liveComp.contributions.volatilityContribution} pts</strong>
            </div>
            <div className="flex justify-between p-2 rounded bg-slate-950 border border-slate-800">
              <span className="text-slate-300">Fragmentation HHI ({(weights.concentrationWeight * 100).toFixed(0)}%):</span>
              <strong className="text-emerald-400">+{liveComp.contributions.fragmentationContribution} pts</strong>
            </div>
            <div className="flex justify-between p-2 rounded bg-slate-950 border border-slate-800">
              <span className="text-slate-300">Cycle Margin Shift ({(weights.marginShiftWeight * 100).toFixed(0)}%):</span>
              <strong className="text-purple-400">+{liveComp.contributions.marginShiftContribution} pts</strong>
            </div>
          </div>
        </div>

        {/* Right 2 Cols: Interactive Weight Controls */}
        <div className="lg:col-span-2 p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-amber-400" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                Configurable Weight Sliders (Live Recalculation)
              </h2>
            </div>

            <button
              onClick={resetWeights}
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono flex items-center gap-1 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3 h-3" /> Reset Defaults
            </button>
          </div>

          <div className="space-y-5">
            {/* Slider 1: Winning Margin Weight */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-200 font-semibold">1. Winning Margin Closeness Weight</span>
                <span className="text-amber-400 font-bold">{Math.round(weights.marginWeight * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.10"
                max="0.70"
                step="0.05"
                value={weights.marginWeight}
                onChange={(e) => setWeights(prev => ({ ...prev, marginWeight: parseFloat(e.target.value) }))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="text-[10px] text-slate-400 font-mono flex justify-between">
                <span>Input: 2022 ECI Winning Margin ({electoral.assembly2022.marginPercentage}%)</span>
                <span>Factor Score: {liveComp.factors.marginFactorScore}/100</span>
              </div>
            </div>

            {/* Slider 2: Turnout Volatility Weight */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-200 font-semibold">2. Historical Turnout Volatility Weight</span>
                <span className="text-sky-400 font-bold">{Math.round(weights.volatilityWeight * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="0.50"
                step="0.05"
                value={weights.volatilityWeight}
                onChange={(e) => setWeights(prev => ({ ...prev, volatilityWeight: parseFloat(e.target.value) }))}
                className="w-full accent-sky-500 cursor-pointer"
              />
              <div className="text-[10px] text-slate-400 font-mono flex justify-between">
                <span>Input: Absolute shift between 2022 & 2017 Assembly Turnout ({liveComp.factors.turnoutVolatility}%)</span>
                <span>Factor Score: {liveComp.factors.volatilityFactorScore}/100</span>
              </div>
            </div>

            {/* Slider 3: Vote Fragmentation (HHI) Weight */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-200 font-semibold">3. Vote Fragmentation (Inverse HHI) Weight</span>
                <span className="text-emerald-400 font-bold">{Math.round(weights.concentrationWeight * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="0.50"
                step="0.05"
                value={weights.concentrationWeight}
                onChange={(e) => setWeights(prev => ({ ...prev, concentrationWeight: parseFloat(e.target.value) }))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
              <div className="text-[10px] text-slate-400 font-mono flex justify-between">
                <span>Input: Herfindahl-Hirschman Concentration Index (HHI = {liveComp.factors.hhiConcentration})</span>
                <span>Factor Score: {liveComp.factors.fragmentationFactorScore}/100</span>
              </div>
            </div>

            {/* Slider 4: Cycle Margin Shift Weight */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-200 font-semibold">4. Cycle-over-Cycle Margin Narrowing Weight</span>
                <span className="text-purple-400 font-bold">{Math.round(weights.marginShiftWeight * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="0.40"
                step="0.05"
                value={weights.marginShiftWeight}
                onChange={(e) => setWeights(prev => ({ ...prev, marginShiftWeight: parseFloat(e.target.value) }))}
                className="w-full accent-purple-500 cursor-pointer"
              />
              <div className="text-[10px] text-slate-400 font-mono flex justify-between">
                <span>Input: Margin Delta (2022 vs 2017: {liveComp.factors.cycleOverCycleMarginShift}%)</span>
                <span>Factor Score: {liveComp.factors.marginShiftFactorScore}/100</span>
              </div>
            </div>
          </div>

          {/* Mathematical Formula Specification Card */}
          <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-semibold">
              <Calculator className="w-4 h-4" /> MATHEMATICAL SPECIFICATION & PROVENANCE
            </div>
            <div className="p-2.5 rounded bg-slate-900 text-slate-300 font-mono text-[11px] leading-relaxed">
              {liveComp.formulaExplanation.formula}
            </div>
            <div className="text-[11px] text-slate-400 space-y-0.5">
              <div><strong>Inputs:</strong> {liveComp.formulaExplanation.inputs.join(' • ')}</div>
              <div><strong>Limitations:</strong> {liveComp.formulaExplanation.limitations}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CompetitivenessPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-400 font-mono text-xs">Loading Competitiveness Engine...</div>}>
      <CompetitivenessContent />
    </Suspense>
  );
}
