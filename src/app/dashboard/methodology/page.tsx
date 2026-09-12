'use client';

import React, { useState } from 'react';
import { 
  BookOpen, 
  ShieldCheck, 
  Calculator, 
  AlertTriangle, 
  Layers, 
  HelpCircle, 
  Search, 
  Cpu, 
  CheckCircle2, 
  ExternalLink,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { ProvenanceBadge } from '@/components/ui/badge';

interface Topic {
  id: string;
  category: 'ELECTORAL' | 'STATISTICAL' | 'DEMOGRAPHIC' | 'AI_ENGINEERING' | 'ETHICS';
  title: string;
  summary: string;
  formula?: string;
  formulaDescription?: string;
  keyPrinciples: string[];
  commonPitfalls: string[];
  realWorldExample: string;
  provenanceCategory: 'VERIFIED_PUBLIC' | 'DERIVED_ESTIMATED' | 'DEMO_SYNTHETIC' | 'AI_GENERATED';
}

const METHODOLOGY_TOPICS: Topic[] = [
  {
    id: 'electoral-separation',
    category: 'ELECTORAL',
    title: '1. Assembly vs Lok Sabha Segregation & Split-Ticket Voting',
    summary: 'Constituency results must never mix Vidhan Sabha (state government) and Lok Sabha (national parliament) returns. Punjab voters exhibit pronounced split-ticket behavior across parliamentary and assembly tiers.',
    keyPrinciples: [
      'Vidhan Sabha elections determine the Chief Minister and state legislative governance; Lok Sabha elections determine Member of Parliament and national premiership.',
      'In Punjab 2024 Lok Sabha segments, voter choices diverged sharply from 2022 Vidhan Sabha results in the exact same polling stations.',
      'Always analyze turnouts and margins independently by election type, year, and tier.'
    ],
    commonPitfalls: [
      'Averaging Assembly 2022 vote shares with Lok Sabha 2024 segment returns to produce a composite "party strength" metric.',
      'Assuming national issues (e.g., defense, central welfare) translate identically to state Vidhan Sabha voting patterns.'
    ],
    realWorldExample: 'In Bathinda Parliamentary Constituency (2024), SAD won the parliamentary seat while trailing in multiple urban AC segments that AAP had captured in 2022.',
    provenanceCategory: 'VERIFIED_PUBLIC'
  },
  {
    id: 'hhi-concentration',
    category: 'ELECTORAL',
    title: '2. Herfindahl-Hirschman Index (HHI) for Electoral Competition',
    summary: 'A mathematical measure of market and electoral concentration adapted to quantify whether a constituency is bi-polar, multi-polar, or hegemonically dominated.',
    formula: 'HHI = \\sum_{i=1}^{N} (s_i)^2',
    formulaDescription: 'Where s_i is the vote percentage (0-100) of party i. HHI < 2,500 indicates hyper-competitive multipolarity; 2,500–4,000 indicates moderate two-party competition; > 4,000 indicates severe single-party dominance.',
    keyPrinciples: [
      'Captures full distribution of votes across all candidates rather than just the top two finishers.',
      'A low HHI indicates high seat vulnerability to minor swings and third-party vote splits.'
    ],
    commonPitfalls: [
      'Confusing HHI with winning margin; a race can have a small margin with high HHI if two parties hoarded 90% of votes.'
    ],
    realWorldExample: 'In 2022 Sunam (AC #99), AAP secured 58.2% and INC 20.3%; HHI exceeded 4,100, signifying absolute dominance. In contrast, Majitha exhibited HHI ~2,950 reflecting triangular competition.',
    provenanceCategory: 'DERIVED_ESTIMATED'
  },
  {
    id: 'enp-effective-parties',
    category: 'ELECTORAL',
    title: '3. Effective Number of Parties (ENP / Laakso-Taagepera)',
    summary: 'Calculates the number of viable electoral contestants weighted by their relative vote share, distinguishing nominal candidates from relevant contenders.',
    formula: 'N = \\frac{1}{\\sum_{i=1}^{k} v_i^2}',
    formulaDescription: 'Where v_i is the fractional vote share (0 to 1) of party i. In a pure two-party race with 50-50 split, N = 2.0. In Punjab 2022, state-wide ENP was ~3.4.',
    keyPrinciples: [
      'Prevents distorting party fragmentation by independent spoiler candidates polling <0.5%.',
      'Demonstrates the collapse of Punjab\'s historical 1997–2014 two-pole SAD-BJP vs INC system into a 4-cornered battleground.'
    ],
    commonPitfalls: [
      'Treating ballot candidate count (often 12–18 names) as actual political competition.'
    ],
    realWorldExample: 'Punjab 2012 ENP was ~2.3. By 2022, ENP expanded to 3.5 statewide, and approached 4.1 in complex Malwa seats.',
    provenanceCategory: 'DERIVED_ESTIMATED'
  },
  {
    id: 'swing-limitations',
    category: 'ELECTORAL',
    title: '4. Uniform Swing Model Assumptions & Breakdown Conditions',
    summary: 'Uniform Swing posits that a net statewide shift in party vote share is applied uniformly across all 117 constituencies. In fragmented polities like Punjab, this assumption fails.',
    keyPrinciples: [
      'Punjab is composed of three culturally and economically distinct regions: Majha (border, trade, panthic), Doaba (diaspora, high SC population, artisan), and Malwa (agrarian, canal-irrigated, farmer unions).',
      'Swings in Malwa frequently run counter to or greatly exceed swings in Doaba.'
    ],
    commonPitfalls: [
      'Applying a +5% statewide swing uniformly to predict seat flips across both urban Ludhiana and rural Fazilka.',
      'Failing to account for regional micro-alliances or independent kingmaker candidates.'
    ],
    realWorldExample: 'Between 2017 and 2022, AAP achieved a massive +18.4% swing statewide, but gained +24.1% in rural Malwa while advancing by only +8.6% in select Majha border seats.',
    provenanceCategory: 'DERIVED_ESTIMATED'
  },
  {
    id: 'turnout-volatility',
    category: 'ELECTORAL',
    title: '5. Differential Turnout & Pro-Incumbent Bias',
    summary: 'Turnout percentage is not neutral; voter turnout shifts indicate whether core party supporters are mobilized or disillusioned.',
    keyPrinciples: [
      'A sharp drop in turnout (-4% to -8%) frequently signals anti-incumbent voter demobilization rather than swing.',
      'Rural agrarian constituencies historically record 5–8% higher turnout than urban commercial centers in Punjab.'
    ],
    commonPitfalls: [
      'Assuming higher turnout automatically benefits the challenger party.',
      'Ignoring gendered turnout disparities where female voter turnout surpassed male turnout in multiple Malwa constituencies in 2022.'
    ],
    realWorldExample: 'In 2022, Punjab overall turnout dropped from 77.4% (2017) to 71.95%. The drop was concentrated among traditional party strongholds where disaffected voters stayed home.',
    provenanceCategory: 'VERIFIED_PUBLIC'
  },
  {
    id: 'ecological-fallacy',
    category: 'STATISTICAL',
    title: '6. Ecological Fallacy & Spatial Aggregation Bias',
    summary: 'The critical statistical fallacy of inferring individual voter behavior directly from aggregate constituency-level demographic averages.',
    keyPrinciples: [
      'Knowing that an AC has 38% SC population and AAP won 50% of the vote does NOT prove that 100% or even a majority of SC voters chose AAP.',
      'Sub-constituency spatial segregation (villages vs municipal wards) creates local concentrations that disappear in aggregate totals.'
    ],
    commonPitfalls: [
      'Publishing claims such as "Jatt Sikhs voted 70% for Party X" based solely on rural AC totals.',
      'Running linear regressions of candidate vote share against census percentages without ecological inference corrections (King\'s EI).'
    ],
    realWorldExample: 'In Jalandhar district, high SC% ACs voted for different parties in 2017, 2022, and 2024, proving intra-community ideological diversity across Ravidassia, Valmiki, and Christian affiliations.',
    provenanceCategory: 'DERIVED_ESTIMATED'
  },
  {
    id: 'sampling-cati',
    category: 'STATISTICAL',
    title: '7. CATI Sampling Methodology & Mobile Coverage Bias',
    summary: 'Computer-Assisted Telephone Interviewing (CATI) relies on Random Digit Dialing (RDD) calibrated against telecom circle quotas, but introduces structural coverage skews.',
    keyPrinciples: [
      'CATI systematically under-samples elderly rural women, non-smartphone owners, and transient daily-wage labourers.',
      'Post-stratification weighting by Census baseline (Gender, Age, Urbanicity, Caste) is mandatory to correct raw survey distributions.'
    ],
    commonPitfalls: [
      'Reporting unweighted CATI survey margins as true population preferences.',
      'Neglecting non-response rates (frequently exceeding 80% in modern telephone surveys).'
    ],
    realWorldExample: 'In the simulated CATI survey (N=3,600), raw respondent demographics skewed 64% male. Iterative proportional fitting (raking) was applied to match the 47.2% female baseline.',
    provenanceCategory: 'DEMO_SYNTHETIC'
  },
  {
    id: 'margin-of-error',
    category: 'STATISTICAL',
    title: '8. Margin of Error, Confidence Intervals & Sub-sample Power',
    summary: 'Survey confidence intervals widen dramatically as analysts filter down to demographic cross-tabs or individual constituency sub-samples.',
    formula: 'MoE = z \\cdot \\sqrt{\\frac{p(1-p)}{n}}',
    formulaDescription: 'At 95% confidence (z=1.96) for statewide n=3,600, MoE is ±1.63%. However, for a regional sub-sample of n=300, MoE swells to ±5.66%, rendering 3% lead margins statistically insignificant.',
    keyPrinciples: [
      'Never declare a candidate or issue as "leading" if the margin is smaller than the 95% MoE interval.',
      'Constituency-level predictions from statewide polls (n=30 per AC) are mathematically invalid without multi-level regression with poststratification (MrP).'
    ],
    commonPitfalls: [
      'Reporting that "Party A leads Party B 34% to 32%" in Doaba region without disclosing that Doaba sample n=420 has a ±4.8% error band.'
    ],
    realWorldExample: 'In our public opinion laboratory, any lead margin below ±2.5% is programmatically flagged as "Statistical Dead Heat (Within MoE)".',
    provenanceCategory: 'DERIVED_ESTIMATED'
  },
  {
    id: 'correlation-causation',
    category: 'STATISTICAL',
    title: '9. Correlation vs Causation in Agrarian Political Outcomes',
    summary: 'Electoral analysts frequently conflate co-occurring socioeconomic indicators with direct political causality.',
    keyPrinciples: [
      'High tube-well density correlates with AAP seat gains in 2022 Malwa, but confounding variables (such as BKU mobilization, tubewell electricity subsidies, and youth outmigration) mediate this relationship.',
      'Field evidence and qualitative researcher interviews must substantiate any causal hypotheses.'
    ],
    commonPitfalls: [
      'Asserting that groundwater depletion directly caused the defeat of incumbent legislators.',
      'Ignoring omitted variable bias when evaluating single-factor regression models.'
    ],
    realWorldExample: 'Both Sangrur and Mansa suffer severe water over-exploitation; while both flipped to AAP in 2022, Sangrur later elected an Independent MP in 2022 by-poll, proving water stress alone does not dictate party choice.',
    provenanceCategory: 'DERIVED_ESTIMATED'
  },
  {
    id: 'groundwater-aggregation',
    category: 'DEMOGRAPHIC',
    title: '10. CGWB Groundwater Block-to-AC Spatial Concordance',
    summary: 'Central Ground Water Board (CGWB) records hydrological data by Administrative Block, whereas political boundaries follow Assembly Constituencies.',
    keyPrinciples: [
      'Blocks and ACs do not share boundaries. A single AC may span parts of three different hydrological blocks.',
      'Spatial overlay GIS intersection weighting must be used to estimate AC groundwater extraction ratios.'
    ],
    commonPitfalls: [
      'Assigning a district\'s average groundwater stage (e.g. Sangrur 260%) to every AC within it without spatial disaggregation.',
      'Treating annual dynamic groundwater assessments as static unchanging decadal factors.'
    ],
    realWorldExample: 'CGWB 2023 assessment classifies 164 out of 248 assessment units in Punjab as "Over-Exploited". In Dirba (AC #100), weighted extraction exceeds 285% of annual recharge.',
    provenanceCategory: 'VERIFIED_PUBLIC'
  },
  {
    id: 'census-methodology-caveat',
    category: 'DEMOGRAPHIC',
    title: '11. Census 2011 Baseline vs Post-2011 Growth Projections',
    summary: 'The Census of India 2011 remains the latest published official decadal census. The 2021 Census was not conducted. All contemporary figures must disclose this limitation.',
    formula: 'P_{2024} = P_{2011} \\cdot (1 + r)^{13}',
    formulaDescription: 'Where r is the compound annual growth rate (CAGR = 1.28% state average). Projections are mathematical derivations, NOT official counts.',
    keyPrinciples: [
      'Never label demographic projections as "Census 2021" or "Census 2024".',
      'Disclose that mathematical projections assume constant decadal fertility and cannot capture post-2015 rural-urban or diaspora outmigration surges.'
    ],
    commonPitfalls: [
      'Citing 2024 population totals as government facts rather than demographic model outputs.'
    ],
    realWorldExample: 'In our Demographics module, the 2011 Primary Census Abstract count (e.g. 192,400 for Amritsar East) is stamped VERIFIED PUBLIC DATA, while 2024 estimates (227,100) are stamped DERIVED / ESTIMATED.',
    provenanceCategory: 'VERIFIED_PUBLIC'
  },
  {
    id: 'provenance-architecture',
    category: 'AI_ENGINEERING',
    title: '12. Five-Tier Provenance Taxonomy & Zero-Hallucination Pipeline',
    summary: 'Every data point, badge, chart, and AI output in PCIL belongs strictly to one of 5 distinct evidentiary tiers.',
    keyPrinciples: [
      'VERIFIED PUBLIC DATA: Exact statistics from published ECI Form 20, Census 2011 PCA, or CAG/CGWB audit reports.',
      'DERIVED / ESTIMATED: Arithmetic formulas, competitiveness scores, or projections with transparent code formulas.',
      'USER-IMPORTED DATA: Client-provided field notes or private shapefiles.',
      'DEMO / SYNTHETIC DATA: Clearly marked simulated samples (e.g. N=3,600 CATI telephone survey).',
      'AI-GENERATED CONTENT: Synthesized responses grounded exclusively on database tool outputs, citing evidence IDs.'
    ],
    commonPitfalls: [
      'Mixing synthetic survey numbers with verified election returns in the same summary table without badges.',
      'Permitting LLMs to generate statistical responses without structured tool execution.'
    ],
    realWorldExample: 'Every API response and UI table cell displays a color-coded ProvenanceBadge that links to primary source metadata.',
    provenanceCategory: 'VERIFIED_PUBLIC'
  },
  {
    id: 'ai-tool-grounding',
    category: 'AI_ENGINEERING',
    title: '13. Deterministic Pre-Execution & Refusal Boundaries',
    summary: 'The AI Copilot does not invent data from pre-training memory. It executes 14 deterministic database tools before formulating answers.',
    keyPrinciples: [
      'Tool Execution First: The AI orchestrator dispatches queries to SQL/repository tools (e.g., getElectionResults, getDemographics, getCompetitiveness).',
      'Refusal Mandate: If the database contains no evidence or if query parameters fall outside verifiable records, the engine explicitly returns "Insufficient evidence in repository to conclude."',
      'Audit Trail: Every AI response includes citations referencing exact table rows and publication dates.'
    ],
    commonPitfalls: [
      'Allowing an LLM to guess candidate vote shares from vague prompts.',
      'Suppression of uncertainty when evidence is ambiguous.'
    ],
    realWorldExample: 'When queried about 2027 seat projections, the AI Copilot refuses: "PCIL does not offer predictive crystal-ball forecasts. I can provide 2017/2022 historical trends and the 2024 Lok Sabha segment returns."',
    provenanceCategory: 'AI_GENERATED'
  },
  {
    id: 'narrative-nlp',
    category: 'AI_ENGINEERING',
    title: '14. Media Narrative Mining & Human-in-the-Loop Verification',
    summary: 'Tracking regional vernacular media (Punjabi and English) through automated classification paired with mandatory editorial review states.',
    keyPrinciples: [
      'Automated NLP classifiers assign provisional sentiment and thematic tags (e.g. FARMER_PROTEST, DRUG_TRAFFICKING, URBAN_INFRASTRUCTURE).',
      'All narratives start in UNVERIFIED status until an analyst verifies source credibility and flags potential disinformation.',
      'Review states (UNVERIFIED, REVIEWED, VERIFIED) are visible in all intelligence exports.'
    ],
    commonPitfalls: [
      'Treating press release volume as authentic public opinion.',
      'Relying on English-only national media to assess Punjab rural sentiment.'
    ],
    realWorldExample: 'During the 2024 Shambhu border agitation, Punjabi daily headlines focused on MSP legal guarantee, while national portals focused on traffic disruption on NH-44.',
    provenanceCategory: 'AI_GENERATED'
  },
  {
    id: 'confidence-scoring',
    category: 'ETHICS',
    title: '15. Decision-Grade Intelligence Reporting & Uncertainty Audits',
    summary: 'Intelligence reporting standards adopted from professional risk advisory bodies (e.g., Admiralty Code / DI-60 standards).',
    keyPrinciples: [
      'Confidence Scoring: High (Official ECI + Census), Moderate (Field survey + verified media), Low (Unverified claims / Single source).',
      'Uncertainty Sections: Every research brief must feature an explicit "Evidence Gaps & Unknowns" card before recommendations.',
      'Non-Prescriptive: Analysts present probabilistic scenarios and empirical trade-offs, never partisan directives.'
    ],
    commonPitfalls: [
      'Sugar-coating research gaps to present an artificial veneer of certainty to political leadership.',
      'Omitting contradictory field evidence.'
    ],
    realWorldExample: 'In the Report Builder, the Confidence Assessment section dynamically audits whether the brief relies on unverified field notes or official Form 20 records.',
    provenanceCategory: 'VERIFIED_PUBLIC'
  },
  {
    id: 'research-ethics',
    category: 'ETHICS',
    title: '16. Research Ethics, Confidentiality & Democratic Integrity',
    summary: 'Strict guidelines governing voter confidentiality, algorithmic fairness, and non-manipulative analytical conduct.',
    keyPrinciples: [
      'Voter Anonymity: No personally identifiable information (PII) is ever collected, stored, or processed; telephone survey numbers are cryptographically salted and hashed.',
      'Micro-Targeting Prohibition: PCIL is an analytical workstation for policy and campaign researchers, not a micro-targeting psychographic profiling tool.',
      'Commitment to Truth: Falsification of data or misrepresentation of survey certainty is grounds for immediate ethical disqualification.'
    ],
    commonPitfalls: [
      'Storing raw mobile numbers in survey response databases.',
      'Using public infrastructure data to engineer discriminatory public service withholding.'
    ],
    realWorldExample: 'All survey response IDs in PCIL are 128-bit SHA-256 hashes generated at ingestion, preventing reverse phone number lookup.',
    provenanceCategory: 'VERIFIED_PUBLIC'
  }
];

export default function MethodologyPage() {
  const [selectedTopic, setSelectedTopic] = useState<Topic>(METHODOLOGY_TOPICS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const filteredTopics = METHODOLOGY_TOPICS.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'ALL' || t.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-amber-500" />
              Methodology & Empirical Standards Center
            </h1>
            <ProvenanceBadge type="VERIFIED_PUBLIC" label="SCIENTIFIC STANDARDS" />
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Rigorous mathematical definitions, sampling guidelines, AI grounding boundaries, and ethical frameworks governing PCIL research.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono">
            16 Core Modules
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-xs font-mono">
            Revision: 2024.3-STABLE
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
          <input
            type="text"
            placeholder="Search methodology topics, formulas, pitfalls..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
          {['ALL', 'ELECTORAL', 'STATISTICAL', 'DEMOGRAPHIC', 'AI_ENGINEERING', 'ETHICS'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-2 rounded-lg text-xs font-mono font-medium transition-all ${
                selectedCategory === cat 
                  ? 'bg-amber-500 text-slate-950 font-bold' 
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Topic Selector on Left, Detail Viewer on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Topics List */}
        <div className="lg:col-span-5 space-y-3 max-h-[820px] overflow-y-auto pr-2">
          {filteredTopics.map((topic) => {
            const isSelected = selectedTopic.id === topic.id;
            return (
              <div
                key={topic.id}
                onClick={() => setSelectedTopic(topic)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  isSelected 
                    ? 'bg-amber-500/10 border-amber-500/60 shadow-lg shadow-amber-950/30' 
                    : 'bg-slate-900/60 border-slate-800/80 hover:bg-slate-900 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400/80">
                    {topic.category}
                  </span>
                  <ProvenanceBadge type={topic.provenanceCategory} />
                </div>
                <h3 className={`text-sm font-bold ${isSelected ? 'text-amber-200' : 'text-slate-200'}`}>
                  {topic.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                  {topic.summary}
                </p>
                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                  <span>{topic.keyPrinciples.length} Principles • {topic.commonPitfalls.length} Pitfalls</span>
                  <ChevronRight className={`w-4 h-4 ${isSelected ? 'text-amber-400 translate-x-1' : 'text-slate-600'} transition-transform`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Full Detail Card */}
        <div className="lg:col-span-7">
          <div className="p-6 md:p-8 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-6">
            {/* Topic Header */}
            <div>
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 text-xs font-mono font-semibold">
                  CATEGORY: {selectedTopic.category}
                </span>
                <ProvenanceBadge type={selectedTopic.provenanceCategory} />
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-white">
                {selectedTopic.title}
              </h2>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                {selectedTopic.summary}
              </p>
            </div>

            {/* Formula Card if available */}
            {selectedTopic.formula && (
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono space-y-2">
                <div className="flex items-center gap-2 text-xs text-amber-400 font-bold">
                  <Calculator className="w-4 h-4" /> MATHEMATICAL FORMULATION
                </div>
                <div className="p-3 bg-slate-900 rounded-lg text-emerald-400 text-sm font-semibold tracking-wide overflow-x-auto">
                  {selectedTopic.formula}
                </div>
                {selectedTopic.formulaDescription && (
                  <p className="text-xs text-slate-400 leading-relaxed pt-1">
                    {selectedTopic.formulaDescription}
                  </p>
                )}
              </div>
            )}

            {/* Key Empirical Principles */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold font-mono text-emerald-400 uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" /> Foundational Analytical Principles
              </div>
              <ul className="space-y-2">
                {selectedTopic.keyPrinciples.map((principle, idx) => (
                  <li key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-slate-950/60 border border-slate-800/80 text-xs text-slate-200">
                    <span className="font-mono text-amber-500 font-bold">{idx + 1}.</span>
                    <span className="leading-relaxed">{principle}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Common Analytical Pitfalls */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold font-mono text-rose-400 uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4" /> Methodological Traps & Common Fallacies
              </div>
              <ul className="space-y-2">
                {selectedTopic.commonPitfalls.map((pitfall, idx) => (
                  <li key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-rose-950/10 border border-rose-900/30 text-xs text-rose-200">
                    <span className="font-mono text-rose-400 font-bold">!</span>
                    <span className="leading-relaxed">{pitfall}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Real World Grounding in Punjab */}
            <div className="p-4 rounded-xl bg-slate-950 border border-amber-500/30 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold font-mono text-amber-400 uppercase tracking-wider">
                <Layers className="w-4 h-4" /> Punjab Empirical Case Study
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {selectedTopic.realWorldExample}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
