// Server-Side API Route Handler for AI Research Copilot
// Strictly keeps GEMINI_API_KEY and OPENROUTER_API_KEY server-side.
// Executes structured database tools before reasoning and returns cited evidence.

import { NextRequest, NextResponse } from 'next/server';
import { AIOrchestrator } from '@/lib/ai/orchestrator';
import { UserAISettings } from '@/lib/ai/types';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { prompt, contextAcNumber, settings } = body;

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Prompt is required and must be a non-empty string.' },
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
