# PCIL Limitations, Methodological Boundaries & Ethical Guardrails

> **Empirical Constraints, Spatial Disconnects, and Non-Predictive Disclaimer**

---

## 1. Demographic Limitations (Absence of 2021 Census)

1. **Intercensal Growth Assumptions**:
   - The primary demographic figures in PCIL originate from the published **Census of India 2011 Primary Census Abstract (PCA)**.
   - Because the 2021 decadal Census was postponed, all 2024 population estimates are mathematical projections based on the 2001–2011 compound annual growth rate ($r = 1.28\%$).
   - **Limitation**: This model assumes constant fertility, mortality, and internal migration. It cannot capture post-2015 youth emigration to Canada, the UK, or Australia, which has substantially altered the working-age demographic structure in regions like Doaba and Malwa.

2. **Peri-Urban Spatial Shifts**:
   - Census 2011 statutory town definitions do not capture the massive peri-urban sprawl that occurred along highway corridors (e.g. Zirakpur-Mohali, Ludhiana bypass, Jalandhar-Phagwara) between 2011 and 2024.

---

## 2. Electoral Limitations & Spatial Disconnects

1. **Administrative Block vs. Assembly Constituency Mismatch**:
   - Central Ground Water Board (CGWB) hydrological data is reported by Community Development Blocks, whereas electoral data is reported by Assembly Constituencies (ACs).
   - AC boundaries frequently intersect parts of two or three different administrative blocks. The groundwater extraction figures presented for ACs are area-weighted GIS interpolations, not point-source well logs.

2. **Absence of Informal Campaign Expenditure Data**:
   - Candidate expenditure figures published by the ECI reflect statutory ceilings and formal declarations.
   - Informal, cash-based booth mobilization, liquor distribution, and unaccounted public rally expenses are unrecorded in official government records and therefore omitted from quantitative models.

3. **Split-Ticket Invariance**:
   - While 2024 Lok Sabha segment returns are provided for comparative context, they must never be interpreted as a direct forecast of future Vidhan Sabha outcomes. Voters frequently choose different parties for national parliament versus state assembly governance.

---

## 3. Public Opinion & CATI Survey Limitations (`DEMO_SYNTHETIC`)

1. **Demonstration Dataset**:
   - The telephone survey wave ($N = 3,600$) is a calibrated synthetic dataset designed to demonstrate analytical cross-tabulation, post-stratification weighting, and margin-of-error calculations.
   - It must not be cited as an official field poll of actual Punjab voters.

2. **Mobile Sampling Bias**:
   - In real-world CATI polling, non-response rates exceed 80%, and mobile ownership skews male, young, and urban. Even with raking adjustments, telephone polls suffer from coverage blind spots among rural agricultural labourers and elderly women.

---

## 4. AI Copilot Limitations & Non-Predictive Disclaimer

1. **No Speculative Crystal-Ball Forecasts**:
   - PCIL is an evidence-first intelligence workstation. The AI Copilot is instructed to decline requests for speculative predictions (e.g. "Who will win Punjab in 2027?").
   - It provides historical trajectories, competitiveness indices, and empirical comparisons, but does not claim predictive omniscience.

2. **Repository Boundary**:
   - The AI Copilot's answers are bounded by the contents of the database. If field notes or audit reports for a specific local village are absent, the system explicitly acknowledges this gap rather than inventing plausible details.
