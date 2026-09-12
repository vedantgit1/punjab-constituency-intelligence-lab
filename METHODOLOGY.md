# PCIL Methodology & Empirical Framework

> **Mathematical Formulations, Sampling Protocols, Ecological Inference Guardrails, and Ethical Standards**

---

## 1. Electoral Analysis & Split-Ticket Dynamics

### 1.1 Separation of Assembly and Parliamentary Tiers
Punjab's electorate demonstrates pronounced multi-level strategic voting. ECI Form 20 return sheets demonstrate that voter behavior in state assembly elections (Vidhan Sabha) diverges fundamentally from national parliamentary elections (Lok Sabha), even within identical polling stations.
- **Vidhan Sabha**: Centered on Chief Ministerial leadership, local agrarian welfare, power subsidies, civil bureaucracy, and regional law-and-order.
- **Lok Sabha**: Centered on national premiership, border security, central agricultural pricing policies, and pan-Indian coalition balances.

**Methodological Rule**: The database explicitly stores election type (`ASSEMBLY` vs `LOK_SABHA`). Metric calculations (such as swing, margin, and turnout trends) are strictly segregated by tier. Cross-tier averaging is prohibited.

---

## 2. Mathematical Indices of Electoral Competition

### 2.1 Herfindahl-Hirschman Index (HHI)
To quantify party concentration and detect shifts between two-pole and multi-polar fragmentation:
$$\text{HHI} = \sum_{i=1}^{N} (s_i)^2$$
Where $s_i$ is the vote percentage (0 to 100) received by candidate/party $i$.
- **Interpretation**:
  - $\text{HHI} < 2,500$: Highly fragmented multipolar contest (high vulnerability to vote-splitting).
  - $2,500 \le \text{HHI} \le 4,000$: Moderate two-party or three-cornered concentration.
  - $\text{HHI} > 4,000$: Severe single-party hegemony (dominant landslide).

### 2.2 Effective Number of Parties (Laakso-Taagepera ENP)
To determine the effective count of viable competitors weighted by relative electoral size:
$$N = \frac{1}{\sum_{i=1}^{k} v_i^2}$$
Where $v_i$ is the fractional vote share ($0 \le v_i \le 1$). This metric discards negligible independent contestants while accurately tracking the transition of Punjab from an effective 2.2-party system in 2012 to an effective 3.5-party system in 2022.

---

## 3. Statistical Guardrails & Ecological Inference

### 3.1 Ecological Fallacy Prevention
A common analytical error in political consulting is inferring individual voting behavior directly from aggregate constituency demographics (e.g., claiming that "90% of Dalits voted for Party X" because a constituency with 40% SC population yielded a 45% vote share for Party X).
- **Spatial Heterogeneity**: Demographics are unevenly distributed across rural villages and urban municipal wards.
- **Ecological Inference Mandate**: Aggregate totals must never be cited as direct individual preferences without King's Ecological Inference (EI) models and individual-level survey validation.

### 3.2 Correlation vs. Causation in Agrarian Stress
High tubewell density and severe groundwater over-exploitation (CGWB stage > 200%) frequently correlate with protest voting in the Malwa belt. However:
- Groundwater stress co-occurs with tractor debt, cancer registry prevalence, and canal-tail delivery deficits.
- Single-factor regression is rejected; multivariate analysis and qualitative field interviews are mandatory before establishing causality.

---

## 4. Demographic Estimation Methodology

### 4.1 Census 2011 Baseline & Post-2011 Absence
- The **Census of India 2011 Primary Census Abstract (PCA)** provides the last published statutory population baseline.
- Because the 2021 decadal Census was postponed and has not been conducted, all 2024 population totals in PCIL are derived using compound annual growth:
$$P_{2024} = P_{2011} \times (1 + r)^{13}$$
Where $r = 1.28\%$ (state intercensal CAGR).
- **Mandatory Caveat**: These figures are explicitly labeled `DERIVED / ESTIMATED`. They are not official government counts and assume stable fertility and migration trends.

---

## 5. CATI Opinion Polling Methodology (`DEMO_SYNTHETIC`)

### 5.1 Computer-Assisted Telephone Interviewing (CATI)
Simulated survey waves ($N = 3,600$) are structured using Random Digit Dialing (RDD) across Punjab telecom circles:
- **Coverage Bias Correction**: Raw telephone respondents consistently skew male and urban.
- **Iterative Proportional Fitting (Raking)**: Weights are applied across Gender, Age, Rural/Urban, and Caste to match the Census 2011 demographic baseline.
- **Margin of Error**: Computed at 95% confidence ($\pm 1.63\%$ statewide; $\pm 3.5\%$ in Majha and Doaba sub-samples). Any lead under $2.5\%$ is stamped as a "Statistical Dead Heat".

---

## 6. AI Grounding & Deterministic Verification

1. **Pre-Execution Pipeline**: The LLM never synthesizes claims from unverified memory. It executes database tools (`getElectionResults`, `getDemographics`, `getCompetitiveness`, `getIssues`) and binds outputs to cited row IDs.
2. **Deterministic Fallback**: If LLM connectivity is disabled or unavailable, a local deterministic engine formats structured responses directly from database records.
3. **Refusal Obligation**: When user queries request speculative predictions (e.g., "Who will win in 2027?"), the system explicitly declines: *"PCIL does not provide speculative electoral predictions. Historical trends and empirical indicators are available for evidence-based analysis."*
