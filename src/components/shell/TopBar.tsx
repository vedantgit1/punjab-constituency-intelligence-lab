'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Search, Sparkles, Database, ShieldCheck, HelpCircle, Command } from 'lucide-react';
import { ALL_117_CONSTITUENCIES } from '@/lib/data/punjab-geo';
import { ProvenanceBadge } from '@/components/ui/badge';

interface TopBarProps {
  selectedAcNumber: number;
  onSelectAcNumber: (acNum: number) => void;
  onOpenCommandPalette: () => void;
  onOpenTour: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  selectedAcNumber,
  onSelectAcNumber,
  onOpenCommandPalette,
  onOpenTour,
}) => {
  const router = useRouter();
  const activeAc = ALL_117_CONSTITUENCIES.find(c => c.acNumber === selectedAcNumber) || ALL_117_CONSTITUENCIES[17];

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const ac = parseInt(e.target.value, 10);
    onSelectAcNumber(ac);
    router.push(`/dashboard/constituency?ac=${ac}`);
  };

  return (
    <header className="h-14 bg-[#0A0F1A] border-b border-slate-800/80 px-4 flex items-center justify-between sticky top-0 z-20 select-none">
      {/* Left: Quick Active Constituency Switcher */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono uppercase text-slate-400">ACTIVE AC:</span>
          <select
            value={selectedAcNumber}
            onChange={handleSelectChange}
            className="bg-slate-900 border border-slate-700/80 rounded px-2.5 py-1 text-xs font-semibold text-amber-300 focus:outline-none focus:border-amber-500 cursor-pointer max-w-[200px]"
          >
            {ALL_117_CONSTITUENCIES.map(c => (
              <option key={c.acNumber} value={c.acNumber} className="bg-slate-900 text-slate-200">
                #{c.acNumber} {c.name} ({c.regionCode})
              </option>
            ))}
          </select>
        </div>

        <div className="hidden lg:flex items-center gap-2 text-xs text-slate-400 font-mono border-l border-slate-800 pl-3">
          <span>DISTRICT: <strong className="text-slate-200">{activeAc.districtCode}</strong></span>
          <span className="text-slate-600">•</span>
          <span>REGION: <strong className="text-amber-400">{activeAc.regionCode}</strong></span>
        </div>

        <div className="hidden xl:block ml-2">
          <ProvenanceBadge type="VERIFIED_PUBLIC" label="ECI 2022 FORM 20" />
        </div>
      </div>

      {/* Right: Search, AI Status, Recruiter Tour */}
      <div className="flex items-center gap-3">
        {/* Global Search Button */}
        <button
          onClick={onOpenCommandPalette}
          className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-900/90 hover:bg-slate-800/90 border border-slate-700/80 text-xs text-slate-300 transition-colors cursor-pointer shadow-sm"
        >
          <Search className="w-3.5 h-3.5 text-slate-400" />
          <span className="hidden sm:inline">Search constituencies & claims</span>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.2 bg-slate-800 border border-slate-700 rounded text-[10px] font-mono text-slate-400">
            <Command className="w-2.5 h-2.5" /> K
          </kbd>
        </button>

        {/* AI Model Status Indicator */}
        <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded bg-purple-950/60 border border-purple-800/60 text-xs font-mono text-purple-300">
          <Sparkles className="w-3 h-3 text-purple-400" />
          <span>COPILOT: GROUNDED</span>
        </div>

        {/* 3-Minute Recruiter Tour Button */}
        <button
          onClick={onOpenTour}
          className="px-3 py-1.5 rounded-md bg-gradient-to-r from-amber-500/20 to-amber-600/20 hover:from-amber-500/30 hover:to-amber-600/30 border border-amber-500/40 text-xs font-semibold text-amber-300 flex items-center gap-1.5 cursor-pointer transition-all shadow-sm"
        >
          <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono">3-MIN TOUR</span>
        </button>
      </div>
    </header>
  );
};
