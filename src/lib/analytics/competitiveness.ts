// Transparent Competitiveness Analytical Engine
// Explicit Label: RESEARCH INDEX — NOT AN ELECTION PREDICTION
// Exposes mathematical formulas, input datasets, factor decompositions, and methodological limitations.

export interface CompetitivenessFactors {
  marginPercentage: number;
  marginFactorScore: number;     // 0-100 (100 = razor thin margin, 0 = 40%+ landslide)
  turnoutVolatility: number;     // Shift between 2022 vs 2017 Assembly Elections
  volatilityFactorScore: number; // 0-100
  hhiConcentration: number;      // Herfindahl-Hirschman Index (e.g. 2500 - 5500)
  fragmentationFactorScore: number; // 0-100 (100 = highly fragmented multipolar, 0 = single party hegemon)
  cycleOverCycleMarginShift: number; // Difference in margin % between 2022 and 2017
  marginShiftFactorScore: number;
}

export interface CompetitivenessWeights {
  marginWeight: number;        // Default: 0.40 (40%)
  volatilityWeight: number;    // Default: 0.25 (25%)
  concentrationWeight: number; // Default: 0.20 (20%)
  marginShiftWeight: number;   // Default: 0.15 (15%)
}

export const DEFAULT_COMPETITIVENESS_WEIGHTS: CompetitivenessWeights = {
  marginWeight: 0.40,
  volatilityWeight: 0.25,
  concentrationWeight: 0.20,
  marginShiftWeight: 0.15
};

export interface CompetitivenessDecomposition {
  overallScore: number; // 0-100
  tier: 'High Competitiveness (Battleground)' | 'Moderate Competitiveness (Competitive)' | 'Low Competitiveness (Leaning/Safe)' | 'Very Low (Uncontested Dominance)';
  factors: CompetitivenessFactors;
  weights: CompetitivenessWeights;
  contributions: {
    marginContribution: number;
    volatilityContribution: number;
    fragmentationContribution: number;
    marginShiftContribution: number;
  };
  provenance: 'DERIVED_ESTIMATED';
  disclaimer: 'RESEARCH INDEX — NOT AN ELECTION PREDICTION. Measures historical structural fluidity based strictly on official ECI returns.';
  formulaExplanation: {
    formula: 'Competitiveness Index = (w_margin * MarginScore) + (w_volatility * VolatilityScore) + (w_frag * FragScore) + (w_shift * ShiftScore)',
    inputs: [
      'ECI General Assembly 2022 Valid Votes, Winner Votes, Runner-up Votes',
      'ECI General Assembly 2017 Valid Votes & Turnout',
      'Calculated Herfindahl-Hirschman Concentration Index (HHI)'
    ],
    limitations: 'Measures past electoral instability. Does not account for candidate changes, constituency delimitation adjustments, or live campaign dynamics.'
  };
}

