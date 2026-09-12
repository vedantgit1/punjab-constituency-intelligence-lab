// Punjab Geographic and Delimitation Master Registry
// 117 Assembly Constituencies, 23 Districts, 13 Parliamentary Constituencies, 3 Socio-Political Regions

export interface RegionInfo {
  code: 'MAJHA' | 'DOABA' | 'MALWA';
  name: string;
  panjabiName: string;
  totalSeats: number;
  description: string;
  dominantIssues: string[];
}

export interface DistrictInfo {
  code: string;
  name: string;
  regionCode: 'MAJHA' | 'DOABA' | 'MALWA';
  headquarters: string;
  acCount: number;
}

export interface ParliamentaryConstituencyInfo {
  pcNumber: number;
  name: string;
  reservedCategory: 'GEN' | 'SC';
  acNumbers: number[];
}

export interface AssemblyConstituencyGeo {
  acNumber: number;
  name: string;
  slug: string;
  reservedCategory: 'GEN' | 'SC';
  districtCode: string;
  regionCode: 'MAJHA' | 'DOABA' | 'MALWA';
  pcNumber: number;
  lat: number;
  lng: number;
  // Normalized 2D coordinates (0-1000 scale) for high-performance canvas/SVG cartography
  mapX: number;
  mapY: number;
}

export const PUNJAB_REGIONS: Record<string, RegionInfo> = {
  MAJHA: {
    code: 'MAJHA',
    name: 'Majha',
    panjabiName: 'ਮਾਝਾ',
    totalSeats: 25,
    description: 'Borderland region north of the Beas river, comprising Amritsar, Gurdaspur, Tarn Taran, and Pathankot. Historically politically pivotal, agrarian and cross-border trade focus.',
    dominantIssues: ['Border security and smuggling', 'Panthic and religious heritage governance', 'Agricultural procurement & canal water access', 'Border village infrastructure']
  },
  DOABA: {
    code: 'DOABA',
    name: 'Doaba',
    panjabiName: 'ਦੁਆਬਾ',
    totalSeats: 23,
    description: 'Inter-fluvial tract between Beas and Sutlej rivers. Highest NRI diaspora density and high Scheduled Caste proportion (Ravidassia/Ad-Dharmi cultural core). Hub of light manufacturing, sports goods, and leather.',
    dominantIssues: ['NRI property protection & legal support', 'SC welfare, scholarship schemes and land rights', 'Sports goods & leather industry power tariffs', 'Groundwater table depletion']
  },
  MALWA: {
    code: 'MALWA',
    name: 'Malwa',
    panjabiName: 'ਮਾਲਵਾ',
    totalSeats: 69,
    description: 'Largest region south of the Sutlej river (nearly 60% of assembly seats). Epicenter of farmer movements, cotton belt, industrial hub (Ludhiana), and historic heart of political shifts in Punjab.',
    dominantIssues: ['Farm debt and MSP legal guarantee', 'Cancer belt healthcare & pesticide water pollution', 'Industrial power subsidies & MSME credit in Ludhiana', 'Drug de-addiction infrastructure']
  }
};

export const PUNJAB_DISTRICTS: DistrictInfo[] = [
  // Majha (4 districts)
  { code: 'ASR', name: 'Amritsar', regionCode: 'MAJHA', headquarters: 'Amritsar', acCount: 11 },
  { code: 'GSP', name: 'Gurdaspur', regionCode: 'MAJHA', headquarters: 'Gurdaspur', acCount: 7 },
  { code: 'PTK', name: 'Pathankot', regionCode: 'MAJHA', headquarters: 'Pathankot', acCount: 3 },
  { code: 'TTN', name: 'Tarn Taran', regionCode: 'MAJHA', headquarters: 'Tarn Taran Sahib', acCount: 4 },
  
  // Doaba (4 districts)
  { code: 'JAL', name: 'Jalandhar', regionCode: 'DOABA', headquarters: 'Jalandhar', acCount: 9 },
  { code: 'HSR', name: 'Hoshiarpur', regionCode: 'DOABA', headquarters: 'Hoshiarpur', acCount: 7 },
  { code: 'KPT', name: 'Kapurthala', regionCode: 'DOABA', headquarters: 'Kapurthala', acCount: 4 },
  { code: 'SBS', name: 'Shaheed Bhagat Singh Nagar', regionCode: 'DOABA', headquarters: 'Nawanshahr', acCount: 3 },
  
  // Malwa (15 districts)
  { code: 'LDH', name: 'Ludhiana', regionCode: 'MALWA', headquarters: 'Ludhiana', acCount: 14 },
  { code: 'PTL', name: 'Patiala', regionCode: 'MALWA', headquarters: 'Patiala', acCount: 8 },
  { code: 'BTI', name: 'Bathinda', regionCode: 'MALWA', headquarters: 'Bathinda', acCount: 6 },
  { code: 'SGR', name: 'Sangrur', regionCode: 'MALWA', headquarters: 'Sangrur', acCount: 5 },
  { code: 'FZP', name: 'Firozpur', regionCode: 'MALWA', headquarters: 'Firozpur', acCount: 4 },
  { code: 'FZK', name: 'Fazilka', regionCode: 'MALWA', headquarters: 'Fazilka', acCount: 4 },
  { code: 'MNS', name: 'Mansa', regionCode: 'MALWA', headquarters: 'Mansa', acCount: 3 },
  { code: 'MGA', name: 'Moga', regionCode: 'MALWA', headquarters: 'Moga', acCount: 4 },
  { code: 'MKS', name: 'Sri Muktsar Sahib', regionCode: 'MALWA', headquarters: 'Sri Muktsar Sahib', acCount: 4 },
  { code: 'BNL', name: 'Barnala', regionCode: 'MALWA', headquarters: 'Barnala', acCount: 3 },
  { code: 'FDK', name: 'Faridkot', regionCode: 'MALWA', headquarters: 'Faridkot', acCount: 3 },
  { code: 'FGS', name: 'Fatehgarh Sahib', regionCode: 'MALWA', headquarters: 'Fatehgarh Sahib', acCount: 3 },
  { code: 'SAS', name: 'SAS Nagar (Mohali)', regionCode: 'MALWA', headquarters: 'Mohali', acCount: 3 },
  { code: 'RPN', name: 'Rupnagar', regionCode: 'MALWA', headquarters: 'Rupnagar', acCount: 3 },
  { code: 'MLK', name: 'Malerkotla', regionCode: 'MALWA', headquarters: 'Malerkotla', acCount: 2 }
];

