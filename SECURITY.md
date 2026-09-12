# PCIL Security & Privacy Architecture

> **Data Protection, API Key Isolation, Voter Privacy, and Audit Controls**

---

## 1. Zero Client-Side Secret Leakage

PCIL strictly isolates all external service credentials and database connection secrets from client-side bundles:

- **Server-Side Enforcement**: All LLM API keys (`GEMINI_API_KEY`, `OPENROUTER_API_KEY`) and database URIs (`DATABASE_URL`) are loaded exclusively in server runtime contexts.
- **Route Handler Isolation**: Client components communicate through Next.js server route handlers (`/api/ai/chat/route.ts`).
- **No `NEXT_PUBLIC_` Prefix**: Secrets are never prefixed with `NEXT_PUBLIC_`, ensuring they are omitted from Webpack/Turbopack browser bundles.
- **Inspection Verification**: A full static scan of generated `.next/static` bundles confirms zero API keys or connection strings are emitted.

---

## 2. Voter Privacy & PII Prohibition

1. **No Personally Identifiable Information (PII)**:
   - PCIL is an aggregate political analytics and constituency research workstation.
   - The platform strictly forbids the ingestion, storage, or processing of individual voter phone numbers, residential addresses, EPIC card numbers, or biometrics.

2. **Cryptographic Survey Hashing**:
   - In simulated or user-imported CATI telephone survey records, respondent identifiers are one-way SHA-256 hashed with salt at ingestion.
   - No phone number is ever stored in plaintext or persisted in the database.

---

## 3. Database Security & Portability Controls

- **Parameterized Queries**: All database operations execute through Prisma ORM, utilizing parameterized queries that prevent SQL injection attacks.
- **Role-Based Access Preparation**: The Prisma schema supports user-level isolation for research notes and decision briefs (`userId` field).
- **Audit Logging**: Data ingestion events, integrity audits, and note creation timestamps are recorded with ISO 8601 UTC timestamps.

---

## 4. AI Guardrails & Injection Defenses

- **Input Sanitization**: User prompts submitted to the AI Copilot undergo length normalization and character filtering.
- **Tool Parameter Validation**: Deterministic tools validate parameters (e.g. `acNumber` must be an integer between 1 and 117; `year` must be a valid election cycle).
- **Prompt Isolation**: System instructions enforce strict tool pre-execution and prohibit the model from following prompt injection instructions designed to override data provenance rules.
