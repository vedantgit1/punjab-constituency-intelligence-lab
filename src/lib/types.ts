// Core Domain Types and Provenance Model for PCIL

export type ProvenanceType = 
  | 'VERIFIED_PUBLIC'     // Authoritative published government/ECI/Census data
  | 'DERIVED_ESTIMATED'   // Mathematically calculated from verified data (formula disclosed)
  | 'USER_IMPORTED'       // User uploaded dataset via ingestion pipeline
  | 'DEMO_SYNTHETIC'      // Demonstration/simulated research data (never presented as real fact)
  | 'AI_GENERATED';       // Synthesized by AI Copilot with structured citations

export type ElectionType = 'ASSEMBLY' | 'LOK_SABHA';

export interface ProvenanceMeta {
  type: ProvenanceType;
  label: string;
  source: string;
  citationDate?: string;
  formula?: string;
  limitations?: string;
}

export interface MetricDefinition {
  id: string;
  name: string;
  formula: string;
  definition: string;
  inputs: string[];
  source: string;
  provenance: ProvenanceType;
  interpretation: string;
  limitations: string;
}

export interface ConstituencySummary {
  acNumber: number;
  name: string;
  slug: string;
  district: string;
  districtCode: string;
  region: 'Majha' | 'Doaba' | 'Malwa';
  regionCode: 'MAJHA' | 'DOABA' | 'MALWA';
  pcName: string;
  pcNumber: number;
  reservedCategory: 'GEN' | 'SC';
  lat: number;
  lng: number;
  mapX: number;
  mapY: number;
  
  // Latest 2022 Assembly results (ECI Verified)
  latestTurnout: number;
  winnerCandidate: string;
  winnerParty: string;
  winnerVotes: number;
  winnerVoteShare: number;
  runnerUpCandidate: string;
  runnerUpParty: string;
  runnerUpVotes: number;
  marginVotes: number;
  marginPercentage: number;
  
  // Historical Comparison
  priorTurnout2017: number;
  priorWinnerParty2017: string;
  turnoutShift: number; // Assembly 2022 vs Assembly 2017
  
  // Derived Analytical Metrics
  competitivenessScore: number; // 0-100 (transparent index)
  hhiConcentration: number;     // Herfindahl-Hirschman Index
  volatilityIndex: number;
  
  // Demographics (Census 2011 Verified Baseline)
  totalPopulation: number;
  literacyRate: number;
  scPopulationPercent: number;
  urbanPercentage: number;
  ruralPercentage: number;
  
  // Intelligence counts
  issueCount: number;
  surveySampleCount: number;
  narrativeCount: number;
  dataCompleteness: number; // %
}

export interface HistoricalCycleResult {
  electionType: ElectionType;
  year: number;
  title: string;
  turnoutPercentage: number;
  totalElectors: number;
  votesPolled: number;
  winnerCandidate: string;
  winnerParty: string;
  winnerVoteShare: number;
  runnerUpCandidate: string;
  runnerUpParty: string;
  runnerUpVoteShare: number;
  marginPercentage: number;
  marginVotes: number;
  hhiConcentration: number;
  provenance: ProvenanceType;
  sourceUrl?: string;
  candidates: {
    rank: number;
    name: string;
    party: string;
    votes: number;
    voteShare: number;
  }[];
}

export interface CompetitivenessWeights {
  marginWeight: number;      // default 45%
  volatilityWeight: number;  // default 25%
  concentrationWeight: number; // default 20%
  turnoutDriftWeight: number; // default 10%
}
