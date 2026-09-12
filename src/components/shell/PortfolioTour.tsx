'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  X, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  Compass,
  FileText
} from 'lucide-react';

interface PortfolioTourProps {
  isOpen: boolean;
  onClose: () => void;
}

interface TourStep {
  stepNumber: number;
  title: string;
  badge: string;
  headline: string;
  description: string;
  actionText: string;
  actionUrl: string;
  tryThisHighlight: string;
}

const TOUR_STEPS: TourStep[] = [
  {
    stepNumber: 1,
    title: 'OVERVIEW & MACRO HEALTH',
    badge: 'Step 1 of 6',
    headline: 'Macro State Landscape & Data Health',
    description: 'Start at the high-level dashboard to understand Punjab macro indicators: 117 ACs, historical turnout distributions across Majha, Doaba, and Malwa, and live data provenance integrity.',
    actionText: 'Inspect Overview',
    actionUrl: '/dashboard',
    tryThisHighlight: 'Check the "Provenance Audit" card showing verified ECI and Census baseline separation.'
  },
  {
    stepNumber: 2,
    title: 'CONSTITUENCY DOSSIER',
    badge: 'Step 2 of 6',
    headline: 'Deep Dossier Architecture',
    description: 'Every constituency operates as an evidence-rich dossier. Examine multi-cycle electoral trajectories (2017 vs 2022 Assembly) strictly separated from 2024 Lok Sabha segments.',
    actionText: 'Open Amritsar East Dossier',
    actionUrl: '/dashboard/constituency?ac=18',
    tryThisHighlight: 'Click "Formula & Limitations" on the Winning Margin % card to see mathematical rigor.'
  },
  {
    stepNumber: 3,
    title: 'COMPETITIVENESS ENGINE',
    badge: 'Step 3 of 6',
    headline: 'Live Dynamic Factor Decomposition',
    description: 'No unexplained black-box scores. Adjust weights live for Margin, Turnout Volatility, and Concentration (HHI) to watch the Competitiveness Index recalculate live with non-predictive warnings.',
    actionText: 'Adjust Live Weights',
    actionUrl: '/dashboard/competitiveness?ac=18',
    tryThisHighlight: 'Move the Volatility Slider to observe real-time factor contribution shifts.'
  },
  {
    stepNumber: 4,
    title: 'GEOSPATIAL CARTOGRAPHY',
    badge: 'Step 4 of 6',
    headline: 'Interactive 117 AC Vector Layers',
    description: 'Explore the Punjab map with choropleth filters by Turnout %, Competitiveness, and Margin %. Click any constituency node to immediately jump into its dossier.',
    actionText: 'Explore GIS Map',
    actionUrl: '/dashboard/geospatial',
    tryThisHighlight: 'Toggle between Majha, Doaba, and Malwa regional filters.'
  },
  {
    stepNumber: 5,
    title: 'AI RESEARCH COPILOT',
    badge: 'Step 5 of 6',
    headline: 'Strictly Grounded, Non-Hallucinatory Workstation',
    description: 'Interact with the AI Copilot. The AI never answers from raw ungrounded memory—it executes 14 repository tools first and cites exact ECI returns and Census data.',
    actionText: 'Ask Copilot a Question',
    actionUrl: '/dashboard/copilot',
    tryThisHighlight: 'Ask: "What don\'t we know about this constituency?" to inspect the uncertainty gap analysis.'
  },
  {
    stepNumber: 6,
    title: 'DECISION BRIEF GENERATOR',
    badge: 'Step 6 of 6',
    headline: '13-Section Professional Intelligence Brief',
    description: 'Produce an executive research brief with section regenerations, citation tags (SOURCE-BACKED, INFERRED, AI-ASSISTED), and print-ready stylesheet layout.',
    actionText: 'Generate Intelligence Brief',
    actionUrl: '/dashboard/report-builder?ac=18',
    tryThisHighlight: 'Click "Print / Export Brief" to see the publication-grade clean typography layout.'
  }
];

export const PortfolioTour: React.FC<PortfolioTourProps> = ({ isOpen, onClose }) => {
  const router = useRouter();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  if (!isOpen) return null;

  const currentStep = TOUR_STEPS[currentStepIndex];

  const handleNext = () => {
    if (currentStepIndex < TOUR_STEPS.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const handleExecuteAction = () => {
    router.push(currentStep.actionUrl);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-xl bg-[#0F172A] border border-amber-500/40 rounded-xl shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider">
              RECRUITER WALKTHROUGH • {currentStep.badge}
            </span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-200 p-1 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-4">
          <div>
            <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wide">
              {currentStep.title}
            </div>
            <h3 className="text-xl font-bold text-white mt-1">
              {currentStep.headline}
            </h3>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            {currentStep.description}
          </p>

          <div className="p-3 rounded-lg bg-amber-950/30 border border-amber-500/30">
            <div className="text-[10px] font-mono uppercase text-amber-400 font-semibold flex items-center gap-1.5 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> TRY THIS WORKFLOW:
            </div>
            <div className="text-xs text-amber-200/90 font-medium">
              {currentStep.tryThisHighlight}
            </div>
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex items-center justify-between">
          <button
            onClick={handlePrev}
            disabled={currentStepIndex === 0}
            className={`px-3 py-1.5 rounded text-xs font-mono flex items-center gap-1.5 ${
              currentStepIndex === 0
                ? 'text-slate-600 cursor-not-allowed'
                : 'text-slate-300 hover:text-white cursor-pointer'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExecuteAction}
              className="px-4 py-2 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md shadow-amber-900/30 cursor-pointer"
            >
              <span>{currentStep.actionText}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {currentStepIndex < TOUR_STEPS.length - 1 && (
              <button
                onClick={handleNext}
                className="px-3 py-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium cursor-pointer"
              >
                Next Step
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
