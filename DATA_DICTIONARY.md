# PCIL Data Dictionary & Provenance Specifications

> **Field Definitions, Measurement Units, Provenance Tiers, and Sources**

---

## 1. Provenance Classification Hierarchy

Every metric in PCIL is explicitly stamped with one of 5 provenance classes:

```
┌────────────────────────┬────────────────────────────────────────────────────────┐
│ PROVENANCE TIER        │ DEFINITION & CRITERIA                                  │
├────────────────────────┼────────────────────────────────────────────────────────┤
│ VERIFIED_PUBLIC        │ Exact published statistic from official statutory      │
│                        │ body (ECI, Census 2011, CAG, CGWB, NFHS-5).            │
├────────────────────────┼────────────────────────────────────────────────────────┤
│ DERIVED_ESTIMATED      │ Quantifiable metric calculated using published formulas│
│                        │ (HHI, ENP, CAGR population projection, Competitiveness)│
├────────────────────────┼────────────────────────────────────────────────────────┤
│ USER_IMPORTED          │ Data uploaded by researcher or campaign organization   │
│                        │ (Field survey sheets, candidate affidavits).           │
├────────────────────────┼────────────────────────────────────────────────────────┤
│ DEMO_SYNTHETIC         │ Simulated empirical dataset created for demonstration  │
│                        │ (N=3,600 CATI telephone opinion survey).               │
├────────────────────────┼────────────────────────────────────────────────────────┤
│ AI_GENERATED           │ Synthesized analytical narrative produced by grounded  │
│                        │ LLM citing database tools and evidence IDs.            │
└────────────────────────┴────────────────────────────────────────────────────────┘
```

---

## 2. Electoral Data Dictionary

### Assembly Constituencies (`AssemblyConstituency`)
- `acNumber` (`Int`): Official ECI constituency number (1 to 117).
- `name` (`String`): Official English constituency name as delimited by the Delimitation Commission (2008).
- `districtCode` (`String`): 3-letter district abbreviation (e.g. `ASR`, `LDH`, `BTI`).
- `regionCode` (`String`): One of `MAJHA`, `DOABA`, or `MALWA`.
- `pcNumber` (`Int`): Encompassing Lok Sabha Parliamentary Constituency number (1 to 13).
- `isReservedSC` (`Boolean`): `true` if constituency is reserved for Scheduled Castes; `false` if General.

### Constituency Result (`ConstituencyResult`)
- `electionCycle` (`String`): Identifier such as `2017_VS`, `2022_VS`, or `2024_LS`.
- `electionType` (`String`): `ASSEMBLY` or `LOK_SABHA`.
- `totalElectors` (`Int`): Total registered electors on final electoral roll (VERIFIED PUBLIC).
- `totalVotesPolled` (`Int`): Total valid EVM and postal votes counted (VERIFIED PUBLIC).
- `turnoutPercentage` (`Float`): `(totalVotesPolled / totalElectors) * 100` (DERIVED / ESTIMATED).
- `winningCandidate` (`String`): Name of candidate securing plurality (VERIFIED PUBLIC).
- `winningParty` (`String`): Official party abbreviation (`AAP`, `INC`, `SAD`, `BJP`, `SAD(A)`, `BSP`, `IND`).
- `winningVotes` (`Int`): Absolute votes received by winner.
- `winningVoteShare` (`Float`): Winner's percentage of total votes polled.
- `runnerUpParty` (`String`): Party of candidate finishing second.
- `marginVotes` (`Int`): Plurality gap between winner and runner-up.
- `marginPercentage` (`Float`): Plurality gap as percentage of total votes polled.
- `hhiIndex` (`Float`): Herfindahl-Hirschman Index of party vote concentration (DERIVED / ESTIMATED).
- `effectiveParties` (`Float`): Laakso-Taagepera Effective Number of Parties (DERIVED / ESTIMATED).

---

## 3. Demographic Data Dictionary

### Baseline Census 2011 Profile (`DemographicProfile`)
- `censusYear` (`Int`): Always `2011` (VERIFIED PUBLIC DATA).
- `totalPopulation` (`Int`): Official published population from Census 2011 Primary Census Abstract (PCA).
- `malePopulation` (`Int`): Male population count.
- `femalePopulation` (`Int`): Female population count.
- `sexRatio` (`Int`): Females per 1,000 males.
- `literacyRate` (`Float`): Percentage of population aged 7+ that can read and write.
- `scPopulationPercent` (`Float`): Percentage belonging to recognized Scheduled Castes.
- `urbanPercentage` (`Float`): Percentage residing in statutory or census towns.
- `ruralPercentage` (`Float`): `100 - urbanPercentage`.
- `agriculturalWorkersPct` (`Float`): Combined percentage of cultivators and agricultural labourers among total main and marginal workers.

### Derived Demographic Projection (`derivedProjection`)
- `estimatedYear` (`Int`): `2024`.
- `projectedPopulation` (`Int`): Calculated using compound geometric annual growth:  
  $$P_{2024} = P_{2011} \times (1 + r)^{13}$$  
  where $r = 0.0128$ (Punjab 2001–2011 intercensal CAGR).
- `provenance`: `DERIVED_ESTIMATED`.
- `limitations`: Calculated projection. Not an official Census count. Assumes constant fertility and does not capture recent international emigration shifts.

---

## 4. Agrarian & Hydrological Data Dictionary

### Groundwater Depletion Metrics
- `groundwaterExtractionStage` (`Float`): Ratio of annual groundwater extraction to net annual groundwater availability, expressed as a percentage.
  - $<70\%$: Safe.
  - $70\% - 90\%$: Semi-critical.
  - $90\% - 100\%$: Critical.
  - $>100\%$: Over-exploited (Salient in Malwa region, e.g. Sangrur >250%).
- `cgwbClassification` (`String`): Official category assigned by Central Ground Water Board (CGWB) Dynamic Groundwater Resource Assessment 2023.
- `tubewellDensityPerSqKm` (`Float`): Average number of energized agricultural tubewells per square kilometer (DERIVED / ESTIMATED from Department of Agriculture Punjab data).

---

## 5. CATI Public Opinion Data Dictionary (`DEMO_SYNTHETIC`)

- `surveyWave` (`String`): E.g. `PUNJAB_WAVE_2024_01`.
- `sampleSize` (`Int`): $N = 3,600$ simulated telephone interviews across 117 ACs.
- `marginOfError` (`Float`): $\pm 1.63\%$ at 95% confidence statewide; wider for sub-regions ($\pm 3.5\%$ in Majha/Doaba, $\pm 2.0\%$ in Malwa).
- `rakedWeightsApplied` (`Boolean`): `true`. Responses iteratively post-stratified against Census 2011 baseline (Gender, Age cohort, Rural/Urban ratio).
- `stigmaAdjustmentApplied` (`Boolean`): `true`. Multi-party preference adjustments accounting for preference falsification on sensitive law-and-order questions.
