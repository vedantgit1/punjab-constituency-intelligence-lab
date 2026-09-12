'use client';

import React, { useState } from 'react';
import { 
  Radio, 
  Table, 
  BarChart3, 
  ShieldAlert, 
  HelpCircle, 
  Info, 
  CheckCircle2, 
  FileSpreadsheet,
  Layers,
  Sparkles
} from 'lucide-react';
import { SURVEY_QUESTIONS, CROSS_TABS_Q1 } from '@/lib/data/punjab-surveys';
import { ProvenanceBadge } from '@/components/ui/badge';

export default function PublicOpinionPage() {
  const [selectedQuestionKey, setSelectedQuestionKey] = useState<string>('Q1_PRIMARY_CONCERN');
  const [selectedCrossTabFilter, setSelectedCrossTabFilter] = useState<'Region' | 'Locality'>('Region');

  const question = SURVEY_QUESTIONS[selectedQuestionKey];
  const crossTabs = CROSS_TABS_Q1.filter(ct => ct.category === selectedCrossTabFilter);

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      {/* Header */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-mono font-bold text-amber-400">PUBLIC OPINION INTELLIGENCE</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-slate-300">CATI SURVEY LABORATORY</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-amber-400">N=3,600 SIMULATION</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Survey Analysis & Cross-Tabulation Laboratory
            <ProvenanceBadge type="DEMO_SYNTHETIC" label="DEMO / SYNTHETIC DATA" />
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Methodological demonstration of CATI probability sampling, question dictionaries, margin of error, and demographic cross-tabs.
          </p>
        </div>
      </div>

      {/* Mandatory Ethical Disclaimer Banner */}
      <div className="p-4 rounded-lg bg-amber-950/40 border border-amber-500/50 text-xs text-amber-200 font-mono space-y-1">
        <div className="flex items-center gap-2 text-amber-400 font-bold">
          <ShieldAlert className="w-4 h-4" /> EXPLICIT METHODOLOGICAL & RESEARCH ETHICS DISCLAIMER
        </div>
        <p className="text-slate-300 leading-relaxed text-[11px]">
          This survey module contains <strong>DEMO / SYNTHETIC RESEARCH DATA</strong> generated to demonstrate CATI cross-tabulation, sampling weights, and confidence intervals. No actual empirical telephone interviewing fieldwork was conducted for this dataset. It must never be presented as real voting intention polling.
        </p>
      </div>

      {/* Survey Metadata Matrix */}
      <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <span className="text-xs font-bold text-white uppercase tracking-wider">
            Sampling Design & Survey Metadata Documentation
          </span>
          <span className="text-amber-400 font-bold">MODE: {question.collectionMode}</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
            <div className="text-[10px] text-slate-400 uppercase">Sample Size</div>
            <div className="text-base font-bold text-white mt-0.5">N = {question.sampleSize.toLocaleString()}</div>
            <div className="text-[10px] text-slate-400">Probability Sample</div>
          </div>

          <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
            <div className="text-[10px] text-slate-400 uppercase">Margin of Error</div>
            <div className="text-base font-bold text-emerald-400 mt-0.5">±2.1%</div>
            <div className="text-[10px] text-slate-400">95% Confidence Interval</div>
          </div>

          <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
            <div className="text-[10px] text-slate-400 uppercase">Fieldwork Period</div>
            <div className="text-base font-bold text-slate-200 mt-0.5">March 2024</div>
            <div className="text-[10px] text-slate-400">{question.fieldDates}</div>
          </div>

          <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
            <div className="text-[10px] text-slate-400 uppercase">Geography</div>
            <div className="text-base font-bold text-amber-400 mt-0.5">Statewide (3 Regions)</div>
            <div className="text-[10px] text-slate-400">Stratified by District</div>
          </div>
        </div>

        <div className="text-[11px] text-slate-400 leading-relaxed pt-1">
          <strong>Sampling Method:</strong> {question.samplingMethod}
        </div>
      </div>

      {/* Question Dictionary & Cross-Tabulations */}
      <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase">ACTIVE QUESTION CODE:</span>
            <h2 className="text-sm font-bold text-white font-mono mt-0.5">
              {question.questionKey}: &quot;{question.questionText}&quot;
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-400">CROSS-TAB BY:</span>
            <select
              value={selectedCrossTabFilter}
              onChange={(e) => setSelectedCrossTabFilter(e.target.value as any)}
              className="bg-slate-950 border border-slate-700 rounded px-2.5 py-1 text-xs font-mono text-amber-300 focus:outline-none cursor-pointer"
            >
              <option value="Region">Socio-Political Region</option>
              <option value="Locality">Locality (Rural vs Urban)</option>
            </select>
          </div>
        </div>

        {/* Cross-Tabulation Matrix Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="p-3">Segment (Sub-Sample)</th>
                {question.responseOptions.slice(0, 5).map((opt, idx) => (
                  <th key={idx} className="p-3 text-right max-w-[140px] truncate" title={opt}>
                    {opt}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {crossTabs.map((ct, idx) => (
                <tr key={idx} className="hover:bg-slate-800/50">
                  <td className="p-3 font-bold text-white">{ct.segment}</td>
                  {question.responseOptions.slice(0, 5).map((opt, oIdx) => {
                    const val = ct.options[opt] || 0;
                    return (
                      <td key={oIdx} className="p-3 text-right">
                        <span className={`font-bold ${val > 30 ? 'text-amber-400' : 'text-slate-300'}`}>
                          {val}%
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-400 leading-relaxed">
          <strong>METHODOLOGICAL INTERPRETATION:</strong> Notice the stark regional divergence in Malwa (where 41.2% prioritize Agricultural Income & MSP) compared to Urban segments (where 36.4% prioritize Youth Employment & Local Jobs). Simulated weights match 2011 Census rural-urban proportions.
        </div>
      </div>
    </div>
  );
}
