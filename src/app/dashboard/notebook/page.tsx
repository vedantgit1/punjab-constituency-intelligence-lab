'use client';

import React, { useState } from 'react';
import { 
  BookMarked, 
  Plus, 
  Trash2, 
  Save, 
  CheckCircle2, 
  HelpCircle, 
  Lightbulb, 
  Info,
  ChevronRight
} from 'lucide-react';
import { ProvenanceBadge } from '@/components/ui/badge';

interface NotebookEntry {
  id: string;
  question: string;
  hypothesis: string;
  observation: string;
  interpretation: string;
  confidence: 'HIGH' | 'MEDIUM' | 'LOW';
  limitations: string;
  followUp: string;
  date: string;
}

export default function ResearchNotebookPage() {
  const [entries, setEntries] = useState<NotebookEntry[]>([
    {
      id: 'note-01',
      question: 'Why did rural Malwa constituencies record higher turnout surges than urban seats in 2022?',
      hypothesis: 'Widespread farmer mobilization against central farm reform laws triggered higher rural voting enthusiasm.',
      observation: 'Rural seats in Bathinda, Mansa, and Sangrur averaged 76.4% turnout, whereas urban seats in Ludhiana and Amritsar averaged 63.8%.',
      interpretation: 'Grassroots farm union networks acted as de-facto non-partisan civic mobilization infrastructure.',
      confidence: 'HIGH',
      limitations: 'Aggregate turnout does not measure farm union members voting as a monolithic bloc (Ecological Fallacy).',
      followUp: 'Analyze booth-level turnout correlation with farm union village committee density.',
      date: '2024-04-02'
    },
    {
      id: 'note-02',
      question: 'Is Doaba multipolar fragmentation driven by Dalit sub-caste divisions?',
      hypothesis: 'Divergence between Ravidassia community and Valmiki/Mazhabi Sikh voters fractured the traditional Congress vote bank.',
      observation: 'Doaba seats with >38% SC population witnessed severe three-way vote splits between AAP, INC, and SAD-BSP.',
      interpretation: 'Traditional BSP-SAD alliance failed to consolidate younger Dalit voters seeking alternative representation.',
      confidence: 'MEDIUM',
      limitations: 'No official survey cross-tabs capture sub-caste individual ballots accurately.',
      followUp: 'Conduct structured key-informant interviews with Deras in Jalandhar and Phagwara.',
      date: '2024-04-10'
    }
  ]);

  const [newQuestion, setNewQuestion] = useState('');
  const [newHypothesis, setNewHypothesis] = useState('');
  const [newObservation, setNewObservation] = useState('');
  const [newInterpretation, setNewInterpretation] = useState('');
  const [newConfidence, setNewConfidence] = useState<'HIGH' | 'MEDIUM' | 'LOW'>('HIGH');
  const [newLimitations, setNewLimitations] = useState('');
  const [newFollowUp, setNewFollowUp] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleAddEntry = () => {
    if (!newQuestion.trim() || !newObservation.trim()) {
      alert('Question and Observation are required fields.');
      return;
    }

    const newNote: NotebookEntry = {
      id: `note-${Date.now()}`,
      question: newQuestion,
      hypothesis: newHypothesis || 'None stated.',
      observation: newObservation,
      interpretation: newInterpretation || 'Pending further field investigation.',
      confidence: newConfidence,
      limitations: newLimitations || 'Standard aggregate ecological limitations apply.',
      followUp: newFollowUp || 'None specified.',
      date: new Date().toLocaleDateString()
    };

    setEntries(prev => [newNote, ...prev]);
    setNewQuestion('');
    setNewHypothesis('');
    setNewObservation('');
    setNewInterpretation('');
    setNewLimitations('');
    setNewFollowUp('');
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    setEntries(prev => prev.filter(e => e.id !== id));
  };

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      {/* Header */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-mono font-bold text-amber-400">ANALYST WORKSPACE</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-slate-300">STRUCTURED RESEARCH NOTEBOOK</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-emerald-400">HYPOTHESIS TESTING</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Research Notebook & Analytical Memos
            <ProvenanceBadge type="DERIVED_ESTIMATED" label="ANALYST WORKSPACE" />
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Intellectual core for recording research questions, hypotheses, empirical observations, and methodological limitations.
          </p>
        </div>

        <button
          onClick={() => setShowForm(prev => !prev)}
          className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md shadow-amber-900/30 transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{showForm ? 'Cancel Memo' : 'New Research Memo'}</span>
        </button>
      </div>

      {/* New Memo Form */}
      {showForm && (
        <div className="p-6 rounded-xl bg-slate-900/90 border border-amber-500/50 space-y-4 animate-fade-in">
          <h2 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
            Draft Structured Research Memo
          </h2>

          <div className="space-y-3 font-mono text-xs">
            <div>
              <label className="text-slate-400 block mb-1">1. Research Question:</label>
              <input
                type="text"
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                placeholder="e.g. How does canal irrigation access impact voting patterns in south Malwa?"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="text-slate-400 block mb-1">2. Hypothesis:</label>
                <input
                  type="text"
                  value={newHypothesis}
                  onChange={(e) => setNewHypothesis(e.target.value)}
                  placeholder="e.g. Tail-end water scarcity correlates with anti-incumbency..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">3. Confidence Tier:</label>
                <select
                  value={newConfidence}
                  onChange={(e) => setNewConfidence(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-amber-300 focus:outline-none"
                >
                  <option value="HIGH">HIGH Confidence</option>
                  <option value="MEDIUM">MEDIUM Confidence</option>
                  <option value="LOW">LOW Confidence</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">4. Grounded Observation (Empirical Fact):</label>
              <textarea
                value={newObservation}
                onChange={(e) => setNewObservation(e.target.value)}
                rows={2}
                placeholder="Observed data points from ECI returns, Census, or audits..."
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="text-slate-400 block mb-1">5. Methodological Limitations:</label>
                <input
                  type="text"
                  value={newLimitations}
                  onChange={(e) => setNewLimitations(e.target.value)}
                  placeholder="e.g. Ecological fallacy risk; lack of recent Census..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">6. Follow-up Research Inquiry:</label>
                <input
                  type="text"
                  value={newFollowUp}
                  onChange={(e) => setNewFollowUp(e.target.value)}
                  placeholder="What additional verification is needed?"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={handleAddEntry}
                className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Research Memo</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Memos List */}
      <div className="space-y-4">
        {entries.map(entry => (
          <div key={entry.id} className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <BookMarked className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-mono text-slate-400">{entry.date}</span>
                <span className="text-slate-600">•</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${
                  entry.confidence === 'HIGH' ? 'bg-emerald-950 text-emerald-300 border-emerald-800' :
                  entry.confidence === 'MEDIUM' ? 'bg-amber-950 text-amber-300 border-amber-800' :
                  'bg-rose-950 text-rose-300 border-rose-800'
                }`}>
                  {entry.confidence} CONFIDENCE
                </span>
              </div>

              <button
                onClick={() => handleDelete(entry.id)}
                className="text-slate-500 hover:text-rose-400 p-1 cursor-pointer"
                title="Delete memo"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <h2 className="text-base font-bold text-white leading-relaxed">
              Q: {entry.question}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 rounded bg-slate-950 border border-slate-800">
                <div className="text-[10px] text-amber-400 uppercase font-bold mb-1">Hypothesis</div>
                <p className="text-slate-300 leading-relaxed text-[11px]">{entry.hypothesis}</p>
              </div>

              <div className="p-3 rounded bg-slate-950 border border-slate-800">
                <div className="text-[10px] text-emerald-400 font-bold uppercase mb-1">Observation</div>
                <p className="text-slate-300 leading-relaxed text-[11px]">{entry.observation}</p>
              </div>
            </div>

            <div className="p-3 rounded bg-slate-950/60 border border-slate-800/80 text-xs font-mono space-y-1">
              <div className="text-[10px] text-rose-400 uppercase font-bold">Methodological Limitations:</div>
              <p className="text-slate-400 text-[11px]">{entry.limitations}</p>
              <div className="text-[11px] text-sky-400 pt-1">
                <strong>Follow-up Inquiry:</strong> {entry.followUp}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