export function calculateCompetitiveness(
  margin2022Pct: number,
  turnout2022: number,
  margin2017Pct: number,
  turnout2017: number,
  hhiConcentration: number,
  customWeights?: Partial<CompetitivenessWeights>
): CompetitivenessDecomposition {
  const weights: CompetitivenessWeights = {
    ...DEFAULT_COMPETITIVENESS_WEIGHTS,
    ...customWeights
  };

  // 1. Margin Factor Score (Inverted: closer margin = higher competitiveness score)
  // A margin of 0% gives 100 points, a margin >= 35% gives 0 points.
  const marginFactorScore = Math.max(0, Math.min(100, (1 - margin2022Pct / 35.0) * 100));

  // 2. Turnout Volatility Factor Score (Absolute turnout shift between 2022 and 2017)
  // An absolute shift of 0% gives 15 points (baseline stability), a shift of 15% gives 100 points.
  const turnoutShift = Math.abs(turnout2022 - turnout2017);
  const volatilityFactorScore = Math.min(100, Math.max(0, (turnoutShift / 15.0) * 100));

  // 3. Vote Fragmentation Factor Score (Inverse of HHI concentration)
  // Standard HHI range: 2,000 (very multipolar = high score 100) to 5,500 (bipolar dominant = low score 0)
  const fragmentationFactorScore = Math.max(0, Math.min(100, (1 - (hhiConcentration - 1800) / 3700) * 100));

  // 4. Cycle-over-cycle Margin Shift
  // Did the margin narrow significantly between 2017 and 2022?
  const marginNarrowing = Math.max(-25, Math.min(25, margin2017Pct - margin2022Pct));
  const marginShiftFactorScore = Math.max(0, Math.min(100, ((marginNarrowing + 25) / 50.0) * 100));

  // Calculate Weighted Sum
  const totalWeight = weights.marginWeight + weights.volatilityWeight + weights.concentrationWeight + weights.marginShiftWeight;
  const normMarginWeight = weights.marginWeight / totalWeight;
  const normVolatilityWeight = weights.volatilityWeight / totalWeight;
  const normFragWeight = weights.concentrationWeight / totalWeight;
  const normShiftWeight = weights.marginShiftWeight / totalWeight;

  const marginContribution = parseFloat((marginFactorScore * normMarginWeight).toFixed(2));
  const volatilityContribution = parseFloat((volatilityFactorScore * normVolatilityWeight).toFixed(2));
  const fragmentationContribution = parseFloat((fragmentationFactorScore * normFragWeight).toFixed(2));
  const marginShiftContribution = parseFloat((marginShiftFactorScore * normShiftWeight).toFixed(2));

  const rawScore = marginContribution + volatilityContribution + fragmentationContribution + marginShiftContribution;
  const overallScore = parseFloat(Math.min(100, Math.max(0, rawScore)).toFixed(1));

  let tier: CompetitivenessDecomposition['tier'] = 'Moderate Competitiveness (Competitive)';
  if (overallScore >= 75) {
    tier = 'High Competitiveness (Battleground)';
  } else if (overallScore >= 50) {
    tier = 'Moderate Competitiveness (Competitive)';
  } else if (overallScore >= 30) {
    tier = 'Low Competitiveness (Leaning/Safe)';
  } else {
    tier = 'Very Low (Uncontested Dominance)';
  }

  return {
    overallScore,
    tier,
    factors: {
      marginPercentage: margin2022Pct,
      marginFactorScore: parseFloat(marginFactorScore.toFixed(1)),
      turnoutVolatility: parseFloat(turnoutShift.toFixed(2)),
      volatilityFactorScore: parseFloat(volatilityFactorScore.toFixed(1)),
      hhiConcentration,
      fragmentationFactorScore: parseFloat(fragmentationFactorScore.toFixed(1)),
      cycleOverCycleMarginShift: parseFloat((margin2022Pct - margin2017Pct).toFixed(2)),
      marginShiftFactorScore: parseFloat(marginShiftFactorScore.toFixed(1))
    },
    weights: {
      marginWeight: normMarginWeight,
      volatilityWeight: normVolatilityWeight,
      concentrationWeight: normFragWeight,
      marginShiftWeight: normShiftWeight
    },
    contributions: {
      marginContribution,
      volatilityContribution,
      fragmentationContribution,
      marginShiftContribution
    },
    provenance: 'DERIVED_ESTIMATED',
    disclaimer: 'RESEARCH INDEX — NOT AN ELECTION PREDICTION. Measures historical structural fluidity based strictly on official ECI returns.',
    formulaExplanation: {
      formula: 'Competitiveness Index = (w_margin * MarginScore) + (w_volatility * VolatilityScore) + (w_frag * FragScore) + (w_shift * ShiftScore)',
      inputs: [
        'ECI General Assembly 2022 Valid Votes, Winner Votes, Runner-up Votes',
        'ECI General Assembly 2017 Valid Votes & Turnout',
        'Calculated Herfindahl-Hirschman Concentration Index (HHI)'
      ],
      limitations: 'Measures past electoral instability. Does not account for candidate changes, constituency delimitation adjustments, or live campaign dynamics.'
    }
  };
}
