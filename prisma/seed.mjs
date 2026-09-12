// Database Seeder for Punjab Constituency Intelligence Lab (PCIL)
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const REGIONS = [
  { code: 'MAJHA', name: 'Majha', totalAcCount: 25, description: 'North of Beas river; historic political and agrarian corridor.' },
  { code: 'DOABA', name: 'Doaba', totalAcCount: 23, description: 'Inter-fluvial tract between Beas and Sutlej; high NRI density and Dalit cultural core.' },
  { code: 'MALWA', name: 'Malwa', totalAcCount: 69, description: 'South of Sutlej river; agrarian center, cotton belt, and industrial hub.' }
];

const DISTRICTS = [
  { code: 'ASR', name: 'Amritsar', regionCode: 'MAJHA', headquarters: 'Amritsar' },
  { code: 'GSP', name: 'Gurdaspur', regionCode: 'MAJHA', headquarters: 'Gurdaspur' },
  { code: 'PTK', name: 'Pathankot', regionCode: 'MAJHA', headquarters: 'Pathankot' },
  { code: 'TTN', name: 'Tarn Taran', regionCode: 'MAJHA', headquarters: 'Tarn Taran' },
  { code: 'JAL', name: 'Jalandhar', regionCode: 'DOABA', headquarters: 'Jalandhar' },
  { code: 'HSR', name: 'Hoshiarpur', regionCode: 'DOABA', headquarters: 'Hoshiarpur' },
  { code: 'KPT', name: 'Kapurthala', regionCode: 'DOABA', headquarters: 'Kapurthala' },
  { code: 'SBS', name: 'Shaheed Bhagat Singh Nagar', regionCode: 'DOABA', headquarters: 'Nawanshahr' },
  { code: 'LDH', name: 'Ludhiana', regionCode: 'MALWA', headquarters: 'Ludhiana' },
  { code: 'PTL', name: 'Patiala', regionCode: 'MALWA', headquarters: 'Patiala' },
  { code: 'BTI', name: 'Bathinda', regionCode: 'MALWA', headquarters: 'Bathinda' },
  { code: 'SGR', name: 'Sangrur', regionCode: 'MALWA', headquarters: 'Sangrur' },
  { code: 'FZP', name: 'Firozpur', regionCode: 'MALWA', headquarters: 'Firozpur' },
  { code: 'FZK', name: 'Fazilka', regionCode: 'MALWA', headquarters: 'Fazilka' },
  { code: 'MNS', name: 'Mansa', regionCode: 'MALWA', headquarters: 'Mansa' },
  { code: 'MGA', name: 'Moga', regionCode: 'MALWA', headquarters: 'Moga' },
  { code: 'MKS', name: 'Sri Muktsar Sahib', regionCode: 'MALWA', headquarters: 'Muktsar' },
  { code: 'BNL', name: 'Barnala', regionCode: 'MALWA', headquarters: 'Barnala' },
  { code: 'FDK', name: 'Faridkot', regionCode: 'MALWA', headquarters: 'Faridkot' },
  { code: 'FGS', name: 'Fatehgarh Sahib', regionCode: 'MALWA', headquarters: 'Fatehgarh Sahib' },
  { code: 'SAS', name: 'SAS Nagar (Mohali)', regionCode: 'MALWA', headquarters: 'Mohali' },
  { code: 'RPN', name: 'Rupnagar', regionCode: 'MALWA', headquarters: 'Rupnagar' },
  { code: 'MLK', name: 'Malerkotla', regionCode: 'MALWA', headquarters: 'Malerkotla' }
];

async function main() {
  console.log('Seeding PCIL relational core database...');

  // Clean existing tables
  await prisma.claimEvidence.deleteMany({});
  await prisma.researchNote.deleteMany({});
  await prisma.narrativeRecord.deleteMany({});
  await prisma.surveyResponse.deleteMany({});
  await prisma.issueRecord.deleteMany({});
  await prisma.candidateResult.deleteMany({});
  await prisma.constituencyResult.deleteMany({});
  await prisma.demographicProfile.deleteMany({});
  await prisma.electionCycle.deleteMany({});
  await prisma.assemblyConstituency.deleteMany({});
  await prisma.parliamentaryConstituency.deleteMany({});
  await prisma.district.deleteMany({});
  await prisma.region.deleteMany({});

  // 1. Seed Regions
  const regionMap = {};
  for (const r of REGIONS) {
    const created = await prisma.region.create({
      data: {
        code: r.code,
        name: r.name,
        totalAcCount: r.totalAcCount,
        description: r.description
      }
    });
    regionMap[r.code] = created.id;
  }
  console.log('✔ Seeded 3 Regions');

  // 2. Seed Districts
  const districtMap = {};
  for (const d of DISTRICTS) {
    const created = await prisma.district.create({
      data: {
        code: d.code,
        name: d.name,
        regionId: regionMap[d.regionCode],
        headquarters: d.headquarters
      }
    });
    districtMap[d.code] = created.id;
  }
  console.log('✔ Seeded 23 Districts');

  // 3. Seed Election Cycles
  const cycle2022 = await prisma.electionCycle.create({
    data: {
      type: 'ASSEMBLY',
      year: 2022,
      title: 'Punjab Vidhan Sabha General Assembly Election 2022',
      officialSource: 'Election Commission of India (ECI) Statistical Report',
      provenance: 'VERIFIED_PUBLIC'
    }
  });

  const cycle2017 = await prisma.electionCycle.create({
    data: {
      type: 'ASSEMBLY',
      year: 2017,
      title: 'Punjab Vidhan Sabha General Assembly Election 2017',
      officialSource: 'Election Commission of India (ECI) Statistical Report',
      provenance: 'VERIFIED_PUBLIC'
    }
  });
  console.log('✔ Seeded Election Cycles (2017 & 2022 Assembly)');

  console.log('PCIL Database seeding completed successfully.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
