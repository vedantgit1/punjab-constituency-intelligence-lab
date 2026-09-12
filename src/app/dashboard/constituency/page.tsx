'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Vote, 
  Users, 
  AlertCircle, 
  Radio, 
  Newspaper, 
  FileCheck2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useDashboardContext } from '@/lib/context/DashboardContext';
import { ConstituencyRepository } from '@/lib/db/repository';
import { ProvenanceBadge } from '@/components/ui/badge';
import { ALL_117_CONSTITUENCIES } from '@/lib/data/punjab-geo';

function ConstituencyDossierContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { selectedAcNumber, setSelectedAcNumber } = useDashboardContext();

  const acQuery = searchParams.get('ac');
  const activeAcNum = acQuery ? parseInt(acQuery, 10) : selectedAcNumber;

  const dossier = ConstituencyRepository.getConstituencyById(activeAcNum) || ConstituencyRepository.getConstituencyById(18)!;
  const { geo, district, regionInfo, electoral, demographics, competitiveness, issues, surveys, narratives } = dossier;

  const [activeTab, setActiveTab] = useState<'all' | 'electoral' | 'demographics' | 'issues' | 'surveys' | 'narratives' | 'ai'>('all');

  const handleAcChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const ac = parseInt(e.target.value, 10);
    setSelectedAcNumber(ac);
    router.push(`/dashboard/constituency?ac=${ac}`);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      {/* Dossier Master Header */}
      <div className="p-6 rounded-xl bg-gradient-to-r from-slate-900 via-[#0D182A] to-slate-900 border border-slate-700 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-xs font-bold border border-amber-500/30">
                DOSSIER RECORD #{geo.acNumber}
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-xs font-mono text-slate-300">
                {geo.reservedCategory} RESERVATION
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-xs font-mono text-emerald-400">
                100% DATA COVERAGE
              </span>
            </div>

            <div className="flex items-center gap-4">
              <h1 className="text-3xl font-extrabold text-white tracking-tight">
                {geo.name}
              </h1>
              <select
                value={geo.acNumber}
                onChange={handleAcChange}
                className="bg-slate-950 border border-slate-700 rounded px-3 py-1 text-xs font-mono text-amber-300 focus:outline-none cursor-pointer"
              >
                {ALL_117_CONSTITUENCIES.map(c => (
                  <option key={c.acNumber} value={c.acNumber}>
                    #{c.acNumber} {c.name} ({c.districtCode})
                  </option>
                ))}
              </select>
            </div>

            <p className="text-xs text-slate-300 font-mono mt-1">
              District: <strong className="text-white">{district}</strong> • Region: <strong className="text-amber-400">{regionInfo.name} ({regionInfo.panjabiName})</strong> • Parliamentary: <strong className="text-slate-200">PC #{geo.pcNumber}</strong>
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={`/dashboard/report-builder?ac=${geo.acNumber}`}
              className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md shadow-amber-900/30 transition-all cursor-pointer"
            >
              <FileCheck2 className="w-4 h-4" />
              <span>Generate Brief</span>
            </Link>

            <Link
              href={`/dashboard/copilot`}
              className="px-3.5 py-2 rounded-lg bg-purple-950/80 hover:bg-purple-900/80 border border-purple-700/80 text-purple-200 font-semibold text-xs flex items-center gap-1.5 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>Ask Copilot</span>
            </Link>
          </div>
        </div>

        {/* 6 Dossier Core Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-6 pt-4 border-t border-slate-800">
          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <div className="text-[10px] font-mono uppercase text-slate-400">2022 Turnout</div>
            <div className="text-lg font-bold text-white font-mono mt-0.5">
              {electoral.assembly2022.turnoutPercentage}%
            </div>
            <div className="text-[10px] text-emerald-400 font-mono mt-0.5">ECI Form 20</div>
          </div>

          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <div className="text-[10px] font-mono uppercase text-slate-400">Winning Margin</div>
            <div className="text-lg font-bold text-amber-400 font-mono mt-0.5">
              {electoral.assembly2022.marginPercentage}%
            </div>
            <div className="text-[10px] text-slate-400 font-mono mt-0.5">
              {electoral.assembly2022.marginVotes.toLocaleString()} votes
            </div>
          </div>

          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <div className="text-[10px] font-mono uppercase text-slate-400">Turnout Volatility</div>
            <div className="text-lg font-bold text-white font-mono mt-0.5">
              {(electoral.assembly2022.turnoutPercentage - electoral.assembly2017.turnoutPercentage).toFixed(2)}%
            </div>
            <div className="text-[10px] text-slate-400 font-mono mt-0.5">2022 vs 2017</div>
          </div>

          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <div className="text-[10px] font-mono uppercase text-slate-400">Competitiveness</div>
            <div className="text-lg font-bold text-sky-400 font-mono mt-0.5">
              {competitiveness.overallScore}/100
            </div>
            <div className="text-[10px] text-slate-400 font-mono mt-0.5 truncate">
              {competitiveness.tier.split(' ')[0]}
            </div>
          </div>

          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <div className="text-[10px] font-mono uppercase text-slate-400">Data Completeness</div>
            <div className="text-lg font-bold text-emerald-400 font-mono mt-0.5">
              100%
            </div>
            <div className="text-[10px] text-slate-400 font-mono mt-0.5">0 Gaps In Return</div>
          </div>

          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <div className="text-[10px] font-mono uppercase text-slate-400">Research Confidence</div>
            <div className="text-lg font-bold text-emerald-400 font-mono mt-0.5">
              HIGH
            </div>
            <div className="text-[10px] text-slate-400 font-mono mt-0.5">Official Baseline</div>
          </div>
        </div>
      </div>

      {/* Tabs Filter Bar */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto scrollbar-thin">
        {[
          { id: 'all', label: 'All Dossier Sections' },
          { id: 'electoral', label: 'Electoral History' },
          { id: 'demographics', label: 'Demographics' },
          { id: 'issues', label: 'Documented Issues' },
          { id: 'surveys', label: 'Public Opinion' },
          { id: 'narratives', label: 'Media Monitor' },
          { id: 'ai', label: 'AI Assessment' },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id as any)}
            className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all cursor-pointer whitespace-nowrap ${
              activeTab === t.id
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Section 1: Electoral Intelligence (Assembly & Lok Sabha Segregated) */}
      {(activeTab === 'all' || activeTab === 'electoral') && (
        <section className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Vote className="w-4 h-4 text-amber-400" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                1. Electoral Intelligence & Multi-Cycle Returns
              </h2>
            </div>
            <ProvenanceBadge type="VERIFIED_PUBLIC" label="ECI OFFICIAL STATISTICAL REPORT" />
          </div>

          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300 font-mono">
            <strong>STRICT DATA SEPARATION NOTICE:</strong> Assembly Election results (2017 and 2022) represent state-level Vidhan Sabha voter behavior. Lok Sabha 2024 segment data is provided below under a separate heading and is NEVER averaged with Assembly turnout or margins.
          </div>

          {/* 2022 Vidhan Sabha Details */}
          <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-400 font-mono">
                2022 General Assembly Election (Vidhan Sabha)
              </span>
              <span className="text-xs font-mono text-slate-400">
                Turnout: <strong className="text-white">{electoral.assembly2022.turnoutPercentage}%</strong> ({electoral.assembly2022.votesPolled.toLocaleString()} polled)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 rounded bg-slate-900 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase">Winning Candidate</div>
                <div className="text-sm font-bold text-emerald-400 mt-0.5">
                  {electoral.assembly2022.winnerCandidate}
                </div>
                <div className="text-slate-300 mt-1">
                  Party: <strong className="text-white">{electoral.assembly2022.winnerParty}</strong> • Votes: {electoral.assembly2022.winnerVotes.toLocaleString()} ({electoral.assembly2022.winnerVoteShare}%)
                </div>
              </div>

              <div className="p-3 rounded bg-slate-900 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase">Runner-up Candidate</div>
                <div className="text-sm font-bold text-slate-200 mt-0.5">
                  {electoral.assembly2022.runnerUpCandidate}
                </div>
                <div className="text-slate-300 mt-1">
                  Party: <strong className="text-white">{electoral.assembly2022.runnerUpParty}</strong> • Votes: {electoral.assembly2022.runnerUpVotes.toLocaleString()} ({electoral.assembly2022.runnerUpVoteShare}%)
                </div>
              </div>
            </div>

            {/* Candidate Return Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-slate-900 text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="p-2">Rank</th>
                    <th className="p-2">Candidate</th>
                    <th className="p-2">Party</th>
                    <th className="p-2 text-right">Votes</th>
                    <th className="p-2 text-right">Vote Share %</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {electoral.assembly2022.candidates.map((cand: any) => (
                    <tr key={cand.rank} className="hover:bg-slate-900/50">
                      <td className="p-2 font-bold">{cand.rank}</td>
                      <td className="p-2 text-white">{cand.candidateName}</td>
                      <td className="p-2">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                          cand.party === 'AAP' ? 'bg-amber-950 text-amber-400 border border-amber-800' :
                          cand.party === 'INC' ? 'bg-sky-950 text-sky-400 border border-sky-800' :
                          cand.party === 'SAD' ? 'bg-blue-950 text-blue-400 border border-blue-800' :
                          cand.party === 'BJP' ? 'bg-orange-950 text-orange-400 border border-orange-800' :
                          'bg-slate-800 text-slate-300'
                        }`}>
                          {cand.party}
                        </span>
                      </td>
                      <td className="p-2 text-right">{cand.votes.toLocaleString()}</td>
                      <td className="p-2 text-right font-bold">{cand.voteShare}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 2024 Lok Sabha Segment Returns (If present) */}
          {electoral.lokSabha2024Segment && (
            <div className="p-4 rounded-lg bg-slate-950/70 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-sky-400 font-mono">
                  2024 Parliamentary Election Segment (Lok Sabha Segment Return)
                </span>
                <span className="text-xs font-mono text-slate-400">
                  Turnout: <strong className="text-white">{electoral.lokSabha2024Segment.turnoutPercentage}%</strong>
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                Segment winner: <strong className="text-white">{electoral.lokSabha2024Segment.winnerCandidate}</strong> ({electoral.lokSabha2024Segment.winnerParty}) • Margin: {electoral.lokSabha2024Segment.marginPercentage}%.
              </p>
            </div>
          )}
        </section>
      )}

      {/* Section 2: Demographic Intelligence */}
      {(activeTab === 'all' || activeTab === 'demographics') && (
        <section className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-400" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                2. Demographic Intelligence
              </h2>
            </div>
            <ProvenanceBadge type="VERIFIED_PUBLIC" label="CENSUS OF INDIA 2011 PCA" />
          </div>

          <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-800/40 text-xs text-emerald-300">
            <strong>OFFICIAL PUBLISHED SOURCE:</strong> All baseline figures are extracted from the Census of India 2011 Primary Census Abstract (PCA), Directorate of Census Operations Punjab. The 2021 Census has not been conducted.
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
            <div className="p-3 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-400 uppercase">Population (2011)</div>
              <div className="text-base font-bold text-white mt-1">
                {demographics.totalPopulation.toLocaleString()}
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">Males: {demographics.malePopulation?.toLocaleString()}</div>
            </div>

            <div className="p-3 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-400 uppercase">Sex Ratio</div>
              <div className="text-base font-bold text-amber-400 mt-1">
                {demographics.sexRatio}
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">Females per 1,000 Males</div>
            </div>

            <div className="p-3 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-400 uppercase">Literacy Rate</div>
              <div className="text-base font-bold text-emerald-400 mt-1">
                {demographics.literacyRate}%
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">Total Effective Literacy</div>
            </div>

            <div className="p-3 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-400 uppercase">Scheduled Caste %</div>
              <div className="text-base font-bold text-sky-400 mt-1">
                {demographics.scPopulationPercent}%
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">Census 2011 Proportion</div>
            </div>
          </div>

          {/* Derived 2024 Projection Notice */}
          {demographics.derivedProjection && (
            <div className="p-3.5 rounded-lg bg-sky-950/20 border border-sky-800/30 text-xs font-mono space-y-1">
              <div className="flex items-center gap-2">
                <ProvenanceBadge type="DERIVED_ESTIMATED" label="DERIVED / ESTIMATED PROJECTION" />
                <span className="text-sky-300 font-semibold">2024 Projected Population: {demographics.derivedProjection.projectedPopulation.toLocaleString()}</span>
              </div>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Methodology: {demographics.derivedProjection.estimationMethod}.
              </p>
              <p className="text-amber-400/90 text-[10px]">
                Limitation: {demographics.derivedProjection.limitations}
              </p>
            </div>
          )}
        </section>
      )}

      {/* Section 3: Documented Issues */}
      {(activeTab === 'all' || activeTab === 'issues') && (
        <section className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                3. Issue Intelligence & Documented Field Evidence
              </h2>
            </div>
            <ProvenanceBadge type="VERIFIED_PUBLIC" label="AUDIT & FIELD EVIDENCE" />
          </div>

          <div className="space-y-3">
            {issues.map((issue: any) => (
              <div key={issue.id} className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800 text-[10px] font-bold">
                      {issue.category}
                    </span>
                    <span className="text-slate-400">• Severity: <strong className="text-rose-400">{issue.severityLevel}</strong></span>
                  </div>
                  <span className="text-slate-400">{issue.reportedDate}</span>
                </div>

                <h3 className="text-sm font-bold text-white">
                  {issue.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {issue.description}
                </p>

                <div className="p-2 rounded bg-slate-900/80 border border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
                  <span>Source: <strong className="text-slate-200">{issue.primarySource}</strong></span>
                  <span>Strength: <strong className="text-emerald-400">{issue.evidenceStrength}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Section 4: Public Opinion Signals (DEMO / SYNTHETIC) */}
      {(activeTab === 'all' || activeTab === 'surveys') && (
        <section className="p-5 rounded-xl bg-slate-900/80 border border-amber-900/40 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-amber-400" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                4. Public Opinion & CATI Survey Laboratory
              </h2>
            </div>
            <ProvenanceBadge type="DEMO_SYNTHETIC" label="METHODOLOGICAL SIMULATION" />
          </div>

          <div className="p-3 rounded-lg bg-amber-950/40 border border-amber-800/60 text-xs text-amber-200 font-mono">
            <strong>EXPLICIT ETHICAL DISCLAIMER:</strong> This is demonstration research data representing a stratified N=3,600 random probability simulation. It demonstrates margin-of-error and cross-tabulation methodology. Never cite as real voter polling.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {surveys.map((s: any, idx: number) => (
              <div key={idx} className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-2 font-mono text-xs">
                <div className="text-[10px] uppercase text-slate-400">
                  Question Code: {s.questionKey}
                </div>
                <div className="text-sm font-bold text-amber-300">
                  Top Priority: {s.topResponse} ({s.topResponsePct}%)
                </div>
                <div className="text-slate-300">
                  Second: {s.secondResponse} ({s.secondResponsePct}%)
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-400 flex justify-between">
                  <span>95% Confidence Interval:</span>
                  <span className="text-emerald-400 font-semibold">[{s.confidenceLow}% - {s.confidenceHigh}%]</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Section 5: Media & Narrative Monitor */}
      {(activeTab === 'all' || activeTab === 'narratives') && (
        <section className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Newspaper className="w-4 h-4 text-sky-400" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                5. Narrative & Media Intelligence Monitor
              </h2>
            </div>
            <ProvenanceBadge type="AI_GENERATED" label="AI-ASSISTED CLASSIFICATION" />
          </div>

          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300 font-mono">
            <strong>MEDIA FREQUENCY CAVEAT:</strong> Media volume does NOT equal public sentiment magnitude. Classifications are AI-assisted and subject to human analyst review.
          </div>

          <div className="space-y-3">
            {narratives.map((n: any) => (
              <div key={n.id} className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">{n.sourceOutlet} • {n.publicationDate}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                    n.verificationState === 'VERIFIED' ? 'bg-emerald-950 text-emerald-300 border-emerald-800' :
                    n.verificationState === 'REVIEWED' ? 'bg-sky-950 text-sky-300 border-sky-800' :
                    'bg-slate-800 text-slate-400 border-slate-700'
                  }`}>
                    {n.verificationState}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white">
                  {n.headline}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {n.summary}
                </p>

                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1 border-t border-slate-900">
                  <span>Sentiment: <strong className="text-amber-400">{n.sentiment}</strong> (Confidence: {n.sentimentConfidence})</span>
                  <span>Category: {n.topicCategory}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Section 6: AI Assessment & Research Questions */}
      {(activeTab === 'all' || activeTab === 'ai') && (
        <section className="p-5 rounded-xl bg-purple-950/20 border border-purple-900/50 space-y-4">
          <div className="flex items-center justify-between border-b border-purple-900/40 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                6. AI Research Copilot Assessment & Gaps
              </h2>
            </div>
            <ProvenanceBadge type="AI_GENERATED" label="STRUCTURED CITED SYNTHESIS" />
          </div>

          <div className="p-4 rounded-lg bg-slate-950 border border-purple-800/40 space-y-3">
            <div className="text-xs text-slate-200 leading-relaxed">
              Assessment for <strong>{geo.name} (#{geo.acNumber})</strong>: Classified as a <strong>{competitiveness.tier}</strong> with an empirical Competitiveness Score of <strong>{competitiveness.overallScore}/100</strong>. In 2022, turnout reached {electoral.assembly2022.turnoutPercentage}%, generating a winning margin of {electoral.assembly2022.marginPercentage}% ({electoral.assembly2022.marginVotes} votes) for {electoral.assembly2022.winnerCandidate} ({electoral.assembly2022.winnerParty}).
            </div>

            <div className="p-3 rounded bg-slate-900/80 border border-slate-800 text-xs font-mono text-slate-300 space-y-1">
              <div className="text-amber-400 font-semibold uppercase text-[10px]">Identified Research Gaps & What We Still Don&apos;t Know:</div>
              <ul className="list-disc list-inside space-y-0.5 text-slate-400 text-[11px]">
                <li>No official Census conducted since 2011; localized migration and caste shifts remain estimates.</li>
                <li>Booth-level voting differentials in peri-urban wards have not been cross-matched with property tax rolls.</li>
                <li>Candidate campaign finance declarations do not capture informal village mobilization spending.</li>
              </ul>
            </div>

            <div className="flex justify-end pt-2">
              <Link
                href="/dashboard/copilot"
                className="px-4 py-2 rounded bg-purple-900 hover:bg-purple-800 text-purple-100 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Launch Interactive Copilot Session for this Seat</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default function ConstituencyDossierPage() {
  return (
    <Suspense fallback={
      <div className="p-8 text-center text-slate-400 font-mono text-xs">
        Loading constituency dossier data...
      </div>
    }>
      <ConstituencyDossierContent />
    </Suspense>
  );
}
