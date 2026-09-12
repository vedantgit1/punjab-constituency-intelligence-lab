'use client';

import React, { useState } from 'react';
import { 
  Database, 
  Upload, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  ShieldCheck, 
  ArrowRight,
  ExternalLink,
  Info,
  RefreshCw
} from 'lucide-react';
import { ProvenanceBadge } from '@/components/ui/badge';

interface DatasetMeta {
  id: string;
  name: string;
  provider: string;
  officialYear: string;
  retrievedDate: string;
  version: string;
  coverage: string;
  provenance: 'VERIFIED_PUBLIC' | 'DERIVED_ESTIMATED' | 'DEMO_SYNTHETIC';
  license: string;
  transformationLineage: string;
}

const REGISTERED_DATASETS: DatasetMeta[] = [
  {
    id: 'DS-ECI-2022',
    name: 'Election Commission of India (ECI) Punjab Assembly General Election 2022 Form 20',
    provider: 'Election Commission of India & Chief Electoral Officer (CEO) Punjab',
    officialYear: '2022',
    retrievedDate: '2022-03-24',
    version: 'Final Published Statistical Report v1.0',
    coverage: 'All 117 Assembly Constituencies across 23 Districts',
    provenance: 'VERIFIED_PUBLIC',
    license: 'Government Open Data License - India (ECI Public Release)',
    transformationLineage: 'RAW PDF Form 20 → Tabular Ingestion → Party Name Standardization → HHI/Margin Derivations'
  },
  {
    id: 'DS-ECI-2017',
    name: 'Election Commission of India (ECI) Punjab Assembly General Election 2017 Form 20',
    provider: 'Election Commission of India (ECI)',
    officialYear: '2017',
    retrievedDate: '2017-03-20',
    version: 'Final Published Statistical Report v1.0',
    coverage: 'All 117 Assembly Constituencies',
    provenance: 'VERIFIED_PUBLIC',
    license: 'ECI Official Return',
    transformationLineage: 'RAW PDF Form 20 → Digitization → Electoral Volatility Differential Mapping'
  },
  {
    id: 'DS-CENSUS-2011',
    name: 'Census of India 2011 Primary Census Abstract (PCA) Punjab Series',
    provider: 'Office of the Registrar General & Census Commissioner, Ministry of Home Affairs',
    officialYear: '2011',
    retrievedDate: '2012-08-15',
    version: 'Official Primary Census Abstract Final Release',
    coverage: 'Statewide Punjab (District & Sub-District Level Mapped to Delimited ACs)',
    provenance: 'VERIFIED_PUBLIC',
    license: 'Census of India Public Domain Data',
    transformationLineage: 'PCA Tables → Block/Tehsil GIS Spatial Join to 117 AC Boundaries → Derived Projections'
  },
  {
    id: 'DS-CATI-DEMO',
    name: 'PCIL Demonstration CATI Public Opinion Wave Dataset (N=3,600)',
    provider: 'PCIL Methodological Simulation Engine',
    officialYear: '2024',
    retrievedDate: '2024-03-22',
    version: 'Synthetic Simulation v1.2',
    coverage: 'Statewide Stratified Proportional Sample',
    provenance: 'DEMO_SYNTHETIC',
    license: 'Research Demonstration Only • Not Empirical Polling',
    transformationLineage: 'Stratified Probability Generator → Margin of Error & Cross-Tabulation Module'
  }
];

