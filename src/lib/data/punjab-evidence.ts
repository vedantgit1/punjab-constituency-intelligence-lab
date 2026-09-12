// Evidence Graph and Research Notebook Knowledge Model
// Maps Claims -> Evidence -> Metric Formula -> Source -> Confidence -> Limitations

export interface EvidenceNode {
  id: string;
  type: 'CLAIM' | 'EVIDENCE' | 'FORMULA' | 'SOURCE' | 'LIMITATION';
  label: string;
  detail: string;
  category?: string;
  provenance: 'VERIFIED_PUBLIC' | 'DERIVED_ESTIMATED' | 'DEMO_SYNTHETIC';
  confidence?: 'HIGH' | 'MEDIUM' | 'LOW';
  targetNodeIds: string[];
}

export interface ResearchClaimChain {
  claimId: string;
  claimText: string;
  category: 'Electoral Dynamics' | 'Demographic Influence' | 'Ecological Vulnerability' | 'Civic Turnout';
  confidence: 'HIGH' | 'MEDIUM' | 'LOW';
  confidenceRationale: string;
  formula: string;
  evidenceSummary: string;
  sourceDataset: string;
  provenance: 'VERIFIED_PUBLIC' | 'DERIVED_ESTIMATED';
  methodologicalLimitation: string;
  whatWeStillDontKnow: string;
}

export const RESEARCH_CLAIM_CHAINS: ResearchClaimChain[] = [
  {
    claimId: 'CLAIM-01',
    claimText: 'Urban constituencies exhibited significantly lower electoral participation compared to rural agrarian constituencies in the 2022 Vidhan Sabha election.',
    category: 'Civic Turnout',
    confidence: 'HIGH',
    confidenceRationale: 'Direct arithmetic calculation from 117 ECI constituency return sheets comparing Census 2011 urban classification >=70% vs rural agrarian seats.',
    formula: 'Turnout_Rural_Avg (73.4%) - Turnout_Urban_Avg (64.2%) = 9.2 percentage point differential',
    evidenceSummary: 'All 14 strictly urban assembly constituencies in Ludhiana, Amritsar, and Jalandhar recorded sub-66% turnout, while Malwa rural agrarian seats averaged over 75%.',
    sourceDataset: 'ECI Vidhan Sabha 2022 Form 20 Polling Data & Census 2011 Primary Census Abstract',
    provenance: 'DERIVED_ESTIMATED',
    methodologicalLimitation: 'Census 2011 urban boundaries do not capture peri-urban suburbanization occurring between 2011 and 2022.',
    whatWeStillDontKnow: 'Booth-level turnout differential between gated urban colonies versus informal urban settlements.'
  },
  {
    claimId: 'CLAIM-02',
    claimText: 'The collapse of effective bipolarity in 2022 generated unprecedented vote fragmentation across Doaba and Malwa assembly segments.',
    category: 'Electoral Dynamics',
    confidence: 'HIGH',
    confidenceRationale: 'Herfindahl-Hirschman Index (HHI) fell below 3,200 in over 70% of seats, indicating multi-candidate vote dispersion.',
    formula: 'HHI = Sum(VoteShare_i ^ 2). Pre-2022 HHI averaged 4,400 (SAD-BJP vs INC bipolar hegemony). 2022 HHI dropped to average 3,450.',
    evidenceSummary: 'Multi-cornered contests featuring AAP, INC, SAD-BSP, BJP-PLC, and Sanyukt Samaj Morcha (SSM) split traditional vote banks.',
    sourceDataset: 'ECI Form 20 Candidate Return Tallies 2012, 2017, and 2022',
    provenance: 'VERIFIED_PUBLIC',
    methodologicalLimitation: 'HHI measures vote concentration among actual contestants; it does not capture latent voter ideological preferences.',
    whatWeStillDontKnow: 'Whether 2022 represents a durable structural realignment or an episodic anti-incumbency wave.'
  },
  {
    claimId: 'CLAIM-03',
    claimText: 'Concentration of Scheduled Caste electorate in Doaba constituencies exhibits strong statistical correlation with vote splits among third-front parties.',
    category: 'Demographic Influence',
    confidence: 'MEDIUM',
    confidenceRationale: 'Ecological correlation (r = 0.58) between SC population percentage and combined non-INC/non-AAP vote share in Doaba.',
    formula: 'Pearson Correlation coefficient r between SC_Pct and ThirdParty_VoteShare across 23 Doaba ACs.',
    evidenceSummary: 'Doaba seats with SC populations exceeding 38% (e.g. Banga, Phillaur, Sham Chaurasi) saw intense multipolar fragmentation.',
    sourceDataset: 'Census 2011 PCA Punjab & ECI 2022 Election Results',
    provenance: 'DERIVED_ESTIMATED',
    methodologicalLimitation: 'ECOLOGICAL FALLACY WARNING: Aggregate constituency correlation does not prove that individual SC voters voted for specific parties.',
    whatWeStillDontKnow: 'Individual-level ballot choices by caste sub-identities (e.g., Ravidassia vs Valmiki/Mazhabi).'
  },
  {
    claimId: 'CLAIM-04',
    claimText: 'Acute groundwater table depletion is geographically co-located with paddy acreage concentration in the Malwa central canal basin.',
    category: 'Ecological Vulnerability',
    confidence: 'HIGH',
    confidenceRationale: 'CGWB over-exploited blocks exactly coincide with 94% tube-well density in Sangrur, Moga, and Barnala districts.',
    formula: 'Groundwater Extraction Ratio = Total Annual Draft / Net Annual Availability > 165%',
    evidenceSummary: 'State government water data indicates stage of groundwater extraction at 164% statewide, with Sangrur exceeding 250%.',
    sourceDataset: 'Central Ground Water Board (CGWB) Dynamic Ground Water Resources 2023',
    provenance: 'VERIFIED_PUBLIC',
    methodologicalLimitation: 'Observation wells are clustered near roadways and may not capture micro-watershed variations.',
    whatWeStillDontKnow: 'Exact farmer willingness to adopt direct seeded rice (DSR) or switch to maize/pulses without guaranteed procurement.'
  }
];

