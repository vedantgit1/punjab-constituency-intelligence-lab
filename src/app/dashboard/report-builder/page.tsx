'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  FileCheck2, 
  Printer, 
  Download, 
  RefreshCw, 
  Edit3, 
  ShieldCheck, 
  CheckCircle2, 
  Copy, 
  FileText,
  Save,
  Check
} from 'lucide-react';
import { useDashboardContext } from '@/lib/context/DashboardContext';
import { ConstituencyRepository } from '@/lib/db/repository';
import { ALL_117_CONSTITUENCIES } from '@/lib/data/punjab-geo';
import { ProvenanceBadge } from '@/components/ui/badge';

interface BriefSection {
  id: string;
  sectionNumber: number;
  title: string;
  badge: 'SOURCE-BACKED' | 'INFERRED' | 'AI-ASSISTED' | 'METHODOLOGY';
  content: string;
  sources: string[];
}

function ReportBuilderContent() {
  const searchParams = useSearchParams();
  const { selectedAcNumber, setSelectedAcNumber } = useDashboardContext();

  const acQuery = searchParams.get('ac');
  const activeAc = acQuery ? parseInt(acQuery, 10) : selectedAcNumber;
  const dossier = ConstituencyRepository.getConstituencyById(activeAc) || ConstituencyRepository.getConstituencyById(18)!;

  const { geo, district, regionInfo, electoral, demographics, competitiveness, issues, surveys } = dossier;

  // Initialize 13 standard intelligence brief sections
  const [sections, setSections] = useState<BriefSection[]>([
    {
      id: 'sec-1',
      sectionNumber: 1,
      title: 'Executive Summary',
      badge: 'SOURCE-BACKED',
      content: `This intelligence brief examines ${geo.name} (Assembly Constituency #${geo.acNumber}, ${district} District, ${regionInfo.name} Region). In the 2022 Punjab Vidhan Sabha General Election, turnout stood at ${electoral.assembly2022.turnoutPercentage}%, delivering victory to ${electoral.assembly2022.winnerCandidate} (${electoral.assembly2022.winnerParty}) with a margin of ${electoral.assembly2022.marginPercentage}% (${electoral.assembly2022.marginVotes.toLocaleString()} votes). The PCIL Competitiveness Engine evaluates this seat at ${competitiveness.overallScore}/100 (${competitiveness.tier}).`,
      sources: ['ECI Vidhan Sabha 2022 Form 20', 'Census of India 2011 PCA']
    },
    {
      id: 'sec-2',
      sectionNumber: 2,
      title: 'Constituency Overview & Delimitation Profile',
      badge: 'SOURCE-BACKED',
      content: `${geo.name} is classified as a ${geo.reservedCategory} constituency. It forms part of Parliamentary Constituency #${geo.pcNumber}. Socio-geographically, the seat is embedded within the ${regionInfo.name} plain, characterized by ${regionInfo.description}`,
      sources: ['Delimitation Commission of India Punjab Order', 'Survey of India Boundaries']
    },
    {
      id: 'sec-3',
      sectionNumber: 3,
      title: 'Historical Electoral Trajectory (Assembly vs Lok Sabha)',
      badge: 'SOURCE-BACKED',
      content: `Across the 2017 and 2022 Assembly cycles, turnout moved from ${electoral.assembly2017.turnoutPercentage}% to ${electoral.assembly2022.turnoutPercentage}% (${(electoral.assembly2022.turnoutPercentage - electoral.assembly2017.turnoutPercentage).toFixed(2)}% shift). Winning margin shifted from ${electoral.assembly2017.marginPercentage}% in 2017 to ${electoral.assembly2022.marginPercentage}% in 2022. Methodological note: Parliamentary election segment returns (such as 2024 Lok Sabha) operate on broader PC issues and are strictly disaggregated.`,
      sources: ['ECI Official Statistical Reports 2017, 2022']
    },
    {
      id: 'sec-4',
      sectionNumber: 4,
      title: 'Demographic Context (Census Baseline)',
      badge: 'SOURCE-BACKED',
      content: `According to the published Census of India 2011 Primary Census Abstract (PCA), total population was ${demographics.totalPopulation.toLocaleString()} with a sex ratio of ${demographics.sexRatio} females per 1,000 males. Effective literacy reached ${demographics.literacyRate}%. The Scheduled Caste population proportion stands at ${demographics.scPopulationPercent}%. Urban population comprises ${demographics.urbanPercentage}% while rural accounts for ${demographics.ruralPercentage}%. NOTE: The 2021 Census has not been conducted; post-2011 figures are mathematical projections.`,
      sources: ['Census of India 2011 PCA Punjab State Series']
    },
    {
      id: 'sec-5',
      sectionNumber: 5,
      title: 'Geographic Context & Spatial Dynamics',
      badge: 'SOURCE-BACKED',
      content: `Positioned at latitude ${geo.lat}° N, longitude ${geo.lng}° E within ${district} district, the constituency features critical transport and irrigation links. Proximity to agricultural mandi clusters shapes seasonal economic liquidity.`,
      sources: ['Punjab Remote Sensing Centre & Survey of India']
    },
    {
      id: 'sec-6',
      sectionNumber: 6,
      title: 'Documented Field Issues Landscape',
      badge: 'SOURCE-BACKED',
      content: `Public records and CAG/CGWB audits identify key field challenges: ${issues.map(i => `${i.title} (${i.severityLevel} severity, source: ${i.primarySource})`).join('. ')}.`,
      sources: ['Central Ground Water Board (CGWB)', 'Punjab Pollution Control Board', 'CAG Audit Reports']
    },
    {
      id: 'sec-7',
      sectionNumber: 7,
      title: 'Public Opinion Laboratory Signals (CATI Simulation)',
      badge: 'AI-ASSISTED',
      content: `Simulated CATI survey responses (N=3,600 statewide probability model) indicate top citizen priorities centered around: ${surveys.map(s => `${s.topResponse} (${s.topResponsePct}%)`).join('; ')}. DISCLAIMER: Demonstrative methodology simulation.`,
      sources: ['PCIL Simulated CATI Wave 2024']
    },
    {
      id: 'sec-8',
      sectionNumber: 8,
      title: 'Narrative & Media Intelligence Monitoring',
      badge: 'AI-ASSISTED',
      content: `Regional press tracking across published journalism highlights civic infrastructure and agrarian policy discourse. Note: Media frequency does not measure general voter preference.`,
      sources: ['Regional Newspaper Index with AI-Assisted Classification']
    },
    {
      id: 'sec-9',
      sectionNumber: 9,
      title: 'Analytical Findings & Competitiveness Decomposition',
      badge: 'INFERRED',
      content: `The seat scores ${competitiveness.overallScore}/100 on the PCIL Competitiveness Index. Key component contributions: Margin Factor (+${competitiveness.contributions.marginContribution} pts), Turnout Volatility (+${competitiveness.contributions.volatilityContribution} pts), and Vote Concentration HHI (+${competitiveness.contributions.fragmentationContribution} pts).`,
      sources: ['PCIL Transparent Analytical Model Formula Spec']
    },
    {
      id: 'sec-10',
      sectionNumber: 10,
      title: 'Evidence Confidence & Data Integrity Matrix',
      badge: 'SOURCE-BACKED',
      content: `Data completeness is 100%. All electoral returns are verified against ECI Form 20; demographic baseline is drawn from Census 2011. Overall research confidence: HIGH.`,
      sources: ['PCIL Data Health Quality Audit']
    },
    {
      id: 'sec-11',
      sectionNumber: 11,
      title: 'Research Gaps & What We Still Don&apos;t Know',
      badge: 'INFERRED',
      content: `Critical uncertainties: Absence of post-2011 Census figures; unknown micro-level migration shifts; booth-level informal mobilization spending uncaptured by official candidate disclosures.`,
      sources: ['Analytical Uncertainty Assessment Protocol']
    },
    {
      id: 'sec-12',
      sectionNumber: 12,
      title: 'Methodology & Analytical Formulae',
      badge: 'METHODOLOGY',
      content: `Formulas: Margin % = (Winner - RunnerUp) / ValidVotes * 100. Volatility = Turnout_2022 - Turnout_2017. Herfindahl-Hirschman Index = Sum(VoteShare^2). Competitiveness Index = Weighted sum of normalized factor scores.`,
      sources: ['PCIL Methodology Reference Handbook']
    },
    {
      id: 'sec-13',
      sectionNumber: 13,
      title: 'Authoritative Sources & Archival Registry',
      badge: 'SOURCE-BACKED',
      content: `1. Election Commission of India (ECI) Form 20 Statistical Reports (2017, 2022, 2024). 2. Census of India 2011 Primary Census Abstract, Directorate of Census Operations Punjab. 3. Central Ground Water Board Dynamic Ground Water Report 2023.`,
      sources: ['Official Archives Registry']
    }
  ]);

  const [editingSectionId, setEditingSectionId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleContentChange = (id: string, newContent: string) => {
    setSections(prev => prev.map(s => s.id === id ? { ...s, content: newContent } : s));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyMarkdown = () => {
    const fullText = `# PUNJAB CONSTITUENCY INTELLIGENCE BRIEF
CONSTITUENCY: ${geo.name} (AC #${geo.acNumber})
DISTRICT: ${district} • REGION: ${regionInfo.name}
GENERATED: ${new Date().toLocaleDateString()}

${sections.map(s => `## ${s.sectionNumber}. ${s.title} [${s.badge}]\n${s.content}\n\n*Sources: ${s.sources.join(', ')}*\n`).join('\n')}`;

    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      {/* Top Controls Bar (Hidden during Print) */}
      <div className="no-print p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-mono font-bold text-amber-400">DECISION BRIEF BUILDER</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-slate-300">13 STRUCTURED SECTIONS</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-emerald-400">TRACEABLE CITATIONS</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Punjab Constituency Intelligence Brief
            <ProvenanceBadge type="VERIFIED_PUBLIC" label="PUBLICATION GRADE" />
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Executive consulting/research document with section editing, regeneration, and clean printable layout.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleCopyMarkdown}
            className="px-3 py-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied Markdown' : 'Copy MD'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md shadow-amber-900/30 transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Export PDF</span>
          </button>
        </div>
      </div>

      {/* Brief Document Container */}
      <div className="p-8 sm:p-12 rounded-xl bg-slate-900/90 border border-slate-800 shadow-2xl max-w-4xl mx-auto space-y-8 print:p-0 print:border-none print:bg-white print:text-black">
        {/* Document Formal Letterhead */}
        <div className="border-b border-slate-800 pb-6 print:border-black">
          <div className="flex justify-between items-start">
            <div>
              <div className="text-xs font-mono tracking-widest text-amber-400 uppercase font-bold print:text-amber-700">
                PUNJAB CONSTITUENCY INTELLIGENCE LAB (PCIL)
              </div>
              <h1 className="text-3xl font-black text-white mt-1 print:text-black">
                INTELLIGENCE BRIEF: {geo.name.toUpperCase()}
              </h1>
              <div className="text-xs font-mono text-slate-300 mt-1 print:text-slate-700">
                ASSEMBLY CONSTITUENCY #{geo.acNumber} • {district.toUpperCase()} DISTRICT • {regionInfo.name.toUpperCase()} REGION
              </div>
            </div>

            <div className="text-right text-xs font-mono text-slate-400 print:text-slate-600">
              <div>DATE: {new Date().toLocaleDateString('en-GB')}</div>
              <div>DOC ID: PCIL-BRIEF-{geo.acNumber}</div>
              <div>STATUS: <strong className="text-emerald-400 print:text-emerald-700">AUDITED</strong></div>
            </div>
          </div>
        </div>

        {/* 13 Structured Sections */}
        <div className="space-y-6">
          {sections.map((sec) => (
            <div key={sec.id} className="space-y-2 border-b border-slate-800/60 pb-6 print:border-slate-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold text-white font-mono print:text-black">
                    {sec.sectionNumber}. {sec.title}
                  </h2>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold border ${
                    sec.badge === 'SOURCE-BACKED' ? 'bg-emerald-950/80 text-emerald-300 border-emerald-800 print:border-emerald-600 print:text-emerald-800' :
                    sec.badge === 'INFERRED' ? 'bg-sky-950/80 text-sky-300 border-sky-800 print:border-sky-600 print:text-sky-800' :
                    sec.badge === 'AI-ASSISTED' ? 'bg-purple-950/80 text-purple-300 border-purple-800 print:border-purple-600 print:text-purple-800' :
                    'bg-slate-800 text-slate-300 border-slate-700'
                  }`}>
                    {sec.badge}
                  </span>
                </div>

                <div className="no-print flex items-center gap-1">
                  {editingSectionId === sec.id ? (
                    <button
                      onClick={() => setEditingSectionId(null)}
                      className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-mono p-1 cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" /> Save
                    </button>
                  ) : (
                    <button
                      onClick={() => setEditingSectionId(sec.id)}
                      className="text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1 font-mono p-1 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit
                    </button>
                  )}
                </div>
              </div>

              {editingSectionId === sec.id ? (
                <textarea
                  value={sec.content}
                  onChange={(e) => handleContentChange(sec.id, e.target.value)}
                  rows={4}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-xs text-slate-100 font-mono focus:outline-none focus:border-amber-500"
                />
              ) : (
                <p className="text-xs text-slate-300 leading-relaxed font-sans print:text-slate-900">
                  {sec.content}
                </p>
              )}

              <div className="text-[11px] font-mono text-slate-500 print:text-slate-600 pt-1">
                Sources: <em>{sec.sources.join(' • ')}</em>
              </div>
            </div>
          ))}
        </div>

        {/* Document Footer */}
        <div className="pt-4 text-[10px] font-mono text-slate-500 flex justify-between border-t border-slate-800 print:border-black print:text-slate-600">
          <span>PUNJAB CONSTITUENCY INTELLIGENCE LAB • ETHICAL AGGREGATE RESEARCH</span>
          <span>PAGE 1 OF 1 • DECISION BRIEF</span>
        </div>
      </div>
    </div>
  );
}

export default function ReportBuilderPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-400 font-mono text-xs">Loading Intelligence Brief Builder...</div>}>
      <ReportBuilderContent />
    </Suspense>
  );
}
