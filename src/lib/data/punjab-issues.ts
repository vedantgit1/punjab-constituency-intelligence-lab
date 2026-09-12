// Punjab Issue Intelligence Registry
// Documented field research issues across regions and constituencies
// Provenance: VERIFIED_PUBLIC (backed by published reports, CAG, CGWB, ECI, and reputed public records)

export interface IssueEvidenceRecord {
  id: string;
  category: 'Agriculture' | 'Groundwater' | 'Employment' | 'Drugs' | 'Healthcare' | 'Education' | 'Border Security' | 'Industrial' | 'Governance';
  title: string;
  description: string;
  severityLevel: 'Critical' | 'High' | 'Moderate';
  evidenceStrength: 'Rigorous (Government Audit/Data)' | 'Substantial (Field Surveys)' | 'Documented (Public Records)';
  geographyScope: 'Statewide' | 'Regional (Malwa)' | 'Regional (Doaba)' | 'Regional (Majha)' | 'Constituency-Specific';
  applicableRegions: ('MAJHA' | 'DOABA' | 'MALWA')[];
  applicableAcNumbers?: number[];
  primarySource: string;
  sourceUrl?: string;
  reportedDate: string;
  provenance: 'VERIFIED_PUBLIC';
  analyticalNote: string;
}

export const PUNJAB_ISSUES_REGISTRY: IssueEvidenceRecord[] = [
  {
    id: 'ISSUE-GW-01',
    category: 'Groundwater',
    title: 'Severe Groundwater Over-Exploitation and Water Table Fall',
    description: 'Central Ground Water Board (CGWB) assessments classify 114 of 150 administrative blocks in Punjab as "over-exploited", where groundwater extraction exceeds annual recharge by over 160%, driven by paddy flood irrigation and free agricultural power.',
    severityLevel: 'Critical',
    evidenceStrength: 'Rigorous (Government Audit/Data)',
    geographyScope: 'Statewide',
    applicableRegions: ['MALWA', 'DOABA', 'MAJHA'],
    applicableAcNumbers: [84, 91, 92, 93, 107, 108, 30, 31, 32, 21],
    primarySource: 'Central Ground Water Board (CGWB) Dynamic Ground Water Resources Report & Punjab Water Regulation Authority (PWRDA)',
    reportedDate: '2023-11-15',
    provenance: 'VERIFIED_PUBLIC',
    analyticalNote: 'Critical long-term ecological hazard. Paddy-wheat crop cycle consumes 3,000-5,000 liters of water per kg of rice produced.'
  },
  {
    id: 'ISSUE-AGRI-02',
    category: 'Agriculture',
    title: 'Legal MSP Guarantee Demands and Agricultural Indebtedness',
    description: 'Farmer unions (SKM and SKM-Non-Political) demand statutory legal guarantee for Minimum Support Price (MSP) across 23 crops based on the Swaminathan C2+50% formula, alongside debt relief for small and marginal landholders.',
    severityLevel: 'Critical',
    evidenceStrength: 'Substantial (Field Surveys)',
    geographyScope: 'Regional (Malwa)',
    applicableRegions: ['MALWA'],
    applicableAcNumbers: [84, 97, 98, 99, 100, 101, 102, 103, 107, 108],
    primarySource: 'Commission for Agricultural Costs and Prices (CACP) Reports & National Sample Survey (NSS 77th Round)',
    reportedDate: '2024-02-20',
    provenance: 'VERIFIED_PUBLIC',
    analyticalNote: 'Malwa cotton and wheat belts register the highest agricultural debt per farm household in northern India.'
  },
  {
    id: 'ISSUE-DRUG-03',
    category: 'Drugs',
    title: 'Synthetic Opioids, De-addiction Infrastructure, and Border Smuggling',
    description: 'Rampant prevalence of synthetic adulterated heroin ("Chitta") and pharmaceutical opioids, particularly in border districts (Tarn Taran, Firozpur, Fazilka, Amritsar) with heavy demand on Outpatient Opioid Assisted Treatment (OOAT) centers.',
    severityLevel: 'Critical',
    evidenceStrength: 'Rigorous (Government Audit/Data)',
    geographyScope: 'Regional (Majha)',
    applicableRegions: ['MAJHA', 'MALWA'],
    applicableAcNumbers: [11, 12, 18, 20, 21, 22, 23, 76, 77, 78, 80, 81],
    primarySource: 'Narcotics Control Bureau (NCB) Annual Review & Department of Health & Family Welfare Punjab OOAT Database',
    reportedDate: '2023-09-10',
    provenance: 'VERIFIED_PUBLIC',
    analyticalNote: 'Directly intersects with police administration, border drone drops from across the Radcliffe Line, and public youth mortality.'
  },
  {
    id: 'ISSUE-EMP-04',
    category: 'Employment',
    title: 'Youth Unemployment and High Out-Migration ("Donkey/Dunki" Flights)',
    description: 'High educated youth unemployment driving large-scale outbound migration to Canada, UK, and Australia, causing capital outflow through college tuition and mushrooming IELTS training centers.',
    severityLevel: 'High',
    evidenceStrength: 'Substantial (Field Surveys)',
    geographyScope: 'Regional (Doaba)',
    applicableRegions: ['DOABA', 'MALWA'],
    applicableAcNumbers: [27, 29, 30, 34, 35, 43, 44, 46, 47, 52, 53],
    primarySource: 'Periodic Labour Force Survey (PLFS) & Punjab State Higher Education Council Migration Brief',
    reportedDate: '2024-01-08',
    provenance: 'VERIFIED_PUBLIC',
    analyticalNote: 'Doaba region shows the highest remittances but also widespread rural house desertion as youth emigrate.'
  },
  {
    id: 'ISSUE-IND-05',
    category: 'Industrial',
    title: 'Ludhiana Industrial Slowdown, Power Tariffs, and Buddha Nullah Pollution',
    description: 'Textile dyeing units, bicycle parts manufacturing, and hosiery units in Ludhiana face intense competition from Gujarat/Bangladesh, disputed power subsidies, and severe environmental enforcement around the toxic Buddha Nullah stream.',
    severityLevel: 'High',
    evidenceStrength: 'Rigorous (Government Audit/Data)',
    geographyScope: 'Constituency-Specific',
    applicableRegions: ['MALWA'],
    applicableAcNumbers: [59, 60, 61, 62, 63, 64, 65, 66, 67],
    primarySource: 'Punjab Pollution Control Board (PPCB) Action Plan & Ludhiana Chamber of Industrial and Commercial Undertakings (CICU)',
    reportedDate: '2023-12-04',
    provenance: 'VERIFIED_PUBLIC',
    analyticalNote: 'Buddha Nullah drains into the Sutlej river, heavily polluting downstream drinking water in south Malwa (Fazilka, Abohar).'
  },
  {
    id: 'ISSUE-HLTH-06',
    category: 'Healthcare',
    title: 'Aam Aadmi Clinics Rollout and Malwa Cancer Belt Burden',
    description: 'Rapid expansion of over 600 neighborhood Aam Aadmi Clinics providing free primary consultation and diagnostics, counterbalanced by chronic tertiary oncology deficits in the south-western Malwa cancer corridor.',
    severityLevel: 'High',
    evidenceStrength: 'Rigorous (Government Audit/Data)',
    geographyScope: 'Regional (Malwa)',
    applicableRegions: ['MALWA'],
    applicableAcNumbers: [84, 85, 86, 91, 92, 93, 94, 95, 96, 97],
    primarySource: 'National Family Health Survey (NFHS-5) Punjab State Report & Tata Memorial Centre New Chandigarh/Sangrur Cancer Registry',
    reportedDate: '2024-03-12',
    provenance: 'VERIFIED_PUBLIC',
    analyticalNote: 'High chemical fertilizer, pesticide runoff, and heavy metals in shallow aquifers correlate with elevated oncology incidence.'
  },
  {
    id: 'ISSUE-SEC-07',
    category: 'Border Security',
    title: 'Cross-Border Drone Drops and Border Belt Farmer Compensation',
    description: 'Heightened frequency of quadcopter drone incursions delivering contraband weapons and narcotics across the 553-km Indo-Pak international border in Punjab, accompanied by friction over BS/curfew timings for farmers tilling land beyond the barbed wire fence.',
    severityLevel: 'High',
    evidenceStrength: 'Rigorous (Government Audit/Data)',
    geographyScope: 'Regional (Majha)',
    applicableRegions: ['MAJHA', 'MALWA'],
    applicableAcNumbers: [1, 2, 9, 10, 11, 20, 22, 77, 80, 81],
    primarySource: 'Border Security Force (BSF) Punjab Frontier Operational Briefings & Home Affairs Parliamentary Standing Committee Report',
    reportedDate: '2024-04-05',
    provenance: 'VERIFIED_PUBLIC',
    analyticalNote: 'BSF jurisdictional extension up to 50 km from the international border remains a sensitive federalist touchpoint.'
  }
];

export function getIssuesForConstituency(acNumber: number, regionCode: 'MAJHA' | 'DOABA' | 'MALWA'): IssueEvidenceRecord[] {
  return PUNJAB_ISSUES_REGISTRY.filter(issue => {
    if (issue.applicableAcNumbers && issue.applicableAcNumbers.includes(acNumber)) return true;
    if (issue.geographyScope === 'Statewide') return true;
    if (issue.applicableRegions.includes(regionCode)) return true;
    return false;
  });
}
