'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  Users, 
  TrendingUp, 
  ShieldCheck, 
  Calculator, 
  AlertTriangle,
  FileSpreadsheet,
  Info,
  ChevronRight
} from 'lucide-react';
import { useDashboardContext } from '@/lib/context/DashboardContext';
import { ConstituencyRepository } from '@/lib/db/repository';
import { ProvenanceBadge } from '@/components/ui/badge';
import { ALL_117_CONSTITUENCIES } from '@/lib/data/punjab-geo';

function DemographicsContent() {
  const searchParams = useSearchParams();
  const { selectedAcNumber, setSelectedAcNumber } = useDashboardContext();

  const acQuery = searchParams.get('ac');
  const activeAc = acQuery ? parseInt(acQuery, 10) : selectedAcNumber;
  const dossier = ConstituencyRepository.getConstituencyById(activeAc) || ConstituencyRepository.getConstituencyById(18)!;

  const { geo, district, regionInfo, demographics } = dossier;
  const allConstituencies = useMemo(() => ConstituencyRepository.getAllConstituencies(), []);

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      {/* Header */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-mono font-bold text-emerald-400">DEMOGRAPHIC LAYER</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-slate-300">CENSUS 2011 BASELINE</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-amber-400">DERIVED PROJECTIONS</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Demographic Intelligence & Census Indicators
            <ProvenanceBadge type="VERIFIED_PUBLIC" label="CENSUS 2011 PCA" />
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Official published Census of India 2011 aggregates, caste ratios, literacy rates, and transparent derived projections.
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
                #{c.acNumber} {c.name} ({c.districtCode})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Mandatory Census 2021 Absence Disclaimer */}
      <div className="p-4 rounded-lg bg-slate-950 border border-emerald-800/40 text-xs text-emerald-200 font-mono space-y-1">
        <div className="flex items-center gap-2 text-emerald-400 font-bold">
          <ShieldCheck className="w-4 h-4" /> AUTHORITATIVE PUBLISHED CENSUS SOURCE
        </div>
        <p className="text-slate-300 leading-relaxed">
          The Census of India 2011 (Primary Census Abstract, Punjab State Series) constitutes the last authoritative, officially conducted Census in India. The 2021 Census was indefinitely postponed and has not taken place. Any 2024 population estimates below are strictly categorized as <strong>DERIVED / ESTIMATED</strong> and never implied to be an official Census count.
        </p>
      </div>

      {/* Primary Demographic Baseline Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-base font-bold text-white">
              Official 2011 Baseline Profile: {geo.name}
            </h2>
            <span className="text-xs font-mono text-slate-400">
              District: {district}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-mono">
            <div className="p-3 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-400 uppercase">Total Population (2011)</div>
              <div className="text-lg font-bold text-white mt-1">{demographics.totalPopulation.toLocaleString()}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Males: {demographics.malePopulation?.toLocaleString()}</div>
            </div>

            <div className="p-3 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-400 uppercase">Sex Ratio</div>
              <div className="text-lg font-bold text-amber-400 mt-1">{demographics.sexRatio}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Females per 1,000 Males</div>
            </div>

            <div className="p-3 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-400 uppercase">Literacy Rate</div>
              <div className="text-lg font-bold text-emerald-400 mt-1">{demographics.literacyRate}%</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Effective Total Literacy</div>
            </div>

            <div className="p-3 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-400 uppercase">Scheduled Caste (SC)%</div>
              <div className="text-lg font-bold text-sky-400 mt-1">{demographics.scPopulationPercent}%</div>
              <div className="text-[10px] text-slate-400 mt-0.5">State Average ~31.9%</div>
            </div>

            <div className="p-3 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-400 uppercase">Urban Composition</div>
              <div className="text-lg font-bold text-white mt-1">{demographics.urbanPercentage}%</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Rural: {demographics.ruralPercentage}%</div>
            </div>

            <div className="p-3 rounded bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-400 uppercase">Agrarian Workforce %</div>
              <div className="text-lg font-bold text-amber-400 mt-1">{demographics.agriculturalWorkersPct}%</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Cultivators + Labourers</div>
            </div>
          </div>

          {/* Derived Projection Card */}
          {demographics.derivedProjection && (
            <div className="p-4 rounded-lg bg-sky-950/20 border border-sky-800/40 text-xs font-mono space-y-2">
              <div className="flex items-center gap-2">
                <ProvenanceBadge type="DERIVED_ESTIMATED" label="MATHEMATICAL PROJECTION" />
                <strong className="text-sky-300">2024 Derived Population: {demographics.derivedProjection.projectedPopulation.toLocaleString()}</strong>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                <strong>Method:</strong> {demographics.derivedProjection.estimationMethod}
              </p>
              <p className="text-amber-400/90 text-[10px]">
                <strong>Limitation:</strong> {demographics.derivedProjection.limitations}
              </p>
            </div>
          )}
        </div>

        {/* Right Col: Regional Comparison Snapshot */}
        <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-base font-bold text-white">
              Regional Averages
            </h2>
            <span className="text-xs font-mono text-amber-400">
              Census 2011
            </span>
          </div>

          <div className="space-y-3 text-xs font-mono">
            <div className="p-3 rounded bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-emerald-400 font-bold">Majha (25 Seats)</div>
              <div className="text-slate-300 text-[11px]">Avg Literacy: ~76.2% • Avg SC%: ~28.5% • Agri Workers: ~35%</div>
            </div>

            <div className="p-3 rounded bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-sky-400 font-bold">Doaba (23 Seats)</div>
              <div className="text-slate-300 text-[11px]">Avg Literacy: ~81.5% • Avg SC%: ~37.4% (Highest in India)</div>
            </div>

            <div className="p-3 rounded bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-amber-400 font-bold">Malwa (69 Seats)</div>
              <div className="text-slate-300 text-[11px]">Avg Literacy: ~70.5% • Avg SC%: ~32.1% • Agri Workers: ~52%</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DemographicsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-400 font-mono text-xs">Loading Demographic Intelligence...</div>}>
      <DemographicsContent />
    </Suspense>
  );
}
