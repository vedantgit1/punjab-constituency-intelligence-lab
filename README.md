# Punjab Constituency Intelligence Lab (PCIL)

> **"From Electoral Data to Decision-Grade Intelligence"**  
> A professional political, electoral, and demographic research workstation for Punjab's 117 Assembly Constituencies, 23 Districts, and 3 Historical Regions (Majha, Doaba, Malwa).

---

## Executive Summary

The **Punjab Constituency Intelligence Lab (PCIL)** is a decision-grade research workstation engineered for political strategists, electoral researchers, public policy analysts, and journalists. It provides multi-cycle statistical returns, agrarian and demographic indicators, media narrative intelligence, and grounded AI syntheses across all 117 Assembly Constituencies in Punjab.

Unlike generic dashboards or superficial trackers, PCIL enforces **mathematical rigor**, **uncompromising data provenance**, and **transparent limitations**.

---

## Foundational Tenets & Data Integrity

1. **Strict 5-Tier Provenance Taxonomy**:
   - `VERIFIED PUBLIC DATA` — Exact statistics from published government records (ECI Form 20, Census 2011 Primary Census Abstract, CAG audit reports, CGWB hydrological bulletins).
   - `DERIVED / ESTIMATED` — Quantifiable metrics calculated with disclosed mathematical formulas (HHI, ENP, Competitiveness Index, CAGR population projections).
   - `USER-IMPORTED DATA` — Private, field-verified or organizationally uploaded research datasets.
   - `DEMO / SYNTHETIC DATA` — Clearly demarcated simulation datasets (e.g. N=3,600 CATI telephone opinion sample with disclosed quotas and weighting).
   - `AI-GENERATED CONTENT` — Synthesized analytical narratives grounded strictly on database tool executions with exact evidence citations.

2. **Absolute Census Integrity**:
   - The **Census of India 2011 (Primary Census Abstract)** is the last authoritative, officially conducted Census in India.
   - The 2021 Census was indefinitely postponed and was not conducted.
   - **No demographic figure is ever labeled as "Census 2021"**. All post-2011 figures are stamped as `DERIVED / ESTIMATED` with the exponential growth formula disclosed.

3. **Strict Separation of Assembly & Parliamentary Cycles**:
   - Vidhan Sabha (State Assembly) and Lok Sabha (National Parliament) returns are kept structurally separated in the database and UI.
   - Turnout and margin figures are never averaged or cross-pollinated across different election tiers.

4. **Zero Ungrounded AI Hallucinations**:
   - The AI Copilot executes up to 14 deterministic database tools before formulating answers.
   - If evidence is absent, the engine mandates: *"Insufficient evidence in repository to conclude"*.

---

## 3-Minute Recruiter & Reviewer Walkthrough

To rapidly experience the end-to-end depth of PCIL in under 3 minutes:

1. **Cinematic Hero Entry** (`/`):
   - Review live macro metrics (117 ACs, 23 Districts, 3 Regions, 2017 & 2022 Vidhan Sabha baselines).
   - Click **"ENTER CONSTITUENCY WORKSTATION"** to experience the camera-zoom spatial transition (~950ms).
