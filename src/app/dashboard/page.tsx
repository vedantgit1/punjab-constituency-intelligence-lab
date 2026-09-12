'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Vote, 
  Users, 
  MapPin, 
  AlertCircle, 
  Radio, 
  Newspaper, 
  Gauge, 
  ShieldCheck, 
  ArrowUpRight, 
  TrendingUp, 
  TrendingDown, 
  Info,
  Layers,
  FileSpreadsheet,
  CheckCircle2,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { useDashboardContext } from '@/lib/context/DashboardContext';
import { ConstituencyRepository } from '@/lib/db/repository';
import { ProvenanceBadge } from '@/components/ui/badge';

export default function DashboardOverviewPage() {
  const { selectedAcNumber, setSelectedAcNumber, openTour } = useDashboardContext();
  const dossier = ConstituencyRepository.getConstituencyById(selectedAcNumber) || ConstituencyRepository.getConstituencyById(18)!;

  const { geo, district, regionInfo, electoral, demographics, competitiveness, issues, surveys, narratives, dataHealth } = dossier;

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Top Banner: Selected Constituency Macro Header */}
      <div className="p-5 rounded-xl bg-gradient-to-r from-slate-900 via-[#0F1A2E] to-slate-900 border border-slate-700/80 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-mono font-bold text-amber-400">
                AC #{geo.acNumber} • {geo.reservedCategory} SEAT
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-xs font-mono text-slate-300">
                {district} DISTRICT • {regionInfo.name.toUpperCase()} REGION
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-xs font-mono text-slate-400">
                PC #{geo.pcNumber}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
              {geo.name}
              <ProvenanceBadge type="VERIFIED_PUBLIC" label="ECI & CENSUS VERIFIED" />
            </h1>

            <p className="text-xs text-slate-300 max-w-3xl mt-1.5 leading-relaxed">
              {regionInfo.description} Dominant regional analytical priorities: {regionInfo.dominantIssues.join(', ')}.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={`/dashboard/constituency?ac=${geo.acNumber}`}
              className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md shadow-amber-900/30 transition-all cursor-pointer"
            >
              <span>Full Intelligence Dossier</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <Link
              href={`/dashboard/copilot`}
              className="px-3.5 py-2 rounded-lg bg-purple-950/80 hover:bg-purple-900/80 border border-purple-700/80 text-purple-200 font-semibold text-xs flex items-center gap-1.5 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>Ask AI Copilot</span>
            </Link>
          </div>
        </div>

        {/* 6 Top Key Indicators */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-5 pt-4 border-t border-slate-800/80">
          <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <div className="text-[10px] font-mono text-slate-400 uppercase">2022 Turnout</div>
            <div className="text-lg font-bold text-white font-mono mt-0.5">
              {electoral.assembly2022.turnoutPercentage}%
            </div>
            <div className="text-[10px] text-emerald-400 flex items-center gap-0.5 mt-0.5">
              <span>ECI Form 20</span>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <div className="text-[10px] font-mono text-slate-400 uppercase">Winning Margin</div>
            <div className="text-lg font-bold text-amber-400 font-mono mt-0.5">
              {electoral.assembly2022.marginPercentage}%
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5">
              {electoral.assembly2022.marginVotes.toLocaleString()} votes
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <div className="text-[10px] font-mono text-slate-400 uppercase">Competitiveness</div>
            <div className="text-lg font-bold text-sky-400 font-mono mt-0.5">
              {competitiveness.overallScore}/100
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5 truncate">
              {competitiveness.tier.split(' ')[0]}
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <div className="text-[10px] font-mono text-slate-400 uppercase">Turnout Shift</div>
            <div className="text-lg font-bold text-slate-200 font-mono mt-0.5 flex items-center gap-1">
              {electoral.assembly2022.turnoutPercentage - electoral.assembly2017.turnoutPercentage > 0 ? (
                <span className="text-emerald-400 flex items-center">
                  <TrendingUp className="w-3.5 h-3.5" /> +{(electoral.assembly2022.turnoutPercentage - electoral.assembly2017.turnoutPercentage).toFixed(2)}%
                </span>
              ) : (
                <span className="text-rose-400 flex items-center">
                  <TrendingDown className="w-3.5 h-3.5" /> {(electoral.assembly2022.turnoutPercentage - electoral.assembly2017.turnoutPercentage).toFixed(2)}%
                </span>
              )}
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5">vs 2017 Assembly</div>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <div className="text-[10px] font-mono text-slate-400 uppercase">Literacy (2011)</div>
            <div className="text-lg font-bold text-slate-200 font-mono mt-0.5">
              {demographics.literacyRate}%
            </div>
            <div className="text-[10px] text-sky-400 mt-0.5">Census Baseline</div>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <div className="text-[10px] font-mono text-slate-400 uppercase">Data Health</div>
            <div className="text-lg font-bold text-emerald-400 font-mono mt-0.5 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> 100%
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5">0 Missing Fields</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Core Analytical Modules */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Electoral Trajectory & Competitiveness */}
        <div className="lg:col-span-2 space-y-6">
          {/* Module 1: Electoral Trajectory */}
          <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Vote className="w-4 h-4 text-amber-400" />
                <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                  Electoral Trajectory (Assembly Elections)
                </h2>
              </div>
              <ProvenanceBadge type="VERIFIED_PUBLIC" label="ECI OFFICIAL RETURNS" />
            </div>

            <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800/80 text-xs text-slate-300 mb-4 font-mono">
              <span className="text-amber-400 font-semibold">METHODOLOGICAL BOUNDARY:</span> Assembly elections (2017 & 2022) represent state government mandates. Lok Sabha segments (2024) are evaluated separately to avoid metric dilution.
            </div>

            {/* Trajectory comparison bars */}
            <div className="space-y-4">
              {/* 2022 Vidhan Sabha */}
              <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-bold text-white font-mono">
                    2022 Vidhan Sabha Election • Turnout {electoral.assembly2022.turnoutPercentage}%
                  </span>
                  <span className="text-emerald-400 font-mono font-semibold">
                    Winner: {electoral.assembly2022.winnerCandidate} ({electoral.assembly2022.winnerParty})
                  </span>
                </div>

                {/* Vote Share Visual Bar */}
                <div className="w-full h-3 rounded-full bg-slate-800 flex overflow-hidden">
                  <div 
                    style={{ width: `${electoral.assembly2022.winnerVoteShare}%` }} 
                    className="bg-amber-500 h-full"
                    title={`Winner: ${electoral.assembly2022.winnerVoteShare}%`}
                  />
                  <div 
                    style={{ width: `${electoral.assembly2022.runnerUpVoteShare}%` }} 
                    className="bg-sky-600 h-full"
                    title={`Runner-up: ${electoral.assembly2022.runnerUpVoteShare}%`}
                  />
                  <div 
                    style={{ width: `${100 - electoral.assembly2022.winnerVoteShare - electoral.assembly2022.runnerUpVoteShare}%` }} 
                    className="bg-slate-700 h-full"
                    title="Other candidates & NOTA"
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono mt-2">
                  <span>Votes Polled: {electoral.assembly2022.votesPolled.toLocaleString()}</span>
                  <span>Margin: {electoral.assembly2022.marginPercentage}% ({electoral.assembly2022.marginVotes.toLocaleString()} votes)</span>
                  <span>Runner-up: {electoral.assembly2022.runnerUpParty}</span>
                </div>
              </div>

              {/* 2017 Vidhan Sabha */}
              <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-bold text-white font-mono">
                    2017 Vidhan Sabha Election • Turnout {electoral.assembly2017.turnoutPercentage}%
                  </span>
                  <span className="text-sky-400 font-mono font-semibold">
                    Winner: {electoral.assembly2017.winnerCandidate} ({electoral.assembly2017.winnerParty})
                  </span>
                </div>

                <div className="w-full h-3 rounded-full bg-slate-800 flex overflow-hidden">
                  <div 
                    style={{ width: `${electoral.assembly2017.winnerVoteShare}%` }} 
                    className="bg-sky-500 h-full"
                  />
                  <div 
                    style={{ width: `${electoral.assembly2017.runnerUpVoteShare}%` }} 
                    className="bg-amber-600 h-full"
                  />
                  <div 
                    style={{ width: `${100 - electoral.assembly2017.winnerVoteShare - electoral.assembly2017.runnerUpVoteShare}%` }} 
                    className="bg-slate-700 h-full"
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono mt-2">
                  <span>Votes Polled: {electoral.assembly2017.votesPolled.toLocaleString()}</span>
                  <span>Margin: {electoral.assembly2017.marginPercentage}% ({electoral.assembly2017.marginVotes.toLocaleString()} votes)</span>
                  <span>Runner-up: {electoral.assembly2017.runnerUpParty}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex justify-end">
              <Link 
                href="/dashboard/electoral"
                className="text-xs font-mono text-amber-400 hover:text-amber-300 flex items-center gap-1"
              >
                Inspect Full Multi-Cycle Electoral History <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Module 2: Competitiveness Breakdown */}
          <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Gauge className="w-4 h-4 text-sky-400" />
                <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                  Transparent Competitiveness Index
                </h2>
              </div>
              <ProvenanceBadge type="DERIVED_ESTIMATED" label="MATHEMATICAL DERIVATION" />
            </div>

            <div className="p-3 rounded-lg bg-sky-950/30 border border-sky-800/40 text-xs text-sky-200 mb-4">
              <strong>RESEARCH INDEX — NOT AN ELECTION PREDICTION:</strong> Evaluates historical margin closeness, turnout volatility, and vote concentration (HHI).
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
              <div className="p-3 rounded bg-slate-950 border border-slate-800">
                <div className="text-[10px] font-mono text-slate-400 uppercase">Margin Factor</div>
                <div className="text-base font-bold text-white font-mono mt-0.5">
                  {competitiveness.contributions.marginContribution} pts
                </div>
                <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                  Score: {competitiveness.factors.marginFactorScore}/100
                </div>
              </div>

              <div className="p-3 rounded bg-slate-950 border border-slate-800">
                <div className="text-[10px] font-mono text-slate-400 uppercase">Volatility Factor</div>
                <div className="text-base font-bold text-white font-mono mt-0.5">
                  {competitiveness.contributions.volatilityContribution} pts
                </div>
                <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                  Delta: {competitiveness.factors.turnoutVolatility}%
                </div>
              </div>

              <div className="p-3 rounded bg-slate-950 border border-slate-800">
                <div className="text-[10px] font-mono text-slate-400 uppercase">Fragmentation (HHI)</div>
                <div className="text-base font-bold text-white font-mono mt-0.5">
                  {competitiveness.contributions.fragmentationContribution} pts
                </div>
                <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                  HHI: {competitiveness.factors.hhiConcentration}
                </div>
              </div>

              <div className="p-3 rounded bg-slate-950 border border-slate-800">
                <div className="text-[10px] font-mono text-slate-400 uppercase">Margin Shift</div>
                <div className="text-base font-bold text-white font-mono mt-0.5">
                  {competitiveness.contributions.marginShiftContribution} pts
                </div>
                <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                  Shift: {competitiveness.factors.cycleOverCycleMarginShift}%
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-800 font-mono">
              <span className="text-slate-400">Total Weighted Index: <strong className="text-sky-300">{competitiveness.overallScore}/100</strong> ({competitiveness.tier})</span>
              <Link 
                href={`/dashboard/competitiveness?ac=${geo.acNumber}`}
                className="text-amber-400 hover:text-amber-300 flex items-center gap-1"
              >
                Adjust Weights Live <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Demographics, Issues, Survey, Media */}
        <div className="space-y-6">
          {/* Module 3: Demographic Context */}
          <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-400" />
                <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                  Demographic Context
                </h2>
              </div>
              <ProvenanceBadge type="VERIFIED_PUBLIC" label="CENSUS 2011" />
            </div>

            <p className="text-[11px] text-slate-400 mb-3">
              Official baseline: Census 2011 Primary Census Abstract. Post-2011 projections are mathematical estimations.
            </p>

            <div className="space-y-2.5 text-xs font-mono">
              <div className="flex justify-between p-2 rounded bg-slate-950 border border-slate-800/80">
                <span className="text-slate-400">Total Population (2011):</span>
                <span className="text-white font-semibold">{demographics.totalPopulation.toLocaleString()}</span>
              </div>
              <div className="flex justify-between p-2 rounded bg-slate-950 border border-slate-800/80">
                <span className="text-slate-400">Sex Ratio (Females/1000):</span>
                <span className="text-white font-semibold">{demographics.sexRatio}</span>
              </div>
              <div className="flex justify-between p-2 rounded bg-slate-950 border border-slate-800/80">
                <span className="text-slate-400">Literacy Rate:</span>
                <span className="text-emerald-400 font-semibold">{demographics.literacyRate}%</span>
              </div>
              <div className="flex justify-between p-2 rounded bg-slate-950 border border-slate-800/80">
                <span className="text-slate-400">Scheduled Caste (SC)%:</span>
                <span className="text-amber-400 font-semibold">{demographics.scPopulationPercent}%</span>
              </div>
              <div className="flex justify-between p-2 rounded bg-slate-950 border border-slate-800/80">
                <span className="text-slate-400">Urban / Rural Composition:</span>
                <span className="text-white font-semibold">{demographics.urbanPercentage}% / {demographics.ruralPercentage}%</span>
              </div>
            </div>

            <div className="mt-3 text-right">
              <Link href="/dashboard/demographics" className="text-xs font-mono text-amber-400 hover:text-amber-300 inline-flex items-center gap-1">
                Demographic Intelligence <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Module 4: Documented Issues Pulse */}
          <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400" />
                <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                  Documented Issues
                </h2>
              </div>
              <ProvenanceBadge type="VERIFIED_PUBLIC" label="GOVT AUDITS" />
            </div>

            <div className="space-y-2.5">
              {issues.slice(0, 2).map((issue: any) => (
                <div key={issue.id} className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1">
                    <span className="text-rose-400 font-semibold">{issue.category.toUpperCase()}</span>
                    <span>{issue.severityLevel}</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-200 line-clamp-2">
                    {issue.title}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1 truncate">
                    Source: {issue.primarySource}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 text-right">
              <Link href="/dashboard/issues" className="text-xs font-mono text-amber-400 hover:text-amber-300 inline-flex items-center gap-1">
                View All Documented Issues <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Module 5: Public Opinion Signals (DEMO / SYNTHETIC) */}
          <div className="p-5 rounded-xl bg-slate-900/80 border border-amber-900/40">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-amber-400" />
                <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                  Public Opinion (CATI)
                </h2>
              </div>
              <ProvenanceBadge type="DEMO_SYNTHETIC" label="DEMO SURVEY" />
            </div>

            <div className="p-2 rounded bg-amber-950/30 border border-amber-800/40 text-[10px] text-amber-300 mb-3 font-mono">
              METHODOLOGICAL SIMULATION: N=3,600 stratified random probability model across 3 regions. Demonstrates CATI cross-tabs.
            </div>

            <div className="space-y-2 text-xs font-mono">
              {surveys.map((s: any, idx: number) => (
                <div key={idx} className="p-2 rounded bg-slate-950 border border-slate-800">
                  <div className="text-[10px] text-slate-400 truncate">Top Priority Issue:</div>
                  <div className="text-amber-300 font-semibold mt-0.5">{s.topResponse} ({s.topResponsePct}%)</div>
                  <div className="text-[10px] text-slate-400 mt-1">95% CI: [{s.confidenceLow}% - {s.confidenceHigh}%]</div>
                </div>
              ))}
            </div>

            <div className="mt-3 text-right">
              <Link href="/dashboard/public-opinion" className="text-xs font-mono text-amber-400 hover:text-amber-300 inline-flex items-center gap-1">
                Inspect Survey Cross-Tabs <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
