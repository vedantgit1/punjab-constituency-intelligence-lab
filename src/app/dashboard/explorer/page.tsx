'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  Search, 
  Filter, 
  ArrowUpDown, 
  FileSpreadsheet, 
  ExternalLink, 
  SlidersHorizontal,
  CheckSquare,
  Square,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { ConstituencyRepository } from '@/lib/db/repository';
import { PUNJAB_DISTRICTS, PUNJAB_REGIONS } from '@/lib/data/punjab-geo';
import { ProvenanceBadge } from '@/components/ui/badge';
import { useDashboardContext } from '@/lib/context/DashboardContext';

export default function ConstituencyExplorerPage() {
  const { setSelectedAcNumber } = useDashboardContext();
  const allConstituencies = useMemo(() => ConstituencyRepository.getAllConstituencies(), []);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('ALL');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('ALL');
  const [selectedReservation, setSelectedReservation] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'acNumber' | 'turnout' | 'margin' | 'competitiveness' | 'literacy' | 'scPct'>('acNumber');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [selectedForComparison, setSelectedForComparison] = useState<number[]>([18, 84]);

  const filteredConstituencies = useMemo(() => {
    return allConstituencies.filter(c => {
      const matchesSearch = !searchQuery || 
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        c.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.acNumber.toString() === searchQuery;
      
      const matchesRegion = selectedRegion === 'ALL' || c.regionCode === selectedRegion;
      const matchesDistrict = selectedDistrict === 'ALL' || c.districtCode === selectedDistrict;
      const matchesReservation = selectedReservation === 'ALL' || c.reservedCategory === selectedReservation;

      return matchesSearch && matchesRegion && matchesDistrict && matchesReservation;
    }).sort((a, b) => {
      let valA: number = 0;
      let valB: number = 0;

      if (sortBy === 'acNumber') { valA = a.acNumber; valB = b.acNumber; }
      else if (sortBy === 'turnout') { valA = a.latestTurnout; valB = b.latestTurnout; }
      else if (sortBy === 'margin') { valA = a.marginPercentage; valB = b.marginPercentage; }
      else if (sortBy === 'competitiveness') { valA = a.competitivenessScore; valB = b.competitivenessScore; }
      else if (sortBy === 'literacy') { valA = a.literacyRate; valB = b.literacyRate; }
      else if (sortBy === 'scPct') { valA = a.scPopulationPercent; valB = b.scPopulationPercent; }

      return sortOrder === 'asc' ? valA - valB : valB - valA;
    });
  }, [allConstituencies, searchQuery, selectedRegion, selectedDistrict, selectedReservation, sortBy, sortOrder]);

  const toggleComparison = (acNumber: number) => {
    if (selectedForComparison.includes(acNumber)) {
      setSelectedForComparison(prev => prev.filter(n => n !== acNumber));
    } else {
      if (selectedForComparison.length >= 4) {
        alert('You can compare a maximum of 4 constituencies simultaneously.');
        return;
      }
      setSelectedForComparison(prev => [...prev, acNumber]);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      {/* Header */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-mono font-bold text-amber-400">117 CONSTITUENCIES</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-slate-300">23 DISTRICTS</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-emerald-400">100% AUDITED</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Constituency Intelligence Explorer
            <ProvenanceBadge type="VERIFIED_PUBLIC" label="ECI 2022 FORM 20" />
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Filter, rank, and synchronize multi-cycle electoral returns and Census demographic baselines across all 117 Punjab seats.
          </p>
        </div>

        {/* Selected comparison counter */}
        {selectedForComparison.length > 0 && (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-amber-950/40 border border-amber-500/40 shrink-0">
            <div className="text-xs font-mono">
              <span className="text-amber-300 font-bold">{selectedForComparison.length} selected</span> for comparison:
              <span className="text-slate-300 ml-1">#{selectedForComparison.join(', #')}</span>
            </div>
            <Link
              href={`/dashboard/copilot?compare=${selectedForComparison.join(',')}`}
              className="px-3 py-1.5 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1 cursor-pointer transition-colors"
            >
              <span>Compare</span> <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>

      {/* Filter and Control Bar */}
      <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Search text */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search AC name, district, #..."
              className="w-full bg-slate-950 border border-slate-700/80 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Region filter */}
          <div>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-lg px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Regions (Statewide)</option>
              <option value="MAJHA">Majha Region (25 Seats)</option>
              <option value="DOABA">Doaba Region (23 Seats)</option>
              <option value="MALWA">Malwa Region (69 Seats)</option>
            </select>
          </div>

          {/* District filter */}
          <div>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-lg px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="ALL">All 23 Districts</option>
              {PUNJAB_DISTRICTS.map(d => (
                <option key={d.code} value={d.code}>
                  {d.name} ({d.acCount} ACs)
                </option>
              ))}
            </select>
          </div>

          {/* Reservation filter */}
          <div>
            <select
              value={selectedReservation}
              onChange={(e) => setSelectedReservation(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-lg px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Categories (GEN & SC)</option>
              <option value="GEN">General Seats</option>
              <option value="SC">Scheduled Caste (SC) Reserved</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="flex items-center gap-1">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-lg px-3 py-2 text-xs font-mono text-amber-300 focus:outline-none cursor-pointer"
            >
              <option value="acNumber">Sort: AC Number</option>
              <option value="turnout">Sort: Turnout %</option>
              <option value="margin">Sort: Winning Margin %</option>
              <option value="competitiveness">Sort: Competitiveness</option>
              <option value="literacy">Sort: Literacy Rate</option>
              <option value="scPct">Sort: SC Population %</option>
            </select>
            <button
              onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
              className="p-2 bg-slate-950 border border-slate-700 rounded-lg hover:bg-slate-800 text-slate-300 cursor-pointer"
              title={`Toggle sort order (Current: ${sortOrder.toUpperCase()})`}
            >
              <ArrowUpDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1">
          <span>Showing <strong className="text-white">{filteredConstituencies.length}</strong> of 117 Assembly Constituencies</span>
          <span>Click checkbox to select for multi-seat comparison</span>
        </div>
      </div>

      {/* Explorer Results Table */}
      <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 overflow-x-auto">
        <table className="w-full text-left text-xs font-mono">
          <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
            <tr>
              <th className="p-3 w-8">Comp</th>
              <th className="p-3">#</th>
              <th className="p-3">Constituency</th>
              <th className="p-3">District</th>
              <th className="p-3">Region</th>
              <th className="p-3 text-right">2022 Turnout</th>
              <th className="p-3">Winner (2022)</th>
              <th className="p-3 text-right">Margin %</th>
              <th className="p-3 text-right">Competitiveness</th>
              <th className="p-3 text-right">Literacy</th>
              <th className="p-3 text-right">SC %</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-slate-300">
            {filteredConstituencies.map(c => {
              const isSelected = selectedForComparison.includes(c.acNumber);
              return (
                <tr key={c.acNumber} className={`hover:bg-slate-800/50 transition-colors ${isSelected ? 'bg-amber-950/20' : ''}`}>
                  <td className="p-3">
                    <button 
                      onClick={() => toggleComparison(c.acNumber)}
                      className="cursor-pointer text-slate-400 hover:text-amber-400"
                      title="Select for comparison"
                    >
                      {isSelected ? <CheckSquare className="w-4 h-4 text-amber-400" /> : <Square className="w-4 h-4 text-slate-600" />}
                    </button>
                  </td>
                  <td className="p-3 font-bold text-amber-400">{c.acNumber}</td>
                  <td className="p-3">
                    <Link 
                      href={`/dashboard/constituency?ac=${c.acNumber}`}
                      onClick={() => setSelectedAcNumber(c.acNumber)}
                      className="font-bold text-white hover:text-amber-300 transition-colors"
                    >
                      {c.name}
                    </Link>
                    {c.reservedCategory === 'SC' && (
                      <span className="ml-1.5 text-[9px] px-1 py-0.2 rounded bg-sky-950 text-sky-400 border border-sky-800">
                        SC
                      </span>
                    )}
                  </td>
                  <td className="p-3 text-slate-400">{c.district}</td>
                  <td className="p-3">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                      c.regionCode === 'MAJHA' ? 'text-emerald-400 bg-emerald-950/60' :
                      c.regionCode === 'DOABA' ? 'text-sky-400 bg-sky-950/60' :
                      'text-amber-400 bg-amber-950/60'
                    }`}>
                      {c.region}
                    </span>
                  </td>
                  <td className="p-3 text-right font-bold text-white">{c.latestTurnout}%</td>
                  <td className="p-3">
                    <span className="text-white font-medium">{c.winnerParty}</span>
                    <span className="text-slate-500 text-[10px] ml-1">({c.winnerVoteShare}%)</span>
                  </td>
                  <td className="p-3 text-right font-bold text-amber-400">{c.marginPercentage}%</td>
                  <td className="p-3 text-right">
                    <span className={`font-bold ${
                      c.competitivenessScore >= 75 ? 'text-rose-400' :
                      c.competitivenessScore >= 50 ? 'text-amber-400' : 'text-slate-400'
                    }`}>
                      {c.competitivenessScore}
                    </span>
                    <span className="text-slate-500 text-[10px]">/100</span>
                  </td>
                  <td className="p-3 text-right text-slate-300">{c.literacyRate}%</td>
                  <td className="p-3 text-right text-slate-300">{c.scPopulationPercent}%</td>
                  <td className="p-3 text-center">
                    <Link
                      href={`/dashboard/constituency?ac=${c.acNumber}`}
                      onClick={() => setSelectedAcNumber(c.acNumber)}
                      className="px-2.5 py-1 rounded bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-300 text-[10px] font-bold transition-colors inline-flex items-center gap-1"
                    >
                      <span>Dossier</span>
                      <ChevronRight className="w-3 h-3" />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