2. **Constituency Dossier** (`/dashboard/constituency?ac=18`):
   - Inspect **Amritsar East (AC #18)**.
   - Examine multi-cycle electoral returns (2017 vs 2022), Census 2011 baseline, agrarian stress indicators, and live field issues.
3. **Interactive Cartography** (`/dashboard/geospatial`):
   - Switch between **2022 Margin**, **Voter Turnout**, **Scheduled Caste %**, **Agrarian Workforce %**, and **Competitiveness Index** choropleth layers across all 117 ACs.
4. **Transparent Competitiveness Laboratory** (`/dashboard/competitiveness`):
   - Adjust factor weights (Margin Tightness, Multi-Party Fragmentation, Turnout Volatility, Demographic Polarization) using live sliders and observe real-time index recalculation.
5. **Grounded AI Copilot** (`/dashboard/copilot`):
   - Query: *"Synthesize the electoral trajectory and agrarian issues for Sangrur (AC #99)"*.
   - Watch the tool execution step dispatch to `getElectionResults`, `getIssues`, and `getCompetitiveness`, returning a structured response with verified citations.
6. **Executive Report Generator** (`/dashboard/report-builder`):
   - Review the 13-section decision brief, edit notes inline, and click **"Print / Save PDF Dossier"** for a clean print-formatted layout.

---

## Core Analytical Modules

| Route | Module Name | Description |
|---|---|---|
| `/dashboard` | Executive Overview | Macro state indicators, seat tally, regional distribution, and activity telemetry. |
| `/dashboard/explorer` | Constituency Explorer | Searchable, filterable 117-constituency directory with sortable metrics and comparison mode. |
| `/dashboard/constituency` | Constituency Dossier | In-depth 11-section profile covering political history, demographics, and issues. |
| `/dashboard/electoral` | Electoral Intelligence | Multi-cycle returns, party vote shares, swing calculations, and HHI concentration. |
| `/dashboard/demographics` | Demographics Lab | Census 2011 baseline statistics and derived 2024 projections with disclaimers. |
| `/dashboard/geospatial` | Cartographic Lab | 117 AC vector map with multi-layer choropleths, regional filters, and hover cards. |
| `/dashboard/competitiveness` | Competitiveness Lab | Formula-driven 0–100 index with interactive weight sliders and non-prediction notices. |
| `/dashboard/issues` | Field Issues Tracker | Verified socioeconomic and infrastructure issues cited to government audit reports. |
| `/dashboard/public-opinion` | Public Opinion Lab | CATI survey laboratory with cross-tabs, demographic weights, and margin-of-error indicators. |
| `/dashboard/narrative` | Media Monitor | Regional news feed with NLP sentiment classification and human verification states. |
| `/dashboard/evidence-graph` | Evidence Graph | Step-by-step audit trail linking claims to formulas and primary sources. |
| `/dashboard/notebook` | Analyst Notebook | Structured research memo creator with tagging and evidence linking. |
| `/dashboard/copilot` | AI Copilot | 6 research modes, deterministic tool executor, and grounded response synthesis. |
| `/dashboard/report-builder` | Report Generator | 13-section decision brief compiler with live editing and print stylesheet. |
| `/dashboard/methodology` | Methodology Center | 16 comprehensive empirical guides covering formulas, pitfalls, and case studies. |
| `/dashboard/settings` | Settings & Engine Config | Provider selection (Gemini / OpenRouter / Local Fallback), temperature, and data audit. |
| `/dashboard/data-sources` | Data Sources & Registry | Complete catalog of primary sources, dataset lineage, and file import validation. |

---

## Tech Stack & Architecture

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, Lucide Icons, Canvas API.
- **State & Routing**: URL-synchronized query parameters (`?ac=18`, `?cycle=2022_VS`), React Context.
- **Database & ORM**: Prisma ORM with standard relational schema portable across SQLite (`dev.db`) and PostgreSQL (`DATABASE_URL`).
- **AI Routing**:
  - Primary: Google Gemini 3-series (`gemini-2.5-pro`, `gemini-2.5-flash`).
  - Secondary: OpenRouter API (`openrouter/free` meta-llama/llama-3.1-70b).
  - Deterministic Fallback: 100% offline rule-based analytical engine executing 14 structured database tools.
- **Security**: Server-side API key handling via Next.js route handlers (`/api/ai/chat`); zero keys exposed to browser bundles.

---

## Local Development & Setup

### Prerequisites
- Node.js 18.x or 20.x LTS
- npm or yarn

### Installation
```bash
# 1. Clone repository
git clone https://github.com/organization/punjab-intelligence-project.git
cd punjab-intelligence-project

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env

# 4. Generate Prisma client & seed database
npx prisma generate
node prisma/seed.mjs

# 5. Run unit test suite
npm test

# 6. Start development server
npm run dev
```

The application will be accessible at `http://localhost:3000`.

---

## License & Data Attribution

- **Electoral Data**: © Election Commission of India (ECI), published Form 20 statistical returns (2017, 2022 Vidhan Sabha, 2024 Lok Sabha).
- **Demographic Baseline**: © Census of India 2011, Primary Census Abstract (PCA), Directorate of Census Operations Punjab.
- **Hydrological Data**: © Central Ground Water Board (CGWB), Dynamic Ground Water Resources Report.
- **Software License**: MIT License.
