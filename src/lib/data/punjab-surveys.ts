// Punjab Public Opinion & CATI Survey Research Laboratory
// PROVENANCE: DEMO_SYNTHETIC
// EXPLICIT DISCLAIMER: This is a structurally realistic demonstration survey dataset
// designed to demonstrate CATI cross-tabulation, sampling methodology, and margin-of-error calculation.
// It does NOT represent real field polling data.

export interface SurveyQuestionMeta {
  questionKey: string;
  category: string;
  questionText: string;
  responseOptions: string[];
  sampleSize: number;
  collectionMode: 'CATI (Computer Assisted Telephone Interviewing) Simulation';
  fieldDates: string;
  samplingMethod: 'Multi-stage Stratified Random Probability Sample (Proportional to District Electorate)';
  marginOfError: string; // "±2.1% at 95% Confidence Interval"
  provenance: 'DEMO_SYNTHETIC';
}

export interface SurveyCrossTabBreakdown {
  category: string; // e.g., "Region", "Age Band", "Gender", "Locality"
  segment: string;   // e.g., "Malwa", "18-29", "Female", "Rural"
  sampleN: number;
  options: Record<string, number>; // option text -> percentage
}

export interface ConstituencySurveySignal {
  acNumber: number;
  questionKey: string;
  topResponse: string;
  topResponsePct: number;
  secondResponse: string;
  secondResponsePct: number;
  confidenceLow: number;
  confidenceHigh: number;
  sampleCount: number;
  provenance: 'DEMO_SYNTHETIC';
  disclaimer: 'DEMO / SYNTHETIC RESEARCH DATA — NOT AN ACTUAL FIELD INTERVIEW COUNT';
}

export const SURVEY_QUESTIONS: Record<string, SurveyQuestionMeta> = {
  Q1_PRIMARY_CONCERN: {
    questionKey: 'Q1_PRIMARY_CONCERN',
    category: 'Voter Priority',
    questionText: 'In your daily life, what is the single most pressing issue facing your family and constituency today?',
    responseOptions: [
      'Agricultural Income & MSP Guarantee',
      'Youth Employment & Local Job Creation',
      'Drug Abuse & Rehabilitation Access',
      'Groundwater Depletion & Drinking Water Purity',
      'Healthcare Access & Hospital Quality',
      'Inflation & Household Electricity Costs',
      'Other / Can not say'
    ],
    sampleSize: 3600,
    collectionMode: 'CATI (Computer Assisted Telephone Interviewing) Simulation',
    fieldDates: '2024-03-01 to 2024-03-22',
    samplingMethod: 'Multi-stage Stratified Random Probability Sample (Proportional to District Electorate)',
    marginOfError: '±2.1% at 95% Confidence Interval',
    provenance: 'DEMO_SYNTHETIC'
  },
  Q2_GOVERNANCE_SATISFACTION: {
    questionKey: 'Q2_GOVERNANCE_SATISFACTION',
    category: 'Institutional Performance',
    questionText: 'How satisfied are you with the delivery of basic civic and governance services in your constituency over the last 2 years?',
    responseOptions: [
      'Very Satisfied',
      'Somewhat Satisfied',
      'Somewhat Dissatisfied',
      'Very Dissatisfied',
      'No Opinion'
    ],
    sampleSize: 3600,
    collectionMode: 'CATI (Computer Assisted Telephone Interviewing) Simulation',
    fieldDates: '2024-03-01 to 2024-03-22',
    samplingMethod: 'Multi-stage Stratified Random Probability Sample (Proportional to District Electorate)',
    marginOfError: '±2.1% at 95% Confidence Interval',
    provenance: 'DEMO_SYNTHETIC'
  },
  Q3_AAM_AADMI_CLINICS: {
    questionKey: 'Q3_AAM_AADMI_CLINICS',
    category: 'Public Welfare Delivery',
    questionText: 'Have you or anyone in your household accessed medical consultation or medicines at the neighborhood Aam Aadmi Clinic?',
    responseOptions: [
      'Yes, satisfactory service received',
      'Yes, but faced medicine/test shortages',
      'No, prefer private doctor/chemist',
      'No clinic nearby / Never visited'
    ],
    sampleSize: 3600,
    collectionMode: 'CATI (Computer Assisted Telephone Interviewing) Simulation',
    fieldDates: '2024-03-01 to 2024-03-22',
    samplingMethod: 'Multi-stage Stratified Random Probability Sample (Proportional to District Electorate)',
    marginOfError: '±2.1% at 95% Confidence Interval',
    provenance: 'DEMO_SYNTHETIC'
  }
};

