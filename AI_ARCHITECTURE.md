# PCIL AI Architecture & Grounding Specifications

> **Multi-Provider LLM Routing, 14-Tool Deterministic Execution, and Zero-Hallucination Boundaries**

---

## 1. Grounding Principles & Non-Negotiable Tenets

The PCIL AI Copilot is designed specifically for intelligence analysts who require high-confidence verification. It operates under four strict operational mandates:

1. **Zero Hallucination Mandate**: The model is prohibited from inventing election margins, vote totals, census statistics, or candidate names.
2. **Tool Execution Before Synthesis**: Prior to answering any empirical question, the orchestrator dispatches queries to deterministic TypeScript/SQL tools that query verified database records.
3. **Traceable Attribution**: Every statistical claim must cite its source (e.g. `[ECI Form 20, 2022]` or `[Census 2011 PCA]`).
4. **Transparent Refusal**: When asked for ungrounded forecasts or data outside the database, the engine explicitly states: *"Insufficient evidence in repository to conclude."*

---

## 2. Multi-Provider Router Architecture

The AI subsystem uses a decoupled provider interface (`AIProvider`) supported by three execution engines:

```
                      ┌───────────────────────────┐
                      │    User Query / Mode      │
                      └─────────────┬─────────────┘
                                    │
                                    ▼
                      ┌───────────────────────────┐
                      │    AI Model Orchestrator  │
                      └─────────────┬─────────────┘
                                    │
           ┌────────────────────────┼────────────────────────┐
           ▼                        ▼                        ▼
┌─────────────────────┐  ┌─────────────────────┐  ┌─────────────────────┐
│   Google Gemini     │  │     OpenRouter      │  │ Deterministic Local │
│  (2.5 Pro / Flash)  │  │  (Free Tier / OSS)  │  │   Fallback Engine   │
└──────────┬──────────┘  └──────────┬──────────┘  └──────────┬──────────┘
           │                        │                        │
           └────────────────────────┼────────────────────────┘
                                    │
                                    ▼
                      ┌───────────────────────────┐
                      │   14 Tool Executor Layer  │
                      │  (Deterministic DB & GIS) │
                      └─────────────┬─────────────┘
                                    │
                                    ▼
                      ┌───────────────────────────┐
                      │ Grounded & Cited Output   │
                      └───────────────────────────┘
```

### Provider Matrix

| Provider | Supported Models | Primary Use Case | Configuration |
|---|---|---|---|
| **Google Gemini** | `gemini-2.5-pro`, `gemini-2.5-flash` | Deep multi-step political reasoning & rapid tool execution | `GEMINI_API_KEY` in `.env` |
| **OpenRouter** | `openrouter/free`, `meta-llama/llama-3.1-70b-instruct` | Open-source alternative & failover inference | `OPENROUTER_API_KEY` in `.env` |
| **Local Fallback** | Deterministic rule engine | Zero external API calls, 100% offline, guaranteed reproducibility | Default (No API key needed) |

---

## 3. The 14 Deterministic Intelligence Tools

The model has access to 14 structured tools implemented in `src/lib/ai/tool-executor.ts`:

1. `getConstituencySummary`: Basic profile, region, district, reservation status, and geographic coordinates.
2. `getElectionResults`: Official ECI historical returns for 2017 VS, 2022 VS, and 2024 LS segments.
3. `getDemographics`: Census 2011 PCA baseline and derived CAGR 2024 population estimates.
4. `getIssues`: Documented socioeconomic and infrastructure issues cited to CAG and government audits.
5. `getSurveyCrossTabs`: Aggregated CATI public opinion distributions with raked demographic weights.
6. `getMediaNarratives`: Recent vernacular and national news records with verification statuses.
7. `getCompetitiveness`: Real-time 0–100 index calculation with factor breakdown.
8. `compareConstituencies`: Side-by-side electoral, demographic, and issue comparison across two ACs.
9. `getEvidenceGraph`: Complete claim-to-source evidentiary dependency chain.
10. `getResearchNotes`: Analyst memos and field observations tied to specific constituencies.
11. `searchConstituencies`: Multi-attribute search across region, district, turnout, and margin thresholds.
12. `generateDecisionBrief`: Assembles the standardized 13-section decision brief.
13. `auditDataIntegrity`: Cross-validates all 117 AC records for completeness and provenance compliance.
14. `explainMethodology`: Retrieves mathematical formulas, limitations, and empirical definitions.

---

## 4. Specialized Research Modes

The AI Copilot supports 6 specialized analytical operating modes:

1. **Constituency Deep Dive**: Complete dossier synthesis covering political history, demographics, and active fault lines.
2. **Comparative Analysis**: Head-to-head structural contrast between two constituencies.
3. **Agrarian & Demographic**: Examination of tubewell density, groundwater stage, and rural worker composition.
4. **Public Opinion & Issues**: CATI survey cross-tabulation and sentiment trajectory.
5. **Turnout & Competitiveness**: Mathematical analysis of HHI, margin tightness, and mobilization volatility.
6. **Executive Brief**: Structured decision memo for leadership with explicit uncertainties and evidence gaps.

---

## 5. Security & Isolation

- All API keys (`GEMINI_API_KEY`, `OPENROUTER_API_KEY`) are accessed strictly within server-side API routes (`/api/ai/chat/route.ts`).
- No credentials or tokens are exposed to client-side bundles or stored in browser storage.
- If no external API keys are configured, the system executes gracefully via the local deterministic tool provider without failing.
