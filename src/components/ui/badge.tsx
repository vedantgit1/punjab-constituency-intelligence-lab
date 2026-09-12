'use client';

import React from 'react';
import { ShieldCheck, Calculator, AlertTriangle, Cpu, FileText } from 'lucide-react';

export type ProvenanceBadgeType = 
  | 'VERIFIED_PUBLIC'
  | 'DERIVED_ESTIMATED'
  | 'DEMO_SYNTHETIC'
  | 'USER_IMPORTED'
  | 'AI_GENERATED';

interface ProvenanceBadgeProps {
  type: ProvenanceBadgeType;
  label?: string;
  sourceNote?: string;
  className?: string;
}

export const ProvenanceBadge: React.FC<ProvenanceBadgeProps> = ({
  type,
  label,
  sourceNote,
  className = ''
}) => {
  switch (type) {
    case 'VERIFIED_PUBLIC':
      return (
        <span 
          title={sourceNote || 'Official published government/ECI/Census data'}
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-950/80 text-emerald-300 border border-emerald-800/80 tracking-wide ${className}`}
        >
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          {label || 'VERIFIED PUBLIC DATA'}
        </span>
      );

    case 'DERIVED_ESTIMATED':
      return (
        <span 
          title={sourceNote || 'Mathematically calculated from verified baseline using published formula'}
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-sky-950/80 text-sky-300 border border-sky-800/80 tracking-wide ${className}`}
        >
          <Calculator className="w-3.5 h-3.5 text-sky-400" />
          {label || 'DERIVED / ESTIMATED'}
        </span>
      );

    case 'DEMO_SYNTHETIC':
      return (
        <span 
          title={sourceNote || 'Demonstration research dataset. Never cite as real election results or actual field survey.'}
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-950/90 text-amber-300 border border-amber-800/80 tracking-wide ${className}`}
        >
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
          {label || 'DEMO / SYNTHETIC DATA'}
        </span>
      );

    case 'USER_IMPORTED':
      return (
        <span 
          title={sourceNote || 'User-uploaded dataset through data ingestion pipeline'}
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-pink-950/80 text-pink-300 border border-pink-800/80 tracking-wide ${className}`}
        >
          <FileText className="w-3.5 h-3.5 text-pink-400" />
          {label || 'USER-IMPORTED DATA'}
        </span>
      );

    case 'AI_GENERATED':
      return (
        <span 
          title={sourceNote || 'AI-assisted research synthesis grounded in repository evidence'}
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-950/80 text-purple-300 border border-purple-800/80 tracking-wide ${className}`}
        >
          <Cpu className="w-3.5 h-3.5 text-purple-400" />
          {label || 'AI-ASSISTED'}
        </span>
      );

    default:
      return null;
  }
};