export const CROSS_TABS_Q1: SurveyCrossTabBreakdown[] = [
  // By Region
  {
    category: 'Region',
    segment: 'Malwa (N=2,120)',
    sampleN: 2120,
    options: {
      'Agricultural Income & MSP Guarantee': 41.2,
      'Youth Employment & Local Job Creation': 23.4,
      'Drug Abuse & Rehabilitation Access': 15.6,
      'Groundwater Depletion & Drinking Water Purity': 10.8,
      'Healthcare Access & Hospital Quality': 5.2,
      'Other / Can not say': 3.8
    }
  },
  {
    category: 'Region',
    segment: 'Doaba (N=710)',
    sampleN: 710,
    options: {
      'Youth Employment & Local Job Creation': 34.8,
      'Drug Abuse & Rehabilitation Access': 22.1,
      'Agricultural Income & MSP Guarantee': 18.5,
      'Groundwater Depletion & Drinking Water Purity': 12.4,
      'Healthcare Access & Hospital Quality': 7.6,
      'Other / Can not say': 4.6
    }
  },
  {
    category: 'Region',
    segment: 'Majha (N=770)',
    sampleN: 770,
    options: {
      'Drug Abuse & Rehabilitation Access': 32.5,
      'Agricultural Income & MSP Guarantee': 26.8,
      'Youth Employment & Local Job Creation': 21.2,
      'Groundwater Depletion & Drinking Water Purity': 9.4,
      'Healthcare Access & Hospital Quality': 6.1,
      'Other / Can not say': 4.0
    }
  },
  // By Locality
  {
    category: 'Locality',
    segment: 'Rural (N=2,250)',
    sampleN: 2250,
    options: {
      'Agricultural Income & MSP Guarantee': 44.8,
      'Drug Abuse & Rehabilitation Access': 21.0,
      'Youth Employment & Local Job Creation': 18.6,
      'Groundwater Depletion & Drinking Water Purity': 9.8,
      'Healthcare Access & Hospital Quality': 3.8,
      'Other / Can not say': 2.0
    }
  },
  {
    category: 'Locality',
    segment: 'Urban (N=1,350)',
    sampleN: 1350,
    options: {
      'Youth Employment & Local Job Creation': 36.4,
      'Inflation & Household Electricity Costs': 24.2,
      'Drug Abuse & Rehabilitation Access': 16.8,
      'Healthcare Access & Hospital Quality': 12.4,
      'Agricultural Income & MSP Guarantee': 6.2,
      'Other / Can not say': 4.0
    }
  }
];

export function getConstituencySurveySignals(acNumber: number, regionCode: 'MAJHA' | 'DOABA' | 'MALWA'): ConstituencySurveySignal[] {
  const isUrban = [15, 16, 17, 18, 19, 34, 35, 36, 37, 61, 62, 63, 64, 65, 66, 93, 115].includes(acNumber);
  
  let topIssue = 'Agricultural Income & MSP Guarantee';
  let topPct = 38.5;
  let secondIssue = 'Youth Employment & Local Job Creation';
  let secondPct = 24.0;

  if (isUrban) {
    topIssue = 'Youth Employment & Local Job Creation';
    topPct = 37.2;
    secondIssue = 'Inflation & Household Electricity Costs';
    secondPct = 23.5;
  } else if (regionCode === 'MAJHA') {
    topIssue = 'Drug Abuse & Rehabilitation Access';
    topPct = 33.4;
    secondIssue = 'Agricultural Income & MSP Guarantee';
    secondPct = 28.1;
  } else if (regionCode === 'DOABA') {
    topIssue = 'Youth Employment & Local Job Creation';
    topPct = 35.0;
    secondIssue = 'Drug Abuse & Rehabilitation Access';
    secondPct = 22.8;
  }

  return [
    {
      acNumber,
      questionKey: 'Q1_PRIMARY_CONCERN',
      topResponse: topIssue,
      topResponsePct: topPct,
      secondResponse: secondIssue,
      secondResponsePct: secondPct,
      confidenceLow: parseFloat((topPct - 3.2).toFixed(1)),
      confidenceHigh: parseFloat((topPct + 3.2).toFixed(1)),
      sampleCount: 32 + (acNumber % 15),
      provenance: 'DEMO_SYNTHETIC',
      disclaimer: 'DEMO / SYNTHETIC RESEARCH DATA — NOT AN ACTUAL FIELD INTERVIEW COUNT'
    },
    {
      acNumber,
      questionKey: 'Q3_AAM_AADMI_CLINICS',
      topResponse: 'Yes, satisfactory service received',
      topResponsePct: 54.2,
      secondResponse: 'No clinic nearby / Never visited',
      secondResponsePct: 22.6,
      confidenceLow: 49.8,
      confidenceHigh: 58.6,
      sampleCount: 32 + (acNumber % 15),
      provenance: 'DEMO_SYNTHETIC',
      disclaimer: 'DEMO / SYNTHETIC RESEARCH DATA — NOT AN ACTUAL FIELD INTERVIEW COUNT'
    }
  ];
}