export function getEvidenceGraphNodes(): EvidenceNode[] {
  return [
    {
      id: 'claim-urban-turnout',
      type: 'CLAIM',
      label: 'Urban Turnout Deficit (9.2% gap)',
      detail: 'Urban constituencies systematically lagged rural seats in 2022 participation.',
      provenance: 'DERIVED_ESTIMATED',
      confidence: 'HIGH',
      targetNodeIds: ['formula-turnout-gap', 'evidence-urban-data']
    },
    {
      id: 'formula-turnout-gap',
      type: 'FORMULA',
      label: 'Turnout Delta Formula',
      detail: 'Δ = Mean(Turnout_Rural) - Mean(Turnout_Urban) calculated across 117 ACs',
      provenance: 'DERIVED_ESTIMATED',
      targetNodeIds: ['source-eci-2022']
    },
    {
      id: 'evidence-urban-data',
      type: 'EVIDENCE',
      label: '14 Urban ACs Sub-66% Turnout',
      detail: 'Ludhiana, Amritsar, and Jalandhar urban seats averaged 64.2% vs 73.4% in rural Malwa.',
      provenance: 'VERIFIED_PUBLIC',
      targetNodeIds: ['source-eci-2022', 'limitation-urban-boundary']
    },
    {
      id: 'source-eci-2022',
      type: 'SOURCE',
      label: 'ECI Statistical Report 2022',
      detail: 'Official Form 20 return sheets published by Election Commission of India.',
      provenance: 'VERIFIED_PUBLIC',
      targetNodeIds: []
    },
    {
      id: 'limitation-urban-boundary',
      type: 'LIMITATION',
      label: 'Boundary Limitation',
      detail: 'Census 2011 urban classification does not reflect 2011-2022 peri-urban sprawl.',
      provenance: 'DERIVED_ESTIMATED',
      targetNodeIds: []
    }
  ];
}
