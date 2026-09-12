# PCIL Deployment & Production Operations Guide

> **Production Build, Containerization, Database Migration, and Environment Setup**

---

## 1. System Requirements & Prerequisites

- **Node.js**: `v18.17.0+` or `v20.x+` (LTS recommended)
- **Memory**: Minimum 2 GB RAM (4 GB recommended for production builds)
- **Disk**: 500 MB free space (including SQLite database and Prisma cache)
- **Operating System**: Linux (Ubuntu 22.04 LTS, Debian 12), macOS, or Windows 10/11 Server

---

## 2. Environment Variables (`.env`)

```ini
# Application Port and Host
PORT=3000
NODE_ENV=production

# Database Connection (SQLite local or PostgreSQL production)
# For SQLite (default):
DATABASE_URL="file:./dev.db"
# For PostgreSQL / Supabase:
# DATABASE_URL="postgresql://user:password@host:5432/punjab_intel?schema=public"

# AI Inference Keys (Server-side only)
GEMINI_API_KEY=""
OPENROUTER_API_KEY=""

# Optional Custom Model Override
DEFAULT_AI_MODEL="gemini-2.5-pro"
```

---

## 3. Standard Production Deployment (Bare Metal / VM)

```bash
# 1. Clone repository
git clone https://github.com/organization/punjab-intelligence-project.git
cd punjab-intelligence-project

# 2. Install production dependencies
npm ci

# 3. Initialize Prisma ORM
npx prisma generate
npx prisma db push
node prisma/seed.mjs

# 4. Verify automated unit test suite
npm test

# 5. Build optimized production artifact
npm run build

# 6. Start production daemon with PM2 or systemd
npm run start
```

---

## 4. Database Migration to PostgreSQL / Supabase

To transition from the local development SQLite instance to a production PostgreSQL database:

1. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
2. Update `DATABASE_URL` in `.env` to your PostgreSQL connection string.
3. Run migrations and re-seed:
   ```bash
   npx prisma generate
   npx prisma db push
   node prisma/seed.mjs
   ```
All 14 models and relations will automatically synchronize with zero application code changes.

---

## 5. Production Health Check & Monitoring

- **Status Check Route**: Access `/` or `/dashboard` to verify client-side rendering.
- **AI Tool Verification Route**: Submit a POST request to `/api/ai/chat` with:
  ```json
  {
    "messages": [{ "role": "user", "content": "Ping" }],
    "provider": "fallback"
  }
  ```
- **Integrity Audit**: Execute the in-app database audit via `/dashboard/settings` to verify all 117 constituency baseline relations.
