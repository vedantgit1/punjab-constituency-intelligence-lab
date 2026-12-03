// Server-Side API Route Handler for AI Research Copilot
// Strictly keeps GEMINI_API_KEY and OPENROUTER_API_KEY server-side.
// Executes structured database tools before reasoning and returns cited evidence.

import { NextRequest, NextResponse } from 'next/server';
import { AIOrchestrator } from '@/lib/ai/orchestrator';
import { UserAISettings } from '@/lib/ai/types';

export const dynamic = 'force-dynamic';

const MAX_PROMPT_CHARS = 4000;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 20;
const hits = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(req: NextRequest): boolean {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now > entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  entry.count += 1;
  return entry.count <= RATE_LIMIT_MAX;
}

export async function POST(req: NextRequest) {
  if (!checkRateLimit(req)) {
    return NextResponse.json(
      { error: 'Rate limit exceeded. Please wait a minute before retrying.' },
      { status: 429 }
    );
  }
  try {
    const body = await req.json();
    const { prompt, contextAcNumber, settings } = body;

    if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
      return NextResponse.json(
        { error: 'Prompt is required and must be a non-empty string.' },
        { status: 400 }
      );
    }
    if (prompt.length > MAX_PROMPT_CHARS) {
      return NextResponse.json(
        { error: `Prompt exceeds maximum length of ${MAX_PROMPT_CHARS} characters.` },
        { status: 400 }
      );
    }

    const aiSettings: Partial<UserAISettings> = settings || {
      provider: 'fallback',
      selectedModelId: 'pcil-grounded-analyst',
      temperature: 0.2,
      thinkingBudget: 'low',
      maxOutputTokens: 2048,
      enableGrounding: true,
      isAiEnabled: true
    };

    const response = await AIOrchestrator.handleQuery(
      prompt,
      contextAcNumber,
      aiSettings
    );

    return NextResponse.json(response);
  } catch (err: any) {
    console.error('AI Chat Route Handler Error:', err);
    return NextResponse.json(
      {
        error: 'Internal analytical copilot error',
        details: err.message || 'Unknown error'
      },
      { status: 500 }
    );
  }
}