export const PARLIAMENTARY_CONSTITUENCIES: ParliamentaryConstituencyInfo[] = [
  { pcNumber: 1, name: 'Gurdaspur', reservedCategory: 'GEN', acNumbers: [1, 2, 3, 4, 5, 6, 7, 9, 10] },
  { pcNumber: 2, name: 'Amritsar', reservedCategory: 'GEN', acNumbers: [11, 12, 13, 15, 16, 17, 18, 19, 20] },
  { pcNumber: 3, name: 'Khadoor Sahib', reservedCategory: 'GEN', acNumbers: [14, 21, 22, 23, 24, 25, 31, 32, 38] },
  { pcNumber: 4, name: 'Jalandhar', reservedCategory: 'SC', acNumbers: [30, 33, 34, 35, 36, 37, 39, 40, 41] },
  { pcNumber: 5, name: 'Hoshiarpur', reservedCategory: 'SC', acNumbers: [8, 26, 27, 28, 29, 42, 43, 44, 45] },
  { pcNumber: 6, name: 'Anandpur Sahib', reservedCategory: 'GEN', acNumbers: [46, 47, 48, 49, 50, 51, 52, 53, 54] },
  { pcNumber: 7, name: 'Ludhiana', reservedCategory: 'GEN', acNumbers: [59, 60, 61, 62, 63, 64, 65, 66, 67] },
  { pcNumber: 8, name: 'Fatehgarh Sahib', reservedCategory: 'SC', acNumbers: [55, 56, 57, 58, 68, 69, 70, 71, 72] },
  { pcNumber: 9, name: 'Faridkot', reservedCategory: 'SC', acNumbers: [73, 74, 75, 76, 77, 78, 87, 88, 89] },
  { pcNumber: 10, name: 'Firozpur', reservedCategory: 'GEN', acNumbers: [79, 80, 81, 82, 83, 84, 85, 86, 90] },
  { pcNumber: 11, name: 'Bathinda', reservedCategory: 'GEN', acNumbers: [91, 92, 93, 94, 95, 96, 97, 98, 108] },
  { pcNumber: 12, name: 'Sangrur', reservedCategory: 'GEN', acNumbers: [99, 100, 101, 102, 103, 104, 105, 106, 107] },
  { pcNumber: 13, name: 'Patiala', reservedCategory: 'GEN', acNumbers: [109, 110, 111, 112, 113, 114, 115, 116, 117] }
];

