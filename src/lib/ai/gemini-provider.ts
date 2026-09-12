// Google Gemini Provider for PCIL
// Uses server-side GEMINI_API_KEY. Supports Gemini 3-series models (gemini-3.8-flash, 3.7-flash, 3.1-pro).
// Gracefully degrades to GroundedFallbackProvider if key is missing or model is unreachable.

import { StructuredAIResponse, UserAISettings } from './types';
import { GroundedFallbackProvider } from './fallback-provider';
import { ToolExecutor } from './tool-executor';

export class GeminiProvider {
  static async query(
    prompt: string,
    contextAcNumber?: number,
    settings?: Partial<UserAISettings>
  ): Promise<StructuredAIResponse> {
    const apiKey = process.env.GEMINI_API_KEY;
    const model = settings?.selectedModelId || 'gemini-3.8-flash';

    if (!apiKey) {
      // Graceful fallback to deterministic grounded engine
      return GroundedFallbackProvider.query(prompt, contextAcNumber, settings);
    }

    const startTime = Date.now();
    try {
      // First execute relevant tools to ensure non-hallucinated grounding data
      const targetAc = contextAcNumber || 18;
      const profile = await ToolExecutor.execute('get_constituency_profile', { ac_number: targetAc });
      const el = await ToolExecutor.execute('get_election_history', { ac_number: targetAc });
      const demo = await ToolExecutor.execute('get_demographics', { ac_number: targetAc });

      const systemInstruction = `You are the Lead Political & Electoral Research Analyst for the Punjab Constituency Intelligence Lab (PCIL).
Your task is to answer the user question using ONLY the verified facts and data provided below.
CRITICAL RULES:
1. NEVER hallucinate or fabricate election statistics, candidates, vote shares, demographic figures, URLs, or news sources.
2. If evidence is insufficient, say explicitly: "Insufficient evidence to conclude."
3. Distinctly honor data provenance:
   - VERIFIED PUBLIC DATA (ECI statistical returns, Census 2011 Primary Census Abstract)
   - DERIVED / ESTIMATED (Calculated metrics like Competitiveness Index or post-2011 population growth)
   - DEMO / SYNTHETIC DATA (Simulated CATI survey responses)
4. Never mix Assembly (Vidhan Sabha) and Parliamentary (Lok Sabha) electoral metrics.
5. Return your answer in valid JSON matching this schema:
{
  "answer": "string",
  "observation": "string",
  "evidence": ["string"],
  "possibleExplanation": "string",
  "alternativeExplanation": "string",
  "confidence": "HIGH" | "MEDIUM" | "LOW" | "INSUFFICIENT_EVIDENCE",
  "confidenceRationale": "string",
  "whatWeStillDontKnow": "string",
  "sources": [{"title": "string", "type": "string", "citation": "string"}],
  "limitations": ["string"]
}`;

      const contextPayload = {
        activeConstituency: profile.data,
        electionTrajectory: el.data,
        demographicData: demo.data
      };

      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [
                { text: `${systemInstruction}\n\nGROUNDED APPLICATION CONTEXT:\n${JSON.stringify(contextPayload, null, 2)}\n\nUSER QUESTION: ${prompt}` }
              ]
            }
          ],
          generationConfig: {
            temperature: settings?.temperature ?? 0.2,
            maxOutputTokens: settings?.maxOutputTokens ?? 2048,
            responseMimeType: 'application/json'
          }
        })
      });

      if (!response.ok) {
        console.warn(`Gemini API error ${response.status}: ${await response.text()}. Falling back to grounded analyst.`);
        return GroundedFallbackProvider.query(prompt, contextAcNumber, settings);
      }

      const resultJson = await response.json();
      const rawText = resultJson.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) throw new Error('Empty response from Gemini API.');

      const parsed = JSON.parse(rawText);
      return {
        ...parsed,
        toolsExecuted: ['get_constituency_profile', 'get_election_history', 'get_demographics'],
        providerUsed: 'gemini',
        modelUsed: model,
        latencyMs: Date.now() - startTime
      };
    } catch (err: any) {
      console.warn('GeminiProvider execution failed, using grounded fallback engine:', err.message);
      return GroundedFallbackProvider.query(prompt, contextAcNumber, settings);
    }
  }
}
