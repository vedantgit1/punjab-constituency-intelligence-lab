# PCIL Technical Architecture Specification

> **System Design, State Architecture, Database Schema, and AI Grounding Pipeline**

---

## 1. High-Level Architecture Overview

PCIL is built on a multi-tiered, strictly typed architecture engineered for low-latency client rendering, relational portability, and deterministic AI grounding.

```
┌────────────────────────────────────────────────────────────────────────┐
│                          PRESENTATION LAYER                            │
│  - Topographic Kinetic Canvas (Landing Experience)                     │
│  - Dashboard Shell & Layout (Sidebar, TopBar, PortfolioTour, Palette)  │
│  - 16 Modular Intelligence Views (Dossier, Map, Copilot, Briefs)       │
└────────────────────────────────────┬───────────────────────────────────┘
                                     │
┌────────────────────────────────────▼───────────────────────────────────┐
│                       STATE & CONTEXT MANAGEMENT                       │
│  - DashboardContext (Active AC, Cycle, Region, District Filter)        │
│  - URL Query Synchronization (?ac=18&cycle=2022_VS)                    │
│  - Interactive Local State (Weight Sliders, Cross-Tabs, Draft Notes)   │
└────────────────────────────────────┬───────────────────────────────────┘
                                     │
┌────────────────────────────────────▼───────────────────────────────────┐
│                     ANALYTICS & DOMAIN DATA LAYER                      │
│  - Competitiveness Engine (Mathematical HHI, ENP, Volatility, Gap)     │
│  - Geographic Concordance (117 ACs, 23 Districts, 13 PCs, 3 Regions)   │
│  - Demographic Projection Model (CAGR Compound Formula + PCA 2011)     │
│  - 5-Tier Provenance Taxonomy Validation                               │
└────────────────────────────────────┬───────────────────────────────────┘
                                     │
┌────────────────────────────────────▼───────────────────────────────────┐
│                     GROUNDED AI INFERENCE LAYER                        │
│  - Model Router (Gemini 2.5 Pro/Flash, OpenRouter, Deterministic)      │
│  - Deterministic Tool Executor (14 Structured DB Analysis Tools)       │
│  - Evidence Verification & Citation Formatter                          │
│  - Server Route Handler (/api/ai/chat) with Zero-Client API Key Leaks  │
└────────────────────────────────────┬───────────────────────────────────┘
                                     │
┌────────────────────────────────────▼───────────────────────────────────┐
│                     PERSISTENCE & DATA PIPELINE                        │
│  - Prisma ORM (14 Relational Models with Strict Typing)                │
│  - SQLite 3 (dev.db) for Local Zero-Config Deployment                  │
│  - PostgreSQL / Supabase Seamless Target Compatibility                 │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Directory Structure & Code Organization

```
punjab-intelligence-project/
├── prisma/
│   ├── schema.prisma          # Relational data schema (14 models)
│   └── seed.mjs               # Complete data seeding script
├── src/
│   ├── app/                   # Next.js 14 App Router
│   │   ├── api/ai/chat/       # Server-side AI route handler
│   │   ├── dashboard/         # 16 analytical modules
│   │   │   ├── competitiveness/
│   │   │   ├── constituency/
│   │   │   ├── copilot/
│   │   │   ├── data-sources/
│   │   │   ├── demographics/
│   │   │   ├── electoral/
│   │   │   ├── evidence-graph/
│   │   │   ├── explorer/
│   │   │   ├── geospatial/
│   │   │   ├── issues/
│   │   │   ├── methodology/
│   │   │   ├── narrative/
│   │   │   ├── notebook/
│   │   │   ├── public-opinion/
│   │   │   ├── report-builder/
│   │   │   └── settings/
│   │   ├── globals.css        # Core styling, typography, print rules
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Kinetic landing page
│   ├── components/
│   │   ├── home/              # TopographicCanvas component
│   │   ├── shell/             # Navigation, TopBar, Tour, Palette
│   │   └── ui/                # ProvenanceBadge, buttons, cards
│   ├── lib/
│   │   ├── ai/                # Multi-provider routing & 14 tools
│   │   ├── analytics/         # Competitiveness mathematical scoring
│   │   ├── context/           # React context provider
│   │   ├── data/              # Master domain datasets
│   │   ├── db/                # Repository service layer & Prisma client
│   │   └── types.ts           # Global domain interfaces & enums
│   └── tests/
│       └── analytics.test.mjs # Automated unit tests
```

---

## 3. Relational Data Model (`prisma/schema.prisma`)

The database architecture decouples geographic divisions, temporal cycles, candidate returns, and empirical evidence:

1. **Geographic Core**:
   - `Region` (MAJHA, DOABA, MALWA)
   - `District` (23 administrative districts)
   - `ParliamentaryConstituency` (13 Lok Sabha seats)
   - `AssemblyConstituency` (117 Vidhan Sabha seats with coordinates)

2. **Temporal & Electoral Entities**:
   - `ElectionCycle` (Cycle Code, Year, Election Type: `ASSEMBLY` vs `LOK_SABHA`, Official Source)
   - `ConstituencyResult` (Turnout, Total Electors, Margin, Winner/Runner-up relations)
   - `CandidateResult` (Candidate Name, Party, Votes, Share%, Position)

3. **Contextual Indicators & Evidence**:
   - `DemographicProfile` (2011 PCA verified counts + derived 2024 projections)
   - `IssueRecord` (Category, Severity, Evidence Citations)
   - `SurveyResponse` (CATI wave, Sample ID, Anonymized Demographics, Stated Issue)
   - `NarrativeRecord` (Media outlet, Headline, Sentiment, Review Status)
   - `ClaimEvidence` (Claim text, Primary Dataset, Formulation, Limits)
   - `ResearchNote` (Analyst notes, AC link, User ID)
   - `ReportBrief` (Compiled 13-section decision briefs)

---

## 4. Database Portability

The schema uses standard SQL datatypes (`String`, `Int`, `Float`, `Boolean`, `DateTime`) and standard foreign key relations (`@relation(fields: [...], references: [...])`).
- **Development**: Uses SQLite (`file:./dev.db`), requiring zero external daemons.
- **Production / Enterprise**: Changing `provider = "sqlite"` to `provider = "postgresql"` and pointing `DATABASE_URL` to PostgreSQL or Supabase requires zero code changes in the repository layer (`src/lib/db/repository.ts`).

---

## 5. Security & Grounding Enforcements

1. **Zero Secret Leakage**:
   - Next.js server components and route handlers (`/api/ai/chat/route.ts`) are the only files that touch `process.env.GEMINI_API_KEY` or `process.env.OPENROUTER_API_KEY`.
   - The client UI communicates strictly via POST requests sending user queries and configuration parameters.

2. **Tool-Driven Inference**:
   - Before answering, the AI orchestrator queries repository tools to retrieve factual rows.
   - Answers cite exact table names and dates. If data does not exist, the engine refuses with an explicit confidence disclaimer.
