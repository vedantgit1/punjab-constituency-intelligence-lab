'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  MapPin, 
  Layers, 
  Search, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Info, 
  ShieldCheck, 
  ArrowUpRight,
  Filter
} from 'lucide-react';
import { ConstituencyRepository } from '@/lib/db/repository';
import { ALL_117_CONSTITUENCIES, PUNJAB_REGIONS } from '@/lib/data/punjab-geo';
import { ProvenanceBadge } from '@/components/ui/badge';
import { useDashboardContext } from '@/lib/context/DashboardContext';

type MapLayerType = 'turnout' | 'competitiveness' | 'margin' | 'party' | 'region';

export default function GeospatialPage() {
  const router = useRouter();
  const { setSelectedAcNumber } = useDashboardContext();
  const allConstituencies = useMemo(() => ConstituencyRepository.getAllConstituencies(), []);

  const [activeLayer, setActiveLayer] = useState<MapLayerType>('turnout');
  const [selectedRegionFilter, setSelectedRegionFilter] = useState<string>('ALL');
  const [hoveredAc, setHoveredAc] = useState<any | null>(null);
  const [searchAc, setSearchAc] = useState('');
  const [zoomLevel, setZoomLevel] = useState(1);

  // Filtered constituencies for rendering
  const displayedConstituencies = useMemo(() => {
    return allConstituencies.filter(c => {
      const matchRegion = selectedRegionFilter === 'ALL' || c.regionCode === selectedRegionFilter;
      const matchSearch = !searchAc || c.name.toLowerCase().includes(searchAc.toLowerCase()) || c.acNumber.toString() === searchAc;
      return matchRegion && matchSearch;
    });
  }, [allConstituencies, selectedRegionFilter, searchAc]);

  // Color generator for active layer
  const getNodeColor = (c: any) => {
    if (activeLayer === 'turnout') {
      if (c.latestTurnout >= 78) return '#10B981'; // Emerald (High turnout)
      if (c.latestTurnout >= 72) return '#F59E0B'; // Amber
      if (c.latestTurnout >= 65) return '#38BDF8'; // Sky
      return '#F43F5E'; // Rose (Low turnout)
    }

    if (activeLayer === 'competitiveness') {
      if (c.competitivenessScore >= 75) return '#EF4444'; // Red (Battleground)
      if (c.competitivenessScore >= 55) return '#F59E0B'; // Amber (Competitive)
      if (c.competitivenessScore >= 40) return '#0EA5E9'; // Sky
      return '#64748B'; // Slate (Safe)
    }

    if (activeLayer === 'margin') {
      if (c.marginPercentage < 5) return '#EF4444'; // Razor thin < 5%
      if (c.marginPercentage < 12) return '#F59E0B'; // Narrow < 12%
      if (c.marginPercentage < 22) return '#38BDF8'; // Moderate
      return '#10B981'; // Landslide > 22%
    }

    if (activeLayer === 'party') {
      if (c.winnerParty === 'AAP') return '#F59E0B';
      if (c.winnerParty === 'INC') return '#0284C7';
      if (c.winnerParty === 'SAD') return '#1E3A8A';
      if (c.winnerParty === 'BJP') return '#EA580C';
      return '#64748B';
    }

    if (activeLayer === 'region') {
      if (c.regionCode === 'MAJHA') return '#10B981';
      if (c.regionCode === 'DOABA') return '#6366F1';
      return '#F59E0B'; // Malwa
    }

    return '#F59E0B';
  };

  const handleAcClick = (acNumber: number) => {
    setSelectedAcNumber(acNumber);
    router.push(`/dashboard/constituency?ac=${acNumber}`);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      {/* Header */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-mono font-bold text-emerald-400">GIS CARTOGRAPHY</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-slate-300">117 AC VECTOR NODES</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-amber-400">PUNJAB STATE BOUNDARY</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Geospatial Electoral Intelligence Map
            <ProvenanceBadge type="VERIFIED_PUBLIC" label="SURVEY OF INDIA DELIMITATION" />
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Interactive multi-layer cartography across all 117 Punjab Assembly seats. Click any node to open its intelligence dossier.
          </p>
        </div>

        {/* Controls: Layer Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-lg border border-slate-800 overflow-x-auto">
          {[
            { id: 'turnout', label: 'Turnout %' },
            { id: 'competitiveness', label: 'Competitiveness' },
            { id: 'margin', label: 'Margin %' },
            { id: 'party', label: 'Party Hold' },
            { id: 'region', label: 'Region' },
          ].map(l => (
            <button
              key={l.id}
              onClick={() => setActiveLayer(l.id as any)}
              className={`px-2.5 py-1 rounded text-xs font-mono font-semibold transition-all cursor-pointer whitespace-nowrap ${
                activeLayer === l.id
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {/* Map Canvas and Legend Container */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left 3 Cols: Interactive Map Vector Canvas */}
        <div className="lg:col-span-3 p-4 rounded-xl bg-slate-950 border border-slate-800 relative overflow-hidden min-h-[560px] flex flex-col justify-between">
          {/* Top Bar on Map */}
          <div className="relative z-10 flex items-center justify-between gap-3 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800/80 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                value={searchAc}
                onChange={(e) => setSearchAc(e.target.value)}
                placeholder="Highlight seat on map..."
                className="bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none w-44"
              />
            </div>

            <div className="flex items-center gap-2">
              <select
                value={selectedRegionFilter}
                onChange={(e) => setSelectedRegionFilter(e.target.value)}
                className="bg-slate-950 border border-slate-700 text-xs font-mono text-slate-300 rounded px-2 py-1 focus:outline-none cursor-pointer"
              >
                <option value="ALL">All 3 Regions</option>
                <option value="MAJHA">Majha</option>
                <option value="DOABA">Doaba</option>
                <option value="MALWA">Malwa</option>
              </select>

              <div className="flex items-center border border-slate-800 rounded bg-slate-950">
                <button
                  onClick={() => setZoomLevel(prev => Math.min(prev + 0.2, 1.8))}
                  className="p-1.5 hover:text-amber-400 text-slate-400 cursor-pointer"
                  title="Zoom in"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setZoomLevel(prev => Math.max(prev - 0.2, 0.8))}
                  className="p-1.5 hover:text-amber-400 text-slate-400 cursor-pointer border-l border-slate-800"
                  title="Zoom out"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => { setZoomLevel(1); setSearchAc(''); setSelectedRegionFilter('ALL'); }}
                  className="p-1.5 hover:text-amber-400 text-slate-400 cursor-pointer border-l border-slate-800"
                  title="Reset view"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive SVG Cartographic Field */}
          <div className="relative flex-1 flex items-center justify-center p-4">
            <svg
              viewBox="200 60 700 600"
              className="w-full h-full max-h-[500px] transition-transform duration-300 ease-out cursor-crosshair"
              style={{ transform: `scale(${zoomLevel})` }}
            >
              {/* Background Coordinate Grid */}
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(30, 41, 59, 0.3)" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect x="200" y="60" width="700" height="600" fill="url(#grid)" />

              {/* Regional Boundary Zones */}
              <text x="430" y="140" fill="rgba(16, 185, 129, 0.3)" fontSize="18" fontWeight="bold" fontFamily="monospace">
                MAJHA REGION
              </text>
              <text x="590" y="270" fill="rgba(99, 102, 241, 0.3)" fontSize="18" fontWeight="bold" fontFamily="monospace">
                DOABA REGION
              </text>
              <text x="450" y="480" fill="rgba(245, 158, 11, 0.3)" fontSize="24" fontWeight="bold" fontFamily="monospace">
                MALWA REGION
              </text>

              {/* Connecting Triangulation Network Lines */}
              {displayedConstituencies.slice(0, 70).map((c, i) => {
                const next = displayedConstituencies[(i + 3) % displayedConstituencies.length];
                return (
                  <line
                    key={`line-${c.acNumber}-${i}`}
                    x1={c.mapX}
                    y1={c.mapY}
                    x2={next.mapX}
                    y2={next.mapY}
                    stroke="rgba(30, 41, 59, 0.4)"
                    strokeWidth="0.7"
                  />
                );
              })}

              {/* 117 Constituency Vector Nodes */}
              {displayedConstituencies.map(c => {
                const color = getNodeColor(c);
                const isHovered = hoveredAc?.acNumber === c.acNumber;

                return (
                  <g
                    key={c.acNumber}
                    onClick={() => handleAcClick(c.acNumber)}
                    onMouseEnter={() => setHoveredAc(c)}
                    onMouseLeave={() => setHoveredAc(null)}
                    className="cursor-pointer transition-all"
                  >
                    {/* Pulsing ring on hover or key battlegrounds */}
                    {isHovered && (
                      <circle
                        cx={c.mapX}
                        cy={c.mapY}
                        r="14"
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth="1.5"
                        className="animate-ping"
                      />
                    )}

                    {/* Node base circle */}
                    <circle
                      cx={c.mapX}
                      cy={c.mapY}
                      r={isHovered ? 9 : 6.5}
                      fill={color}
                      stroke="#070B12"
                      strokeWidth="1.5"
                    />

                    {/* AC Number Label */}
                    <text
                      x={c.mapX}
                      y={c.mapY - 9}
                      textAnchor="middle"
                      fill={isHovered ? '#FFFFFF' : '#94A3B8'}
                      fontSize={isHovered ? '11' : '8'}
                      fontFamily="monospace"
                      fontWeight={isHovered ? 'bold' : 'normal'}
                    >
                      {c.acNumber}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Map Footer Lat/Long */}
          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-slate-500 pt-2 border-t border-slate-900">
            <span>MAP PROJECTION: TRANSVERSE MERCATOR (PUNJAB BASIN)</span>
            <span>TOTAL VISIBLE NODES: {displayedConstituencies.length} ACs</span>
          </div>
        </div>

        {/* Right 1 Col: Dynamic Hover Dossier Card & Legend */}
        <div className="space-y-4">
          {/* Active Hover / Inspection Card */}
          <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
            <div className="text-[10px] font-mono uppercase text-slate-400">
              Selected Map Node Details
            </div>

            {hoveredAc ? (
              <div className="space-y-3 font-mono">
                <div>
                  <div className="text-xs text-amber-400 font-bold">
                    #{hoveredAc.acNumber} • {hoveredAc.reservedCategory} SEAT
                  </div>
                  <h3 className="text-lg font-extrabold text-white">
                    {hoveredAc.name}
                  </h3>
                  <div className="text-xs text-slate-400 mt-0.5">
                    District: {hoveredAc.district} • {hoveredAc.region}
                  </div>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between p-2 rounded bg-slate-950 border border-slate-800">
                    <span className="text-slate-400">2022 Turnout:</span>
                    <strong className="text-white">{hoveredAc.latestTurnout}%</strong>
                  </div>
                  <div className="flex justify-between p-2 rounded bg-slate-950 border border-slate-800">
                    <span className="text-slate-400">2022 Winner:</span>
                    <strong className="text-emerald-400">{hoveredAc.winnerParty} ({hoveredAc.winnerVoteShare}%)</strong>
                  </div>
                  <div className="flex justify-between p-2 rounded bg-slate-950 border border-slate-800">
                    <span className="text-slate-400">Winning Margin:</span>
                    <strong className="text-amber-400">{hoveredAc.marginPercentage}%</strong>
                  </div>
                  <div className="flex justify-between p-2 rounded bg-slate-950 border border-slate-800">
                    <span className="text-slate-400">Competitiveness:</span>
                    <strong className="text-sky-400">{hoveredAc.competitivenessScore}/100</strong>
                  </div>
                </div>

                <button
                  onClick={() => handleAcClick(hoveredAc.acNumber)}
                  className="w-full py-2 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Open Intelligence Dossier</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="p-8 text-center text-xs font-mono text-slate-500 border border-dashed border-slate-800 rounded-lg">
                Hover over any node on the map to inspect live metrics.
              </div>
            )}
          </div>

          {/* Active Layer Legend Card */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2.5 font-mono text-xs">
            <div className="text-[10px] uppercase text-slate-400 tracking-wider">
              Layer Legend: {activeLayer.toUpperCase()}
            </div>

            {activeLayer === 'turnout' && (
              <div className="space-y-1.5 text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#10B981]" />
                  <span>&gt;= 78% (High Agrarian Turnout)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                  <span>72% - 78% (State Average Tier)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#38BDF8]" />
                  <span>65% - 72% (Moderate Turnout)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#F43F5E]" />
                  <span>&lt; 65% (Urban Low Turnout Lag)</span>
                </div>
              </div>
            )}

            {activeLayer === 'competitiveness' && (
              <div className="space-y-1.5 text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
                  <span>&gt;= 75 (High Battleground)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                  <span>55 - 74 (Competitive)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#0EA5E9]" />
                  <span>40 - 54 (Leaning)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#64748B]" />
                  <span>&lt; 40 (Safe / Landslide Hold)</span>
                </div>
              </div>
            )}

            {activeLayer === 'party' && (
              <div className="space-y-1.5 text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                  <span>AAP (92 Seats)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#0284C7]" />
                  <span>INC (18 Seats)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#1E3A8A]" />
                  <span>SAD (3 Seats)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#EA580C]" />
                  <span>BJP (2 Seats)</span>
                </div>
              </div>
            )}

            {activeLayer === 'region' && (
              <div className="space-y-1.5 text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#10B981]" />
                  <span>Majha (25 Seats)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#6366F1]" />
                  <span>Doaba (23 Seats)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                  <span>Malwa (69 Seats)</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
