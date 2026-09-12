// Central AI Orchestrator for PCIL
// Directs queries to Gemini, OpenRouter, or Grounded Fallback based on user settings.

import { StructuredAIResponse, UserAISettings } from './types';
import { GeminiProvider } from './gemini-provider';
import { OpenRouterProvider } from './openrouter-provider';
import { GroundedFallbackProvider } from './fallback-provider';

export class AIOrchestrator {
  static async handleQuery(
    prompt: string,
    contextAcNumber?: number,
    settings?: Partial<UserAISettings>
  ): Promise<StructuredAIResponse> {
    const provider = settings?.provider || 'fallback';

    if (provider === 'gemini') {
      return GeminiProvider.query(prompt, contextAcNumber, settings);
    } else if (provider === 'openrouter') {
      return OpenRouterProvider.query(prompt, contextAcNumber, settings);
    } else {
      return GroundedFallbackProvider.query(prompt, contextAcNumber, settings);
    }
  }
}
