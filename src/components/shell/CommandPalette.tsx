'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, MapPin, FileText, Bot, ArrowRight, CornerDownLeft } from 'lucide-react';
import { ALL_117_CONSTITUENCIES } from '@/lib/data/punjab-geo';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAc: (acNum: number) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectAc,
}) => {
  const router = useRouter();
  const [query, setQuery] = useState('');

  // Keyboard shortcut listener for Ctrl+K / Cmd+K and Esc
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // parent handles toggle
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredConstituencies = ALL_117_CONSTITUENCIES.filter(c => 
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    c.acNumber.toString() === query ||
    c.districtCode.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 8);

  const handleSelect = (acNum: number) => {
    onSelectAc(acNum);
    onClose();
    router.push(`/dashboard/constituency?ac=${acNum}`);
  };

  const handleAction = (href: string) => {
    onClose();
    router.push(href);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl bg-[#0F172A] border border-slate-700 rounded-xl shadow-2xl overflow-hidden flex flex-col">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-amber-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a constituency name (e.g. Amritsar East, Lambi), district, or command..."
            className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
          />
          <button 
            onClick={onClose} 
            className="text-slate-400 hover:text-slate-200 p-1 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-2 divide-y divide-slate-800/50">
          {/* Quick Actions */}
          <div className="p-2">
            <div className="text-[10px] font-mono uppercase text-slate-400 mb-1.5 px-2">Quick Commands</div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => handleAction('/dashboard/copilot')}
                className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-left text-xs text-slate-200 transition-colors cursor-pointer"
              >
                <Bot className="w-4 h-4 text-purple-400" />
                <span>Ask AI Research Copilot</span>
              </button>
              <button
                onClick={() => handleAction('/dashboard/competitiveness')}
                className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-left text-xs text-slate-200 transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-amber-400" />
                <span>Competitiveness Live Index</span>
              </button>
              <button
                onClick={() => handleAction('/dashboard/geospatial')}
                className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-left text-xs text-slate-200 transition-colors cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>Geospatial Punjab Map</span>
              </button>
              <button
                onClick={() => handleAction('/dashboard/report-builder')}
                className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-left text-xs text-slate-200 transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-sky-400" />
                <span>Generate Intelligence Brief</span>
              </button>
            </div>
          </div>

          {/* Constituencies */}
          <div className="p-2">
            <div className="text-[10px] font-mono uppercase text-slate-400 mb-1.5 px-2">Constituencies</div>
            {filteredConstituencies.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-500">
                No matching constituencies found for &quot;{query}&quot;
              </div>
            ) : (
              filteredConstituencies.map(c => (
                <div
                  key={c.acNumber}
                  onClick={() => handleSelect(c.acNumber)}
                  className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-800/80 cursor-pointer transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-amber-400 font-semibold w-8">
                      #{c.acNumber}
                    </span>
                    <div>
                      <div className="text-xs font-medium text-slate-200 group-hover:text-white">
                        {c.name}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        District {c.districtCode} • {c.regionCode} • {c.reservedCategory}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-slate-400 group-hover:text-amber-400 text-xs font-mono">
                    <span>Open Dossier</span>
                    <CornerDownLeft className="w-3.5 h-3.5" />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Footer info */}
        <div className="p-2.5 bg-slate-950 border-t border-slate-800 text-[10px] font-mono text-slate-400 flex items-center justify-between">
          <span>Navigate with mouse or keyboard</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
};