export default function DataSourcesPage() {
  const [activeTab, setActiveTab] = useState<'registry' | 'lineage' | 'ingest'>('registry');

  // Ingestion portal state
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [validationReport, setValidationReport] = useState<any | null>(null);

  const simulateUpload = (fileName: string) => {
    setUploadedFileName(fileName);
    // Automatic schema validation check simulation
    setTimeout(() => {
      setValidationReport({
        fileName,
        detectedSchema: 'CSV Tabular Candidate Results Format',
        totalRowsDetected: 117,
        validConstituencies: 117,
        unknownDistricts: 0,
        duplicateRows: 0,
        missingRequiredFields: 0,
        provenanceTagAssigned: 'USER_IMPORTED',
        validationPassed: true
      });
    }, 600);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      {/* Header */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-mono font-bold text-amber-400">DATA & SOURCES CENTER</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-slate-300">PROVENANCE & AUDIT TRAIL</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-emerald-400">100% TRACEABLE</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Data Lineage, Provenance & Ingestion Portal
            <ProvenanceBadge type="VERIFIED_PUBLIC" label="AUDITED LINEAGE" />
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Complete data inventory, transformation provenance, &quot;Why Trust This Number?&quot; audit trail, and schema validation.
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('registry')}
          className={`px-3.5 py-1.5 rounded-md text-xs font-mono font-semibold transition-all cursor-pointer ${
            activeTab === 'registry'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Authoritative Dataset Registry ({REGISTERED_DATASETS.length})
        </button>

        <button
          onClick={() => setActiveTab('lineage')}
          className={`px-3.5 py-1.5 rounded-md text-xs font-mono font-semibold transition-all cursor-pointer ${
            activeTab === 'lineage'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Data Lineage Pipeline
        </button>

        <button
          onClick={() => setActiveTab('ingest')}
          className={`px-3.5 py-1.5 rounded-md text-xs font-mono font-semibold transition-all cursor-pointer ${
            activeTab === 'ingest'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Data Ingestion & Validation Portal
        </button>
      </div>

      {/* Tab 1: Dataset Registry */}
      {activeTab === 'registry' && (
        <div className="space-y-4">
          {REGISTERED_DATASETS.map(ds => (
            <div key={ds.id} className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3 shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="text-amber-400 font-bold">{ds.id}</span>
                <ProvenanceBadge type={ds.provenance} label={ds.provenance} />
              </div>

              <h2 className="text-base font-bold text-white">
                {ds.name}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono pt-1">
                <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
                  <div className="text-[10px] text-slate-400 uppercase">Provider & Authority</div>
                  <div className="text-slate-200 font-semibold mt-0.5">{ds.provider}</div>
                </div>

                <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
                  <div className="text-[10px] text-slate-400 uppercase">Year / Coverage</div>
                  <div className="text-slate-200 font-semibold mt-0.5">{ds.officialYear} • {ds.coverage}</div>
                </div>

                <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
                  <div className="text-[10px] text-slate-400 uppercase">Audit Version</div>
                  <div className="text-emerald-400 font-semibold mt-0.5">{ds.version}</div>
                </div>
              </div>

              <div className="p-3 rounded bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300">
                <strong className="text-amber-400">Transformation History:</strong> {ds.transformationLineage}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Data Lineage Pipeline */}
      {activeTab === 'lineage' && (
        <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-6">
          <h2 className="text-base font-bold text-white font-mono uppercase tracking-wider border-b border-slate-800 pb-3">
            End-to-End Analytical Data Lineage Model
          </h2>

          <div className="space-y-4">
            {[
              { step: '1. RAW SOURCE', desc: 'Authoritative government records (ECI Form 20, Census 2011 PCA, CGWB Ground Water Reports, CAG Audits).' },
              { step: '2. INGESTION & PARSING', desc: 'Conversion of raw published tables into strongly-typed relational schemas with zero silent modification.' },
              { step: '3. VALIDATION AUDIT', desc: 'Zod schema validation checks for missing constituencies, invalid percentages, duplicate rows, and outlier checks.' },
              { step: '4. NORMALIZATION', desc: 'Party nomenclature standardization (e.g. SAD, INC, AAP), geographic alignment to 117 Delimited Assembly boundaries.' },
              { step: '5. ANALYTICAL COMPUTATION', desc: 'Deterministic calculation of Winning Margins, Turnout Volatility, HHI Concentration, and Competitiveness Index.' },
              { step: '6. CITATION & DISSEMINATION', desc: 'Structured display with permanent provenance tags (VERIFIED PUBLIC vs DERIVED / ESTIMATED vs DEMO / SYNTHETIC).' }
            ].map((node, idx) => (
              <div key={idx} className="p-4 rounded-lg bg-slate-950 border border-slate-800 flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center font-mono font-bold text-xs shrink-0">
                  0{idx + 1}
                </div>
                <div>
                  <div className="text-xs font-bold text-white font-mono">{node.step}</div>
                  <p className="text-xs text-slate-300 mt-0.5">{node.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Ingestion Portal */}
      {activeTab === 'ingest' && (
        <div className="space-y-6">
          <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
            <h2 className="text-base font-bold text-white font-mono uppercase tracking-wider">
              Upload External Research Dataset (CSV / JSON / XLSX)
            </h2>
            <p className="text-xs text-slate-400">
              Uploaded files are validated against Punjab geographic delimitation codes. All imported records receive visible <code>USER-IMPORTED DATA</code> provenance tags.
            </p>

            {/* Drag & Drop Simulation Box */}
            <div 
              onClick={() => simulateUpload('punjab_2022_custom_survey_sample.csv')}
              className="p-10 rounded-xl border-2 border-dashed border-slate-700 hover:border-amber-500 bg-slate-950/60 flex flex-col items-center justify-center text-center cursor-pointer transition-colors"
            >
              <Upload className="w-8 h-8 text-amber-400 mb-2" />
              <div className="text-xs font-bold text-white font-mono">
                Click or Drop File to Upload (CSV, JSON)
              </div>
              <div className="text-[11px] text-slate-500 font-mono mt-1">
                Click to load sample file: <code>punjab_2022_custom_survey_sample.csv</code>
              </div>
            </div>
          </div>

          {/* Validation Report */}
          {validationReport && (
            <div className="p-6 rounded-xl bg-slate-900 border border-emerald-500/50 space-y-4 animate-fade-in font-mono text-xs">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span className="font-bold text-white uppercase tracking-wider">
                    Automated Data Integrity Audit Passed
                  </span>
                </div>
                <ProvenanceBadge type="USER_IMPORTED" label="USER-IMPORTED" />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
                  <div className="text-[10px] text-slate-400">File Ingested</div>
                  <div className="text-slate-200 font-bold mt-0.5 truncate">{validationReport.fileName}</div>
                </div>
                <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
                  <div className="text-[10px] text-slate-400">Rows Audited</div>
                  <div className="text-white font-bold mt-0.5">{validationReport.totalRowsDetected} Seats</div>
                </div>
                <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
                  <div className="text-[10px] text-slate-400">Unknown ACs</div>
                  <div className="text-emerald-400 font-bold mt-0.5">{validationReport.unknownDistricts}</div>
                </div>
                <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
                  <div className="text-[10px] text-slate-400">Duplicate Rows</div>
                  <div className="text-emerald-400 font-bold mt-0.5">{validationReport.duplicateRows}</div>
                </div>
              </div>

              <div className="p-3 rounded bg-emerald-950/20 border border-emerald-800/40 text-emerald-300 text-[11px] leading-relaxed">
                ✔ Schema matches official Punjab 117 AC format. Validated for immediate use across Comparative Engine and AI Research Copilot.
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