// All 117 Official Assembly Constituencies of Punjab with exact geographical alignment
export const ALL_117_CONSTITUENCIES: AssemblyConstituencyGeo[] = [
  // Gurdaspur & Pathankot (Majha)
  { acNumber: 1, name: 'Sujanpur', slug: 'sujanpur', reservedCategory: 'GEN', districtCode: 'PTK', regionCode: 'MAJHA', pcNumber: 1, lat: 32.32, lng: 75.62, mapX: 610, mapY: 90 },
  { acNumber: 2, name: 'Bhoa', slug: 'bhoa', reservedCategory: 'SC', districtCode: 'PTK', regionCode: 'MAJHA', pcNumber: 1, lat: 32.22, lng: 75.52, mapX: 580, mapY: 115 },
  { acNumber: 3, name: 'Pathankot', slug: 'pathankot', reservedCategory: 'GEN', districtCode: 'PTK', regionCode: 'MAJHA', pcNumber: 1, lat: 32.27, lng: 75.65, mapX: 625, mapY: 105 },
  { acNumber: 4, name: 'Gurdaspur', slug: 'gurdaspur', reservedCategory: 'GEN', districtCode: 'GSP', regionCode: 'MAJHA', pcNumber: 1, lat: 32.04, lng: 75.40, mapX: 540, mapY: 150 },
  { acNumber: 5, name: 'Dina Nagar', slug: 'dina-nagar', reservedCategory: 'SC', districtCode: 'GSP', regionCode: 'MAJHA', pcNumber: 1, lat: 32.13, lng: 75.46, mapX: 560, mapY: 135 },
  { acNumber: 6, name: 'Qadian', slug: 'qadian', reservedCategory: 'GEN', districtCode: 'GSP', regionCode: 'MAJHA', pcNumber: 1, lat: 31.82, lng: 75.39, mapX: 535, mapY: 190 },
  { acNumber: 7, name: 'Batala', slug: 'batala', reservedCategory: 'GEN', districtCode: 'GSP', regionCode: 'MAJHA', pcNumber: 1, lat: 31.82, lng: 75.20, mapX: 490, mapY: 195 },
  { acNumber: 8, name: 'Sri Hargobindpur', slug: 'sri-hargobindpur', reservedCategory: 'SC', districtCode: 'GSP', regionCode: 'MAJHA', pcNumber: 5, lat: 31.69, lng: 75.49, mapX: 550, mapY: 215 },
  { acNumber: 9, name: 'Fatehgarh Churian', slug: 'fatehgarh-churian', reservedCategory: 'GEN', districtCode: 'GSP', regionCode: 'MAJHA', pcNumber: 1, lat: 31.86, lng: 75.03, mapX: 460, mapY: 185 },
  { acNumber: 10, name: 'Dera Baba Nanak', slug: 'dera-baba-nanak', reservedCategory: 'GEN', districtCode: 'GSP', regionCode: 'MAJHA', pcNumber: 1, lat: 32.03, lng: 75.03, mapX: 470, mapY: 155 },

  // Amritsar (Majha)
  { acNumber: 11, name: 'Ajnala', slug: 'ajnala', reservedCategory: 'GEN', districtCode: 'ASR', regionCode: 'MAJHA', pcNumber: 2, lat: 31.84, lng: 74.76, mapX: 405, mapY: 190 },
  { acNumber: 12, name: 'Raja Sansi', slug: 'raja-sansi', reservedCategory: 'GEN', districtCode: 'ASR', regionCode: 'MAJHA', pcNumber: 2, lat: 31.71, lng: 74.80, mapX: 410, mapY: 215 },
  { acNumber: 13, name: 'Majitha', slug: 'majitha', reservedCategory: 'GEN', districtCode: 'ASR', regionCode: 'MAJHA', pcNumber: 2, lat: 31.76, lng: 74.96, mapX: 445, mapY: 205 },
  { acNumber: 14, name: 'Jandiala', slug: 'jandiala', reservedCategory: 'SC', districtCode: 'ASR', regionCode: 'MAJHA', pcNumber: 3, lat: 31.56, lng: 75.02, mapX: 460, mapY: 245 },
  { acNumber: 15, name: 'Amritsar North', slug: 'amritsar-north', reservedCategory: 'GEN', districtCode: 'ASR', regionCode: 'MAJHA', pcNumber: 2, lat: 31.66, lng: 74.87, mapX: 430, mapY: 225 },
  { acNumber: 16, name: 'Amritsar West', slug: 'amritsar-west', reservedCategory: 'SC', districtCode: 'ASR', regionCode: 'MAJHA', pcNumber: 2, lat: 31.63, lng: 74.83, mapX: 420, mapY: 232 },
  { acNumber: 17, name: 'Amritsar Central', slug: 'amritsar-central', reservedCategory: 'GEN', districtCode: 'ASR', regionCode: 'MAJHA', pcNumber: 2, lat: 31.62, lng: 74.87, mapX: 430, mapY: 235 },
  { acNumber: 18, name: 'Amritsar East', slug: 'amritsar-east', reservedCategory: 'GEN', districtCode: 'ASR', regionCode: 'MAJHA', pcNumber: 2, lat: 31.62, lng: 74.91, mapX: 440, mapY: 235 },
  { acNumber: 19, name: 'Amritsar South', slug: 'amritsar-south', reservedCategory: 'GEN', districtCode: 'ASR', regionCode: 'MAJHA', pcNumber: 2, lat: 31.59, lng: 74.88, mapX: 432, mapY: 242 },
  { acNumber: 20, name: 'Attari', slug: 'attari', reservedCategory: 'SC', districtCode: 'ASR', regionCode: 'MAJHA', pcNumber: 2, lat: 31.60, lng: 74.60, mapX: 375, mapY: 240 },

  // Tarn Taran (Majha)
  { acNumber: 21, name: 'Tarn Taran', slug: 'tarn-taran', reservedCategory: 'GEN', districtCode: 'TTN', regionCode: 'MAJHA', pcNumber: 3, lat: 31.45, lng: 74.93, mapX: 440, mapY: 270 },
  { acNumber: 22, name: 'Khemkaran', slug: 'khemkaran', reservedCategory: 'GEN', districtCode: 'TTN', regionCode: 'MAJHA', pcNumber: 3, lat: 31.15, lng: 74.56, mapX: 365, mapY: 330 },
  { acNumber: 23, name: 'Patti', slug: 'patti', reservedCategory: 'GEN', districtCode: 'TTN', regionCode: 'MAJHA', pcNumber: 3, lat: 31.28, lng: 74.86, mapX: 425, mapY: 305 },
  { acNumber: 24, name: 'Khadoor Sahib', slug: 'khadoor-sahib', reservedCategory: 'GEN', districtCode: 'TTN', regionCode: 'MAJHA', pcNumber: 3, lat: 31.42, lng: 75.10, mapX: 475, mapY: 275 },
  { acNumber: 25, name: 'Baba Bakala', slug: 'baba-bakala', reservedCategory: 'SC', districtCode: 'ASR', regionCode: 'MAJHA', pcNumber: 3, lat: 31.55, lng: 75.26, mapX: 505, mapY: 250 },

  // Hoshiarpur (Doaba)
  { acNumber: 26, name: 'Bholath', slug: 'bholath', reservedCategory: 'GEN', districtCode: 'KPT', regionCode: 'DOABA', pcNumber: 5, lat: 31.53, lng: 75.52, mapX: 555, mapY: 252 },
  { acNumber: 27, name: 'Kapurthala', slug: 'kapurthala', reservedCategory: 'GEN', districtCode: 'KPT', regionCode: 'DOABA', pcNumber: 5, lat: 31.38, lng: 75.38, mapX: 530, mapY: 285 },
  { acNumber: 28, name: 'Sultanpur Lodhi', slug: 'sultanpur-lodhi', reservedCategory: 'GEN', districtCode: 'KPT', regionCode: 'DOABA', pcNumber: 5, lat: 31.21, lng: 75.20, mapX: 495, mapY: 320 },
  { acNumber: 29, name: 'Phagwara', slug: 'phagwara', reservedCategory: 'SC', districtCode: 'KPT', regionCode: 'DOABA', pcNumber: 5, lat: 31.22, lng: 75.77, mapX: 610, mapY: 320 },

  // Jalandhar (Doaba)
  { acNumber: 30, name: 'Phillaur', slug: 'phillaur', reservedCategory: 'SC', districtCode: 'JAL', regionCode: 'DOABA', pcNumber: 4, lat: 31.02, lng: 75.79, mapX: 615, mapY: 360 },
  { acNumber: 31, name: 'Nakodar', slug: 'nakodar', reservedCategory: 'GEN', districtCode: 'JAL', regionCode: 'DOABA', pcNumber: 3, lat: 31.13, lng: 75.48, mapX: 550, mapY: 338 },
  { acNumber: 32, name: 'Shahkot', slug: 'shahkot', reservedCategory: 'GEN', districtCode: 'JAL', regionCode: 'DOABA', pcNumber: 3, lat: 31.08, lng: 75.34, mapX: 520, mapY: 348 },
  { acNumber: 33, name: 'Kartarpur', slug: 'kartarpur', reservedCategory: 'SC', districtCode: 'JAL', regionCode: 'DOABA', pcNumber: 4, lat: 31.44, lng: 75.50, mapX: 555, mapY: 272 },
  { acNumber: 34, name: 'Jalandhar West', slug: 'jalandhar-west', reservedCategory: 'SC', districtCode: 'JAL', regionCode: 'DOABA', pcNumber: 4, lat: 31.32, lng: 75.55, mapX: 565, mapY: 298 },
  { acNumber: 35, name: 'Jalandhar Central', slug: 'jalandhar-central', reservedCategory: 'GEN', districtCode: 'JAL', regionCode: 'DOABA', pcNumber: 4, lat: 31.32, lng: 75.58, mapX: 572, mapY: 298 },
  { acNumber: 36, name: 'Jalandhar North', slug: 'jalandhar-north', reservedCategory: 'GEN', districtCode: 'JAL', regionCode: 'DOABA', pcNumber: 4, lat: 31.35, lng: 75.58, mapX: 572, mapY: 292 },
  { acNumber: 37, name: 'Jalandhar Cantt.', slug: 'jalandhar-cantt', reservedCategory: 'GEN', districtCode: 'JAL', regionCode: 'DOABA', pcNumber: 4, lat: 31.28, lng: 75.62, mapX: 580, mapY: 305 },
  { acNumber: 38, name: 'Adampur', slug: 'adampur', reservedCategory: 'SC', districtCode: 'JAL', regionCode: 'DOABA', pcNumber: 3, lat: 31.43, lng: 75.72, mapX: 600, mapY: 275 },

  // Hoshiarpur & Mukerian (Doaba)
  { acNumber: 39, name: 'Mukerian', slug: 'mukerian', reservedCategory: 'GEN', districtCode: 'HSR', regionCode: 'DOABA', pcNumber: 4, lat: 31.95, lng: 75.62, mapX: 580, mapY: 165 },
  { acNumber: 40, name: 'Dasuya', slug: 'dasuya', reservedCategory: 'GEN', districtCode: 'HSR', regionCode: 'DOABA', pcNumber: 4, lat: 31.82, lng: 75.66, mapX: 590, mapY: 195 },
  { acNumber: 41, name: 'Urmar', slug: 'urmar', reservedCategory: 'GEN', districtCode: 'HSR', regionCode: 'DOABA', pcNumber: 4, lat: 31.68, lng: 75.65, mapX: 585, mapY: 220 },
  { acNumber: 42, name: 'Sham Chaurasi', slug: 'sham-chaurasi', reservedCategory: 'SC', districtCode: 'HSR', regionCode: 'DOABA', pcNumber: 5, lat: 31.52, lng: 75.78, mapX: 615, mapY: 255 },
  { acNumber: 43, name: 'Hoshiarpur', slug: 'hoshiarpur', reservedCategory: 'GEN', districtCode: 'HSR', regionCode: 'DOABA', pcNumber: 5, lat: 31.53, lng: 75.92, mapX: 640, mapY: 252 },
  { acNumber: 44, name: 'Chabbewal', slug: 'chabbewal', reservedCategory: 'SC', districtCode: 'HSR', regionCode: 'DOABA', pcNumber: 5, lat: 31.42, lng: 75.99, mapX: 655, mapY: 278 },
  { acNumber: 45, name: 'Garhshankar', slug: 'garhshankar', reservedCategory: 'GEN', districtCode: 'HSR', regionCode: 'DOABA', pcNumber: 5, lat: 31.22, lng: 76.15, mapX: 685, mapY: 318 },

  // SBS Nagar (Nawanshahr) & Rupnagar (Doaba/Malwa border)
  { acNumber: 46, name: 'Banga', slug: 'banga', reservedCategory: 'SC', districtCode: 'SBS', regionCode: 'DOABA', pcNumber: 6, lat: 31.18, lng: 75.99, mapX: 655, mapY: 328 },
  { acNumber: 47, name: 'Nawanshahr', slug: 'nawanshahr', reservedCategory: 'GEN', districtCode: 'SBS', regionCode: 'DOABA', pcNumber: 6, lat: 31.13, lng: 76.12, mapX: 680, mapY: 338 },
  { acNumber: 48, name: 'Balachaur', slug: 'balachaur', reservedCategory: 'GEN', districtCode: 'SBS', regionCode: 'DOABA', pcNumber: 6, lat: 31.06, lng: 76.28, mapX: 710, mapY: 350 },
  { acNumber: 49, name: 'Anandpur Sahib', slug: 'anandpur-sahib', reservedCategory: 'GEN', districtCode: 'RPN', regionCode: 'MALWA', pcNumber: 6, lat: 31.24, lng: 76.50, mapX: 755, mapY: 315 },
  { acNumber: 50, name: 'Rupnagar', slug: 'rupnagar', reservedCategory: 'GEN', districtCode: 'RPN', regionCode: 'MALWA', pcNumber: 6, lat: 30.97, lng: 76.53, mapX: 760, mapY: 370 },
  { acNumber: 51, name: 'Chamkaur Sahib', slug: 'chamkaur-sahib', reservedCategory: 'SC', districtCode: 'RPN', regionCode: 'MALWA', pcNumber: 6, lat: 30.89, lng: 76.42, mapX: 740, mapY: 388 },

  // SAS Nagar (Mohali) (Malwa)
  { acNumber: 52, name: 'Kharar', slug: 'kharar', reservedCategory: 'GEN', districtCode: 'SAS', regionCode: 'MALWA', pcNumber: 6, lat: 30.74, lng: 76.64, mapX: 780, mapY: 418 },
  { acNumber: 53, name: 'S.A.S. Nagar', slug: 'sas-nagar', reservedCategory: 'GEN', districtCode: 'SAS', regionCode: 'MALWA', pcNumber: 6, lat: 30.70, lng: 76.71, mapX: 795, mapY: 425 },
  { acNumber: 54, name: 'Dera Bassi', slug: 'dera-bassi', reservedCategory: 'GEN', districtCode: 'SAS', regionCode: 'MALWA', pcNumber: 6, lat: 30.59, lng: 76.84, mapX: 820, mapY: 450 },

  // Fatehgarh Sahib (Malwa)
  { acNumber: 55, name: 'Bassi Pathana', slug: 'bassi-pathana', reservedCategory: 'SC', districtCode: 'FGS', regionCode: 'MALWA', pcNumber: 8, lat: 30.71, lng: 76.41, mapX: 740, mapY: 425 },
  { acNumber: 56, name: 'Fatehgarh Sahib', slug: 'fatehgarh-sahib', reservedCategory: 'GEN', districtCode: 'FGS', regionCode: 'MALWA', pcNumber: 8, lat: 30.65, lng: 76.40, mapX: 738, mapY: 438 },
  { acNumber: 57, name: 'Amloh', slug: 'amloh', reservedCategory: 'GEN', districtCode: 'FGS', regionCode: 'MALWA', pcNumber: 8, lat: 30.61, lng: 76.23, mapX: 705, mapY: 445 },
  { acNumber: 58, name: 'Khanna', slug: 'khanna', reservedCategory: 'GEN', districtCode: 'LDH', regionCode: 'MALWA', pcNumber: 8, lat: 30.70, lng: 76.22, mapX: 702, mapY: 428 },

  // Ludhiana (Malwa)
  { acNumber: 59, name: 'Samrala', slug: 'samrala', reservedCategory: 'GEN', districtCode: 'LDH', regionCode: 'MALWA', pcNumber: 7, lat: 30.83, lng: 76.19, mapX: 698, mapY: 400 },
  { acNumber: 60, name: 'Sahnewal', slug: 'sahnewal', reservedCategory: 'GEN', districtCode: 'LDH', regionCode: 'MALWA', pcNumber: 7, lat: 30.84, lng: 75.98, mapX: 655, mapY: 398 },
  { acNumber: 61, name: 'Ludhiana East', slug: 'ludhiana-east', reservedCategory: 'GEN', districtCode: 'LDH', regionCode: 'MALWA', pcNumber: 7, lat: 30.91, lng: 75.89, mapX: 638, mapY: 382 },
  { acNumber: 62, name: 'Ludhiana South', slug: 'ludhiana-south', reservedCategory: 'GEN', districtCode: 'LDH', regionCode: 'MALWA', pcNumber: 7, lat: 30.87, lng: 75.85, mapX: 630, mapY: 390 },
  { acNumber: 63, name: 'Atam Nagar', slug: 'atam-nagar', reservedCategory: 'GEN', districtCode: 'LDH', regionCode: 'MALWA', pcNumber: 7, lat: 30.89, lng: 75.83, mapX: 625, mapY: 386 },
  { acNumber: 64, name: 'Ludhiana Central', slug: 'ludhiana-central', reservedCategory: 'GEN', districtCode: 'LDH', regionCode: 'MALWA', pcNumber: 7, lat: 30.90, lng: 75.85, mapX: 630, mapY: 384 },
  { acNumber: 65, name: 'Ludhiana West', slug: 'ludhiana-west', reservedCategory: 'GEN', districtCode: 'LDH', regionCode: 'MALWA', pcNumber: 7, lat: 30.91, lng: 75.81, mapX: 620, mapY: 382 },
  { acNumber: 66, name: 'Ludhiana North', slug: 'ludhiana-north', reservedCategory: 'GEN', districtCode: 'LDH', regionCode: 'MALWA', pcNumber: 7, lat: 30.93, lng: 75.84, mapX: 628, mapY: 378 },
  { acNumber: 67, name: 'Gill', slug: 'gill', reservedCategory: 'SC', districtCode: 'LDH', regionCode: 'MALWA', pcNumber: 7, lat: 30.83, lng: 75.84, mapX: 628, mapY: 400 },
  { acNumber: 68, name: 'Payal', slug: 'payal', reservedCategory: 'SC', districtCode: 'LDH', regionCode: 'MALWA', pcNumber: 8, lat: 30.72, lng: 76.05, mapX: 670, mapY: 422 },
  { acNumber: 69, name: 'Dakha', slug: 'dakha', reservedCategory: 'GEN', districtCode: 'LDH', regionCode: 'MALWA', pcNumber: 8, lat: 30.87, lng: 75.69, mapX: 598, mapY: 392 },
  { acNumber: 70, name: 'Raikot', slug: 'raikot', reservedCategory: 'SC', districtCode: 'LDH', regionCode: 'MALWA', pcNumber: 8, lat: 30.65, lng: 75.60, mapX: 580, mapY: 435 },
  { acNumber: 71, name: 'Jagraon', slug: 'jagraon', reservedCategory: 'SC', districtCode: 'LDH', regionCode: 'MALWA', pcNumber: 8, lat: 30.78, lng: 75.48, mapX: 555, mapY: 410 },

  // Moga (Malwa)
  { acNumber: 72, name: 'Nihal Singh Wala', slug: 'nihal-singh-wala', reservedCategory: 'SC', districtCode: 'MGA', regionCode: 'MALWA', pcNumber: 8, lat: 30.59, lng: 75.28, mapX: 515, mapY: 450 },
  { acNumber: 73, name: 'Bhagha Purana', slug: 'bhagha-purana', reservedCategory: 'GEN', districtCode: 'MGA', regionCode: 'MALWA', pcNumber: 9, lat: 30.68, lng: 75.08, mapX: 475, mapY: 430 },
  { acNumber: 74, name: 'Moga', slug: 'moga', reservedCategory: 'GEN', districtCode: 'MGA', regionCode: 'MALWA', pcNumber: 9, lat: 30.82, lng: 75.17, mapX: 495, mapY: 402 },
  { acNumber: 75, name: 'Dharamkot', slug: 'dharamkot', reservedCategory: 'GEN', districtCode: 'MGA', regionCode: 'MALWA', pcNumber: 9, lat: 30.95, lng: 75.23, mapX: 505, mapY: 375 },

  // Firozpur (Malwa)
  { acNumber: 76, name: 'Zira', slug: 'zira', reservedCategory: 'GEN', districtCode: 'FZP', regionCode: 'MALWA', pcNumber: 9, lat: 30.97, lng: 74.99, mapX: 458, mapY: 370 },
  { acNumber: 77, name: 'Firozpur City', slug: 'firozpur-city', reservedCategory: 'GEN', districtCode: 'FZP', regionCode: 'MALWA', pcNumber: 9, lat: 30.92, lng: 74.61, mapX: 380, mapY: 380 },
  { acNumber: 78, name: 'Firozpur Rural', slug: 'firozpur-rural', reservedCategory: 'SC', districtCode: 'FZP', regionCode: 'MALWA', pcNumber: 9, lat: 30.87, lng: 74.68, mapX: 395, mapY: 390 },
  { acNumber: 79, name: 'Guru Har Sahai', slug: 'guru-har-sahai', reservedCategory: 'GEN', districtCode: 'FZP', regionCode: 'MALWA', pcNumber: 10, lat: 30.71, lng: 74.40, mapX: 340, mapY: 425 },

  // Fazilka (Malwa)
  { acNumber: 80, name: 'Jalalabad', slug: 'jalalabad', reservedCategory: 'GEN', districtCode: 'FZK', regionCode: 'MALWA', pcNumber: 10, lat: 30.61, lng: 74.25, mapX: 310, mapY: 445 },
  { acNumber: 81, name: 'Fazilka', slug: 'fazilka', reservedCategory: 'GEN', districtCode: 'FZK', regionCode: 'MALWA', pcNumber: 10, lat: 30.40, lng: 74.03, mapX: 265, mapY: 490 },
  { acNumber: 82, name: 'Abohar', slug: 'abohar', reservedCategory: 'GEN', districtCode: 'FZK', regionCode: 'MALWA', pcNumber: 10, lat: 30.14, lng: 74.19, mapX: 300, mapY: 545 },
  { acNumber: 83, name: 'Balluana', slug: 'balluana', reservedCategory: 'SC', districtCode: 'FZK', regionCode: 'MALWA', pcNumber: 10, lat: 30.08, lng: 74.00, mapX: 260, mapY: 560 },

  // Sri Muktsar Sahib (Malwa)
  { acNumber: 84, name: 'Lambi', slug: 'lambi', reservedCategory: 'GEN', districtCode: 'MKS', regionCode: 'MALWA', pcNumber: 10, lat: 30.06, lng: 74.61, mapX: 385, mapY: 562 },
  { acNumber: 85, name: 'Gidderbaha', slug: 'gidderbaha', reservedCategory: 'GEN', districtCode: 'MKS', regionCode: 'MALWA', pcNumber: 10, lat: 30.20, lng: 74.66, mapX: 395, mapY: 532 },
  { acNumber: 86, name: 'Malout', slug: 'malout', reservedCategory: 'SC', districtCode: 'MKS', regionCode: 'MALWA', pcNumber: 10, lat: 30.19, lng: 74.49, mapX: 360, mapY: 535 },
  { acNumber: 87, name: 'Muktsar', slug: 'muktsar', reservedCategory: 'GEN', districtCode: 'MKS', regionCode: 'MALWA', pcNumber: 9, lat: 30.48, lng: 74.52, mapX: 365, mapY: 472 },

  // Faridkot (Malwa)
  { acNumber: 88, name: 'Faridkot', slug: 'faridkot', reservedCategory: 'GEN', districtCode: 'FDK', regionCode: 'MALWA', pcNumber: 9, lat: 30.67, lng: 74.75, mapX: 410, mapY: 432 },
  { acNumber: 89, name: 'Kotkapura', slug: 'kotkapura', reservedCategory: 'GEN', districtCode: 'FDK', regionCode: 'MALWA', pcNumber: 9, lat: 30.58, lng: 74.83, mapX: 425, mapY: 450 },
  { acNumber: 90, name: 'Jaitu', slug: 'jaitu', reservedCategory: 'SC', districtCode: 'FDK', regionCode: 'MALWA', pcNumber: 10, lat: 30.44, lng: 74.89, mapX: 438, mapY: 480 },

  // Bathinda (Malwa)
  { acNumber: 91, name: 'Rampura Phul', slug: 'rampura-phul', reservedCategory: 'GEN', districtCode: 'BTI', regionCode: 'MALWA', pcNumber: 11, lat: 30.27, lng: 75.24, mapX: 508, mapY: 518 },
  { acNumber: 92, name: 'Bhucho Mandi', slug: 'bhucho-mandi', reservedCategory: 'SC', districtCode: 'BTI', regionCode: 'MALWA', pcNumber: 11, lat: 30.26, lng: 75.05, mapX: 470, mapY: 520 },
  { acNumber: 93, name: 'Bathinda Urban', slug: 'bathinda-urban', reservedCategory: 'GEN', districtCode: 'BTI', regionCode: 'MALWA', pcNumber: 11, lat: 30.21, lng: 74.95, mapX: 450, mapY: 530 },
  { acNumber: 94, name: 'Bathinda Rural', slug: 'bathinda-rural', reservedCategory: 'SC', districtCode: 'BTI', regionCode: 'MALWA', pcNumber: 11, lat: 30.15, lng: 74.92, mapX: 445, mapY: 545 },
  { acNumber: 95, name: 'Talwandi Sabo', slug: 'talwandi-sabo', reservedCategory: 'GEN', districtCode: 'BTI', regionCode: 'MALWA', pcNumber: 11, lat: 29.98, lng: 75.09, mapX: 480, mapY: 578 },
  { acNumber: 96, name: 'Maur', slug: 'maur', reservedCategory: 'GEN', districtCode: 'BTI', regionCode: 'MALWA', pcNumber: 11, lat: 30.08, lng: 75.24, mapX: 510, mapY: 558 },

  // Mansa (Malwa)
  { acNumber: 97, name: 'Sardulgarh', slug: 'sardulgarh', reservedCategory: 'GEN', districtCode: 'MNS', regionCode: 'MALWA', pcNumber: 11, lat: 29.70, lng: 75.25, mapX: 510, mapY: 635 },
  { acNumber: 98, name: 'Budhlada', slug: 'budhlada', reservedCategory: 'SC', districtCode: 'MNS', regionCode: 'MALWA', pcNumber: 11, lat: 29.93, lng: 75.56, mapX: 572, mapY: 590 },
  { acNumber: 99, name: 'Mansa', slug: 'mansa', reservedCategory: 'GEN', districtCode: 'MNS', regionCode: 'MALWA', pcNumber: 12, lat: 29.99, lng: 75.39, mapX: 540, mapY: 575 },

  // Sangrur, Barnala, Malerkotla (Malwa)
  { acNumber: 100, name: 'Dirba', slug: 'dirba', reservedCategory: 'SC', districtCode: 'SGR', regionCode: 'MALWA', pcNumber: 12, lat: 30.07, lng: 75.99, mapX: 658, mapY: 560 },
  { acNumber: 101, name: 'Sunam', slug: 'sunam', reservedCategory: 'GEN', districtCode: 'SGR', regionCode: 'MALWA', pcNumber: 12, lat: 30.13, lng: 75.80, mapX: 620, mapY: 548 },
  { acNumber: 102, name: 'Bhadaur', slug: 'bhadaur', reservedCategory: 'SC', districtCode: 'BNL', regionCode: 'MALWA', pcNumber: 12, lat: 30.48, lng: 75.32, mapX: 525, mapY: 475 },
  { acNumber: 103, name: 'Barnala', slug: 'barnala', reservedCategory: 'GEN', districtCode: 'BNL', regionCode: 'MALWA', pcNumber: 12, lat: 30.38, lng: 75.55, mapX: 570, mapY: 495 },
  { acNumber: 104, name: 'Mehal Kalan', slug: 'mehal-kalan', reservedCategory: 'SC', districtCode: 'BNL', regionCode: 'MALWA', pcNumber: 12, lat: 30.53, lng: 75.63, mapX: 585, mapY: 465 },
  { acNumber: 105, name: 'Malerkotla', slug: 'malerkotla', reservedCategory: 'GEN', districtCode: 'MLK', regionCode: 'MALWA', pcNumber: 12, lat: 30.52, lng: 75.89, mapX: 638, mapY: 468 },
  { acNumber: 106, name: 'Amargarh', slug: 'amargarh', reservedCategory: 'GEN', districtCode: 'MLK', regionCode: 'MALWA', pcNumber: 12, lat: 30.59, lng: 75.98, mapX: 655, mapY: 452 },
  { acNumber: 107, name: 'Dhuri', slug: 'dhuri', reservedCategory: 'GEN', districtCode: 'SGR', regionCode: 'MALWA', pcNumber: 12, lat: 30.37, lng: 75.87, mapX: 635, mapY: 500 },
  { acNumber: 108, name: 'Sangrur', slug: 'sangrur', reservedCategory: 'GEN', districtCode: 'SGR', regionCode: 'MALWA', pcNumber: 11, lat: 30.24, lng: 75.84, mapX: 628, mapY: 525 },
  { acNumber: 109, name: 'Nabha', slug: 'nabha', reservedCategory: 'SC', districtCode: 'PTL', regionCode: 'MALWA', pcNumber: 13, lat: 30.37, lng: 76.15, mapX: 690, mapY: 500 },

  // Patiala (Malwa)
  { acNumber: 110, name: 'Patiala Rural', slug: 'patiala-rural', reservedCategory: 'GEN', districtCode: 'PTL', regionCode: 'MALWA', pcNumber: 13, lat: 30.35, lng: 76.38, mapX: 735, mapY: 502 },
  { acNumber: 111, name: 'Rajpura', slug: 'rajpura', reservedCategory: 'GEN', districtCode: 'PTL', regionCode: 'MALWA', pcNumber: 13, lat: 30.48, lng: 76.60, mapX: 778, mapY: 475 },
  { acNumber: 112, name: 'Dera Bassi (Shared)', slug: 'dera-bassi-shared', reservedCategory: 'GEN', districtCode: 'SAS', regionCode: 'MALWA', pcNumber: 13, lat: 30.58, lng: 76.84, mapX: 820, mapY: 450 },
  { acNumber: 113, name: 'Ghanaur', slug: 'ghanaur', reservedCategory: 'GEN', districtCode: 'PTL', regionCode: 'MALWA', pcNumber: 13, lat: 30.31, lng: 76.61, mapX: 780, mapY: 512 },
  { acNumber: 114, name: 'Sanour', slug: 'sanour', reservedCategory: 'GEN', districtCode: 'PTL', regionCode: 'MALWA', pcNumber: 13, lat: 30.30, lng: 76.46, mapX: 750, mapY: 515 },
  { acNumber: 115, name: 'Patiala', slug: 'patiala', reservedCategory: 'GEN', districtCode: 'PTL', regionCode: 'MALWA', pcNumber: 13, lat: 30.33, lng: 76.40, mapX: 740, mapY: 508 },
  { acNumber: 116, name: 'Samana', slug: 'samana', reservedCategory: 'GEN', districtCode: 'PTL', regionCode: 'MALWA', pcNumber: 13, lat: 30.15, lng: 76.19, mapX: 698, mapY: 545 },
  { acNumber: 117, name: 'Shutrana', slug: 'shutrana', reservedCategory: 'SC', districtCode: 'PTL', regionCode: 'MALWA', pcNumber: 13, lat: 29.96, lng: 76.10, mapX: 680, mapY: 585 }
];
