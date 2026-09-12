'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Search,
  FileSpreadsheet,
  Vote,
  Users,
  MapPin,
  AlertCircle,
  Radio,
  Newspaper,
  Gauge,
  BookMarked,
  GitFork,
  Bot,
  Database,
  FileCheck2,
  GraduationCap,
  Settings,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
  badgeColor?: string;
}

const NAV_ITEMS: NavItem[] = [
  { name: 'OVERVIEW', href: '/dashboard', icon: LayoutDashboard },
  { name: 'CONSTITUENCY EXPLORER', href: '/dashboard/explorer', icon: Search },
  { name: 'CONSTITUENCY DOSSIER', href: '/dashboard/constituency', icon: FileSpreadsheet, badge: 'Dossier' },
  { name: 'ELECTORAL INTELLIGENCE', href: '/dashboard/electoral', icon: Vote },
  { name: 'DEMOGRAPHIC INTELLIGENCE', href: '/dashboard/demographics', icon: Users },
  { name: 'GEOSPATIAL INTELLIGENCE', href: '/dashboard/geospatial', icon: MapPin },
  { name: 'ISSUE INTELLIGENCE', href: '/dashboard/issues', icon: AlertCircle },
  { name: 'PUBLIC OPINION', href: '/dashboard/public-opinion', icon: Radio, badge: 'CATI', badgeColor: 'bg-amber-950 text-amber-300 border-amber-800' },
  { name: 'NARRATIVE MONITOR', href: '/dashboard/narrative', icon: Newspaper },
  { name: 'COMPETITIVENESS', href: '/dashboard/competitiveness', icon: Gauge, badge: 'Live Index' },
  { name: 'RESEARCH NOTEBOOK', href: '/dashboard/notebook', icon: BookMarked },
  { name: 'EVIDENCE GRAPH', href: '/dashboard/evidence-graph', icon: GitFork },
  { name: 'AI RESEARCH COPILOT', href: '/dashboard/copilot', icon: Bot, badge: '14 Tools', badgeColor: 'bg-purple-950 text-purple-300 border-purple-800' },
  { name: 'DATA & SOURCES', href: '/dashboard/data-sources', icon: Database },
  { name: 'REPORT BUILDER', href: '/dashboard/report-builder', icon: FileCheck2, badge: '13-Sec' },
  { name: 'METHODOLOGY', href: '/dashboard/methodology', icon: GraduationCap },
  { name: 'SETTINGS', href: '/dashboard/settings', icon: Settings },
];

export const Sidebar: React.FC = () => {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-[#090E17] border-r border-slate-800/80 flex flex-col justify-between shrink-0 h-screen sticky top-0 overflow-hidden select-none z-30">
      {/* Brand Header */}
      <div>
        <div className="p-4 border-b border-slate-800/80 flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center font-bold text-slate-950 text-xs shadow-md shadow-amber-900/30">
            PCIL
          </div>
          <div className="overflow-hidden">
            <h2 className="text-xs font-bold tracking-wider text-slate-100 uppercase truncate">
              PUNJAB INTELLIGENCE
            </h2>
            <div className="text-[10px] font-mono text-amber-400 truncate">
              RESEARCH WORKSTATION
            </div>
          </div>
        </div>

        {/* Navigation List */}
        <nav className="p-2 space-y-0.5 overflow-y-auto max-h-[calc(100vh-140px)] scrollbar-thin">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition-all group ${
                  isActive
                    ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-400' : 'text-slate-400 group-hover:text-slate-300'}`} />
                  <span className="truncate tracking-wide">{item.name}</span>
                </div>

                {item.badge && (
                  <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono font-semibold border ${
                    item.badgeColor || 'bg-slate-800 text-slate-300 border-slate-700'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer System Status */}
      <div className="p-3 border-t border-slate-800/80 bg-[#070B12]">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>DATA HEALTH: 100%</span>
          </span>
          <span className="text-slate-400">117 ACs</span>
        </div>
        <div className="text-[10px] text-slate-400 font-mono mt-1 truncate">
          ETHICS: AGGREGATE LEVEL ONLY
        </div>
      </div>
    </aside>
  );
};
