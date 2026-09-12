'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  Vote, 
  TrendingUp, 
  TrendingDown, 
  PieChart, 
  BarChart3, 
  ShieldCheck, 
  AlertCircle,
  Calculator,
  ChevronRight
} from 'lucide-react';
import { useDashboardContext } from '@/lib/context/DashboardContext';
import { ConstituencyRepository } from '@/lib/db/repository';
import { ProvenanceBadge } from '@/components/ui/badge';
import { ALL_117_CONSTITUENCIES } from '@/lib/data/punjab-geo';

function ElectoralContent() {
  const searchParams = useSearchParams();
  const { selectedAcNumber, setSelectedAcNumber } = useDashboardContext();

  const acQuery = searchParams.get('ac');
  const activeAc = acQuery ? parseInt(acQuery, 10) : selectedAcNumber;
  const dossier = ConstituencyRepository.getConstituencyById(activeAc) || ConstituencyRepository.getConstituencyById(18)!;

  const { geo, district, regionInfo, electoral } = dossier;

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      {/* Header */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-mono font-bold text-amber-400">ELECTORAL LAYER</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-slate-300">MULTI-CYCLE RETURNS</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-emerald-400">ECI FORM 20 AUDITED</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Electoral Intelligence & Historical Returns
            <ProvenanceBadge type="VERIFIED_PUBLIC" label="ECI OFFICIAL RETURNS" />
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Official constituency vote returns, candidate rank orders, and turnout volatility across Vidhan Sabha and Lok Sabha cycles.
          </p>
        </div>

        {/* AC Switcher */}
        <div className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
          <span className="text-xs font-mono text-slate-400">CONSTITUENCY:</span>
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

      {/* Mandatory Separation Notice */}
      <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300 font-mono">
        <strong className="text-amber-400">RESEARCH RULE:</strong> Assembly Elections (2017 & 2022) and Lok Sabha Parliamentary Segment Results (2024) are evaluated separately. Assembly dynamics reflect local anti-incumbency and state issues; Parliamentary segments reflect national leadership dynamics.
      </div>

      {/* 2022 Vidhan Sabha Card */}
      <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Vote className="w-4 h-4 text-amber-400" />
            <h2 className="text-base font-bold text-white">
              2022 Vidhan Sabha General Assembly Election
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-400">
            Total Electors: <strong className="text-white">{electoral.assembly2022.totalElectors.toLocaleString()}</strong>
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
          <div className="p-3 rounded bg-slate-950 border border-slate-800">
            <div className="text-[10px] text-slate-400 uppercase">Turnout %</div>
            <div className="text-lg font-bold text-white mt-0.5">{electoral.assembly2022.turnoutPercentage}%</div>
            <div className="text-[10px] text-slate-400">{electoral.assembly2022.votesPolled.toLocaleString()} polled</div>
          </div>

          <div className="p-3 rounded bg-slate-950 border border-slate-800">
            <div className="text-[10px] text-slate-400 uppercase">Winning Margin</div>
            <div className="text-lg font-bold text-amber-400 mt-0.5">{electoral.assembly2022.marginPercentage}%</div>
            <div className="text-[10px] text-slate-400">{electoral.assembly2022.marginVotes.toLocaleString()} votes</div>
          </div>

          <div className="p-3 rounded bg-slate-950 border border-slate-800">
            <div className="text-[10px] text-slate-400 uppercase">Winner</div>
            <div className="text-sm font-bold text-emerald-400 mt-0.5 truncate">{electoral.assembly2022.winnerCandidate}</div>
            <div className="text-[10px] text-slate-400">{electoral.assembly2022.winnerParty} ({electoral.assembly2022.winnerVoteShare}%)</div>
          </div>

          <div className="p-3 rounded bg-slate-950 border border-slate-800">
            <div className="text-[10px] text-slate-400 uppercase">HHI Concentration</div>
            <div className="text-lg font-bold text-sky-400 mt-0.5">{electoral.assembly2022.hhiConcentration}</div>
            <div className="text-[10px] text-slate-400">Multipolar Contest</div>
          </div>
        </div>

        {/* Candidate Breakdown */}
        <div className="overflow-x-auto pt-2">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="p-2.5">Rank</th>
                <th className="p-2.5">Candidate Name</th>
                <th className="p-2.5">Party</th>
                <th className="p-2.5 text-right">Votes</th>
                <th className="p-2.5 text-right">Vote Share %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {electoral.assembly2022.candidates.map(cand => (
                <tr key={cand.rank} className="hover:bg-slate-800/50">
                  <td className="p-2.5 font-bold">{cand.rank}</td>
                  <td className="p-2.5 text-white font-medium">{cand.candidateName}</td>
                  <td className="p-2.5">
                    <span className="px-2 py-0.5 rounded bg-slate-800 font-bold text-amber-300">
                      {cand.party}
                    </span>
                  </td>
                  <td className="p-2.5 text-right">{cand.votes.toLocaleString()}</td>
                  <td className="p-2.5 text-right font-bold text-white">{cand.voteShare}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2017 Vidhan Sabha Comparison Card */}
      <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Vote className="w-4 h-4 text-sky-400" />
            <h2 className="text-base font-bold text-white">
              2017 Vidhan Sabha General Assembly Election
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-400">
            Turnout: <strong className="text-white">{electoral.assembly2017.turnoutPercentage}%</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
          <div className="p-3 rounded bg-slate-950 border border-slate-800">
            <div className="text-[10px] text-slate-400 uppercase">2017 Winner</div>
            <div className="text-sm font-bold text-sky-400 mt-0.5">{electoral.assembly2017.winnerCandidate}</div>
            <div className="text-slate-400 mt-1">{electoral.assembly2017.winnerParty} ({electoral.assembly2017.winnerVoteShare}%)</div>
          </div>

          <div className="p-3 rounded bg-slate-950 border border-slate-800">
            <div className="text-[10px] text-slate-400 uppercase">2017 Runner-Up</div>
            <div className="text-sm font-bold text-slate-200 mt-0.5">{electoral.assembly2017.runnerUpCandidate}</div>
            <div className="text-slate-400 mt-1">{electoral.assembly2017.runnerUpParty} ({electoral.assembly2017.runnerUpVoteShare}%)</div>
          </div>

          <div className="p-3 rounded bg-slate-950 border border-slate-800">
            <div className="text-[10px] text-slate-400 uppercase">2017 Margin</div>
            <div className="text-sm font-bold text-amber-400 mt-0.5">{electoral.assembly2017.marginPercentage}%</div>
            <div className="text-slate-400 mt-1">{electoral.assembly2017.marginVotes.toLocaleString()} votes</div>
          </div>
        </div>
      </div>

      {/* 2024 Lok Sabha Segment Returns (Disaggregated) */}
      {electoral.lokSabha2024Segment && (
        <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold text-sky-400 font-mono">
              2024 Lok Sabha Parliamentary Election Segment Performance
            </span>
            <ProvenanceBadge type="VERIFIED_PUBLIC" label="PARLIAMENTARY SEGMENT" />
          </div>
          <p className="text-xs text-slate-300 font-mono leading-relaxed">
            In the 2024 Lok Sabha election, this segment polled <strong>{electoral.lokSabha2024Segment.turnoutPercentage}%</strong>. The leading parliamentary candidate in this segment was <strong>{electoral.lokSabha2024Segment.winnerCandidate}</strong> ({electoral.lokSabha2024Segment.winnerParty}) with a margin of {electoral.lokSabha2024Segment.marginPercentage}%.
          </p>
        </div>
      )}
    </div>
  );
}

export default function ElectoralPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-400 font-mono text-xs">Loading Electoral Intelligence...</div>}>
      <ElectoralContent />
    </Suspense>
  );
}
