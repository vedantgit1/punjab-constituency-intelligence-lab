// OpenRouter Provider for PCIL
// Uses server-side OPENROUTER_API_KEY. Supports openrouter/free and dynamically configured models.
// Gracefully degrades to GroundedFallbackProvider if key is missing or model is unreachable.

import { StructuredAIResponse, UserAISettings } from './types';
import { GroundedFallbackProvider } from './fallback-provider';
import { ToolExecutor } from './tool-executor';

export class OpenRouterProvider {
  static async query(
    prompt: string,
    contextAcNumber?: number,
    settings?: Partial<UserAISettings>
  ): Promise<StructuredAIResponse> {
    const apiKey = process.env.OPENROUTER_API_KEY;
    const model = settings?.selectedModelId || 'openrouter/free';

    if (!apiKey) {
      return GroundedFallbackProvider.query(prompt, contextAcNumber, settings);
    }

    const startTime = Date.now();
    try {
      const targetAc = contextAcNumber || 18;
      const profile = await ToolExecutor.execute('get_constituency_profile', { ac_number: targetAc });
      const el = await ToolExecutor.execute('get_election_history', { ac_number: targetAc });

      const contextPayload = {
        activeConstituency: profile.data,
        electionTrajectory: el.data
      };

      const systemPrompt = `You are the Lead Political & Electoral Research Analyst for the Punjab Constituency Intelligence Lab (PCIL).
Answer using ONLY the grounded data below. Never hallucinate. If evidence is lacking, say "Insufficient evidence to conclude."
Format your response as valid JSON with keys: answer, observation, evidence (array), possibleExplanation, alternativeExplanation, confidence (HIGH/MEDIUM/LOW), confidenceRationale, whatWeStillDontKnow, sources (array of {title, type, citation}), limitations (array).`;

      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
          'HTTP-Referer': 'https://punjab-intelligence-lab.local',
          'X-Title': 'Punjab Constituency Intelligence Lab'
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: `GROUNDED DATA:\n${JSON.stringify(contextPayload)}\n\nUSER QUESTION: ${prompt}` }
          ],
          temperature: settings?.temperature ?? 0.2,
          max_tokens: settings?.maxOutputTokens ?? 2048,
          response_format: { type: 'json_object' }
        })
      });

      if (!response.ok) {
        console.warn(`OpenRouter API error ${response.status}. Falling back to grounded analyst.`);
        return GroundedFallbackProvider.query(prompt, contextAcNumber, settings);
      }

      const result = await response.json();
      const content = result.choices?.[0]?.message?.content;
      if (!content) throw new Error('Empty response from OpenRouter.');

      const parsed = JSON.parse(content);
      return {
        ...parsed,
        toolsExecuted: ['get_constituency_profile', 'get_election_history'],
        providerUsed: 'openrouter',
        modelUsed: result.model || model,
        latencyMs: Date.now() - startTime
      };
    } catch (err: any) {
      console.warn('OpenRouterProvider execution failed, using grounded fallback engine:', err.message);
      return GroundedFallbackProvider.query(prompt, contextAcNumber, settings);
    }
  }
}
