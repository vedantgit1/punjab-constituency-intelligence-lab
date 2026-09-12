# PCIL Primary Data Sources & Provenance Registry

> **Official Repositories, Statutory Audit Citations, and Provenance Categorization**

---

## 1. Primary Statutory Data Sources

| Domain | Source Authority | Publication Title | Cycles / Years | Provenance Classification |
|---|---|---|---|---|
| **Electoral Results** | Election Commission of India (ECI) | Statistical Report on General Election to the Legislative Assembly of Punjab (Form 20) | 2017, 2022 Vidhan Sabha | `VERIFIED PUBLIC DATA` |
| **Parliamentary Segments** | Election Commission of India (ECI) | Lok Sabha General Elections AC Segment Returns | 2019, 2024 Lok Sabha | `VERIFIED PUBLIC DATA` |
| **Demographic Baseline** | Directorate of Census Operations Punjab / RGI | Census of India 2011: Primary Census Abstract (PCA) Punjab | 2011 Baseline | `VERIFIED PUBLIC DATA` |
| **Groundwater Extraction** | Central Ground Water Board (CGWB) | Dynamic Ground Water Resources of Punjab | 2022, 2023 Bulletins | `VERIFIED PUBLIC DATA` |
| **Public Finance & Subsidies** | Comptroller and Auditor General (CAG) | State Finances Audit Report: Government of Punjab | FY 2021-22, FY 2022-23 | `VERIFIED PUBLIC DATA` |
| **Health & Nutrition** | Ministry of Health and Family Welfare (MoHFW) | National Family Health Survey (NFHS-5) State Factsheet: Punjab | 2019-21 | `VERIFIED PUBLIC DATA` |
| **Narcotics Seizures** | Narcotics Control Bureau (NCB) | Annual Crime in India & NCB Northern Zone Operational Briefs | 2022, 2023 | `VERIFIED PUBLIC DATA` |
| **Agricultural Mandi Inflow** | Punjab Mandi Board / Dept. of Agriculture | Rabi & Kharif Procurement Statistics (Paddy & Wheat Inflows) | 2021-2024 Seasons | `VERIFIED PUBLIC DATA` |

---

## 2. Derived & Calculated Metrics

| Metric | Primary Inputs | Formula / Calculation Method | Provenance Classification |
|---|---|---|---|
| **Constituency Competitiveness Index** | Margin %, ENP, Volatility, Demographic Polarization | Normalized multi-factor weighted sum (0–100 scale) | `DERIVED / ESTIMATED` |
| **Herfindahl-Hirschman Index (HHI)** | Candidate vote percentages from ECI Form 20 | $\sum (s_i)^2$ across all candidates | `DERIVED / ESTIMATED` |
| **Effective Number of Parties (ENP)** | Fractional vote shares from ECI Form 20 | $1 / \sum (v_i)^2$ (Laakso-Taagepera formulation) | `DERIVED / ESTIMATED` |
| **2024 Population Estimates** | Census 2011 PCA population | Compound annual growth at $r = 1.28\%$ intercensal CAGR | `DERIVED / ESTIMATED` |
| **AC Groundwater Over-Exploitation** | CGWB Block assessments & Dept. of Agriculture tubewell counts | Area-weighted spatial overlay GIS intersection | `DERIVED / ESTIMATED` |

---

## 3. Simulated Demonstration Datasets

| Dataset | Sample Parameters | Methodology & Weighting | Provenance Classification |
|---|---|---|---|
| **Punjab CATI Opinion Wave 2024-01** | $N = 3,600$ simulated telephone interviews across 117 ACs | Random Digit Dialing (RDD) with iterative post-stratification raking to Census 2011 quotas | `DEMO / SYNTHETIC DATA` |
| **Sub-Sample Cross-Tabulations** | Age cohorts (18-29, 30-44, 45-59, 60+), Gender, Rural/Urban | Disclosed margin of error ($\pm 1.63\%$ to $\pm 5.6\%$) | `DEMO / SYNTHETIC DATA` |

---

## 4. Media & Narrative Monitoring

| Source | Channel / Medium | Verification Process | Provenance Classification |
|---|---|---|---|
| **Regional Vernacular Press** | Ajit, Punjabi Jagran, Rozana Spokesman | Automated keyword ingestion followed by human analyst review | `AI-GENERATED` (Provisional) / `VERIFIED` (Post-Review) |
| **National Portals** | The Tribune, Indian Express, Hindustan Times Punjab Bureau | Cross-checked against official police/government press releases | `VERIFIED PUBLIC DATA` |

---

## 5. Explicit Data Absence & Limitation Disclosures

1. **Absence of 2021 Census**: The 2021 Census was not conducted. No official post-2011 sub-district or booth census figures exist. Any contemporary demographic figure in PCIL is explicitly disclosed as a mathematical projection.
2. **Delimitation Constraints**: All constituency boundaries reflect the 2008 Delimitation Commission boundaries.
3. **Informal Campaign Spending**: ECI candidate expense reports reflect statutory limits and do not capture informal or untracked local mobilization expenditure.
