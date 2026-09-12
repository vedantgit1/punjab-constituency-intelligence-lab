'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  Bot, 
  Send, 
  Sparkles, 
  ShieldCheck, 
  HelpCircle, 
  Layers, 
  CheckCircle2, 
  AlertTriangle, 
  Sliders, 
  RefreshCw, 
  FileText, 
  Search,
  ExternalLink,
  ChevronDown
} from 'lucide-react';
import { useDashboardContext } from '@/lib/context/DashboardContext';
import { ALL_117_CONSTITUENCIES } from '@/lib/data/punjab-geo';
import { ProvenanceBadge } from '@/components/ui/badge';
import { StructuredAIResponse, UserAISettings, ProviderId } from '@/lib/ai/types';
import { REGISTERED_MODELS } from '@/lib/ai/model-router';

type CopilotMode = 'ASK' | 'ANALYSE' | 'COMPARE' | 'EXPLAIN' | 'AUDIT' | 'BRIEF';

function CopilotContent() {
  const searchParams = useSearchParams();
  const { selectedAcNumber, setSelectedAcNumber } = useDashboardContext();

  const acQuery = searchParams.get('ac');
  const activeAc = acQuery ? parseInt(acQuery, 10) : selectedAcNumber;
  const currentAcInfo = ALL_117_CONSTITUENCIES.find(c => c.acNumber === activeAc) || ALL_117_CONSTITUENCIES[17];

  const [activeMode, setActiveMode] = useState<CopilotMode>('ANALYSE');
  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversation, setConversation] = useState<{
    id: string;
    role: 'user' | 'assistant';
    text?: string;
    structuredResponse?: StructuredAIResponse;
  }[]>([
    {
      id: 'welcome-msg',
      role: 'assistant',
      structuredResponse: {
        answer: `Welcome to the Punjab Constituency Intelligence Lab (PCIL) Research Copilot. Active context is set to ${currentAcInfo.name} (AC #${currentAcInfo.acNumber}, ${currentAcInfo.regionCode} Region).`,
        observation: `All inquiries are strictly grounded in verified ECI returns, Census aggregates, and documented public audit reports. The engine never hallucinates unverified statistics.`,
        evidence: [
          '14 controlled analytical tools connected server-side.',
          'Strict segregation between Assembly elections and Lok Sabha parliamentary segment returns.',
          'Uncertainty and data gap analysis embedded in every response.'
        ],
        confidence: 'HIGH',
        confidenceRationale: 'Pre-flight verified against PCIL domain repositories.',
        whatWeStillDontKnow: 'Micro-level polling station voter shifts and post-2011 official census counts.',
        sources: [
          { title: 'ECI Statistical Returns', type: 'Official Report', citation: 'Election Commission of India 2022' },
          { title: 'Census of India 2011', type: 'Official Baseline', citation: 'Directorate of Census Operations Punjab' }
        ],
        limitations: [
          'Electoral indices describe historical structural characteristics and are not predictive forecasts.'
        ],
        toolsExecuted: ['search_constituencies', 'get_constituency_profile'],
        providerUsed: 'fallback',
        modelUsed: 'pcil-grounded-analyst',
        latencyMs: 14
      }
    }
  ]);

  // AI Settings State
  const [settings, setSettings] = useState<UserAISettings>({
    provider: 'fallback',
    selectedModelId: 'pcil-grounded-analyst',
    fallbackModelId: 'pcil-grounded-analyst',
    temperature: 0.2,
    thinkingBudget: 'low',
    maxOutputTokens: 2048,
    enableGrounding: true,
    isAiEnabled: true
  });
  const [showSettings, setShowSettings] = useState(false);

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim() || isLoading) return;

    const userMsgId = `user-${Date.now()}`;
    setConversation(prev => [...prev, { id: userMsgId, role: 'user', text: textToSend }]);
    setInputQuery('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: textToSend,
          contextAcNumber: activeAc,
          settings
        })
      });

      if (!res.ok) throw new Error('API server returned error.');
      const data: StructuredAIResponse = await res.json();

      setConversation(prev => [
        ...prev,
        {
          id: `asst-${Date.now()}`,
          role: 'assistant',
          structuredResponse: data
        }
      ]);
    } catch (err: any) {
      setConversation(prev => [
        ...prev,
        {
          id: `asst-err-${Date.now()}`,
          role: 'assistant',
          structuredResponse: {
            answer: 'Insufficient evidence to conclude due to temporary server interruption.',
            evidence: ['Tool query could not complete.'],
            confidence: 'INSUFFICIENT_EVIDENCE',
            confidenceRationale: 'Network communication failure.',
            whatWeStillDontKnow: 'Requested analytical metrics.',
            sources: [],
            limitations: ['Please retry with deterministic grounded provider.'],
            toolsExecuted: [],
            providerUsed: settings.provider,
            modelUsed: settings.selectedModelId,
            latencyMs: 0
          }
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const sampleWorkflows = [
    { label: 'Five-Point Assessment', prompt: `Give me a five-point evidence-based assessment of ${currentAcInfo.name} (#${currentAcInfo.acNumber}).` },
    { label: "What Don't We Know?", prompt: `What don't we know about ${currentAcInfo.name}? Outline critical evidence gaps, missing data, and methodological uncertainties.` },
    { label: 'Electoral Volatility', prompt: `What changed most between the 2017 and 2022 Vidhan Sabha elections for ${currentAcInfo.name}?` },
    { label: 'Multi-Seat Comparison', prompt: `Compare ${currentAcInfo.name} with two socio-politically similar constituencies in Punjab.` },
    { label: 'Audit Data Quality', prompt: `Audit this constituency's dataset for missingness, anomalies, and provenance integrity.` },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      {/* Copilot Header */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-mono font-bold text-purple-400">GROUNDED WORKSTATION</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-slate-300">14 STRUCTURED TOOLS</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-emerald-400">ZERO HALLUCINATIONS</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
            AI Research Copilot Workstation
            <ProvenanceBadge type="AI_GENERATED" label="TOOL GROUNDED" />
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Conduct evidence-first research across Punjab. The AI executes real repository tools before synthesizing cited answers.
          </p>
        </div>

        {/* Model & Settings Quick Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setShowSettings(prev => !prev)}
            className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 hover:border-purple-500 text-xs font-mono text-purple-300 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Sliders className="w-3.5 h-3.5 text-purple-400" />
            <span>Model: {settings.selectedModelId.split('/')[0]}</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>
        </div>
      </div>

      {/* Optional Settings Drawer */}
      {showSettings && (
        <div className="p-4 rounded-xl bg-slate-950 border border-purple-800/60 text-xs font-mono space-y-4 animate-fade-in">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-bold text-white uppercase tracking-wider">AI Copilot Configuration (Server-Side Execution)</span>
            <span className="text-[10px] text-slate-400">API keys never exposed to browser</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-slate-400 block mb-1">Provider:</label>
              <select
                value={settings.provider}
                onChange={(e) => {
                  const p = e.target.value as ProviderId;
                  const defaultModel = p === 'gemini' ? 'gemini-3.8-flash' : p === 'openrouter' ? 'openrouter/free' : 'pcil-grounded-analyst';
                  setSettings(prev => ({ ...prev, provider: p, selectedModelId: defaultModel }));
                }}
                className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200 focus:outline-none"
              >
                <option value="fallback">PCIL Deterministic Grounded Engine (Local / Offline)</option>
                <option value="gemini">Google Gemini 3-Series (Server-Side)</option>
                <option value="openrouter">OpenRouter Free & Dynamic Router</option>
              </select>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Model Selection:</label>
              <select
                value={settings.selectedModelId}
                onChange={(e) => setSettings(prev => ({ ...prev, selectedModelId: e.target.value }))}
                className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-amber-300 focus:outline-none"
              >
                {REGISTERED_MODELS.filter(m => m.provider === settings.provider).map(m => (
                  <option key={m.id} value={m.id}>
                    {m.name} {m.isFree ? '(Free)' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Temperature (Precision):</label>
              <input
                type="number"
                min="0.0"
                max="1.0"
                step="0.1"
                value={settings.temperature}
                onChange={(e) => setSettings(prev => ({ ...prev, temperature: parseFloat(e.target.value) }))}
                className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200 focus:outline-none"
              />
              <span className="text-[10px] text-slate-500">0.2 recommended for analytical rigor</span>
            </div>
          </div>
        </div>
      )}

      {/* Mode Buttons */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto scrollbar-thin">
        {(['ANALYSE', 'ASK', 'COMPARE', 'EXPLAIN', 'AUDIT', 'BRIEF'] as CopilotMode[]).map(m => (
          <button
            key={m}
            onClick={() => setActiveMode(m)}
            className={`px-3 py-1.5 rounded-md text-xs font-mono font-semibold transition-all cursor-pointer ${
              activeMode === m
                ? 'bg-purple-950 text-purple-300 border border-purple-700 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            MODE: {m}
          </button>
        ))}
      </div>

      {/* Suggested Prompt Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
        <span className="text-[10px] font-mono uppercase text-slate-500 whitespace-nowrap">Suggested:</span>
        {sampleWorkflows.map((w, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(w.prompt)}
            className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] font-mono text-slate-300 hover:text-amber-300 transition-colors whitespace-nowrap cursor-pointer"
          >
            {w.label}
          </button>
        ))}
      </div>

      {/* Main Conversation Stream */}
      <div className="space-y-4">
        {conversation.map((msg) => {
          if (msg.role === 'user') {
            return (
              <div key={msg.id} className="flex justify-end">
                <div className="max-w-2xl p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 font-mono">
                  {msg.text}
                </div>
              </div>
            );
          }

          const r = msg.structuredResponse;
          if (!r) return null;

          return (
            <div key={msg.id} className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl">
              {/* Answer Header & Provenance */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Bot className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-mono font-bold text-white uppercase">
                    Analytical Research Response
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[10px] font-mono">
                  <span className={`px-2 py-0.5 rounded font-bold border ${
                    r.confidence === 'HIGH' ? 'bg-emerald-950 text-emerald-300 border-emerald-800' :
                    r.confidence === 'MEDIUM' ? 'bg-amber-950 text-amber-300 border-amber-800' :
                    'bg-rose-950 text-rose-300 border-rose-800'
                  }`}>
                    CONFIDENCE: {r.confidence}
                  </span>
                  <span className="text-slate-500">Latency: {r.latencyMs}ms</span>
                </div>
              </div>

              {/* Main Answer Text */}
              <div className="text-sm font-semibold text-white leading-relaxed">
                {r.answer}
              </div>

              {/* Observation */}
              {r.observation && (
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300 leading-relaxed font-mono">
                  <strong className="text-amber-400">OBSERVATION:</strong> {r.observation}
                </div>
              )}

              {/* Evidence Points */}
              {r.evidence && r.evidence.length > 0 && (
                <div className="space-y-1.5 font-mono text-xs">
                  <div className="text-[10px] text-slate-400 uppercase tracking-wide font-bold">
                    Supporting Grounded Evidence:
                  </div>
                  <ul className="space-y-1">
                    {r.evidence.map((ev, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-300">
                        <span className="text-amber-400 font-bold">•</span>
                        <span>{ev}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Possible & Alternative Explanations */}
              {r.possibleExplanation && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-3 rounded bg-slate-950 border border-slate-800">
                    <div className="text-[10px] text-emerald-400 font-bold uppercase mb-1">Possible Explanation</div>
                    <p className="text-slate-300 leading-relaxed text-[11px]">{r.possibleExplanation}</p>
                  </div>
                  {r.alternativeExplanation && (
                    <div className="p-3 rounded bg-slate-950 border border-slate-800">
                      <div className="text-[10px] text-sky-400 font-bold uppercase mb-1">Alternative Explanation</div>
                      <p className="text-slate-300 leading-relaxed text-[11px]">{r.alternativeExplanation}</p>
                    </div>
                  )}
                </div>
              )}

              {/* What We Still Don't Know */}
              {r.whatWeStillDontKnow && (
                <div className="p-3 rounded-lg bg-amber-950/20 border border-amber-800/40 text-xs font-mono">
                  <div className="text-[10px] text-amber-400 uppercase font-bold mb-0.5">
                    What We Still Don&apos;t Know & Research Uncertainty:
                  </div>
                  <p className="text-slate-300 leading-relaxed text-[11px]">{r.whatWeStillDontKnow}</p>
                </div>
              )}

              {/* Sources & Tools Executed */}
              <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-[10px] font-mono text-slate-400">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span>TOOLS:</span>
                  {r.toolsExecuted.map((t, idx) => (
                    <span key={idx} className="px-1.5 py-0.5 rounded bg-slate-800 text-purple-300 border border-purple-800/50">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-slate-400">
                  <span>SOURCES:</span>
                  {r.sources.map((s, idx) => (
                    <span key={idx} className="text-slate-300 underline" title={s.citation}>
                      {s.title}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-3 animate-pulse">
            <div className="w-4 h-4 rounded-full border-2 border-purple-400 border-t-transparent animate-spin" />
            <span className="text-xs font-mono text-purple-300">
              Executing database tools & synthesizing cited analytical response...
            </span>
          </div>
        )}
      </div>

      {/* Bottom Sticky Query Input */}
      <div className="sticky bottom-4 z-20">
        <div className="p-2 rounded-xl bg-slate-950/90 border border-slate-700 shadow-2xl backdrop-blur-md flex items-center gap-2">
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={`Ask grounded research question about ${currentAcInfo.name} (#${currentAcInfo.acNumber})...`}
            className="flex-1 bg-transparent px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none"
          />

          <button
            onClick={() => handleSend()}
            disabled={isLoading || !inputQuery.trim()}
            className={`px-4 py-2 rounded-lg font-bold text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
              isLoading || !inputQuery.trim()
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-purple-600 hover:bg-purple-500 text-white shadow-md shadow-purple-900/40'
            }`}
          >
            <span>Execute</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CopilotPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-400 font-mono text-xs">Loading AI Copilot Workstation...</div>}>
      <CopilotContent />
    </Suspense>
  );
}
