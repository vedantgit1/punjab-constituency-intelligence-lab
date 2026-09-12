// AI Model Router and Task Recommendation Layer for PCIL
// Dynamically routes analytical tasks to recommended models while leaving user in full control.

import { AIModelMeta, TaskType, ProviderId } from './types';

export const REGISTERED_MODELS: AIModelMeta[] = [
  // Google Gemini Provider Models
  {
    id: 'gemini-3.8-flash',
    name: 'Gemini 3.8 Flash',
    provider: 'gemini',
    isFree: false,
    contextLength: 1000000,
    capabilities: { functionCalling: true, structuredOutput: true, reasoning: true, vision: true },
    recommendedTasks: ['FAST_SUMMARY', 'DATA_QA', 'CHART_EXPLANATION', 'STATISTICAL_INTERPRETATION', 'DATA_QUALITY_AUDIT'],
    description: 'High-speed analytical reasoning with native function calling and grounded tool support.'
  },
  {
    id: 'gemini-3.7-flash',
    name: 'Gemini 3.7 Flash',
    provider: 'gemini',
    isFree: false,
    contextLength: 1000000,
    capabilities: { functionCalling: true, structuredOutput: true, reasoning: true, vision: true },
    recommendedTasks: ['FAST_SUMMARY', 'DATA_QA', 'CHART_EXPLANATION'],
    description: 'Ultra-fast low latency inference optimized for interactive querying.'
  },
  {
    id: 'gemini-3.1-pro',
    name: 'Gemini 3.1 Pro',
    provider: 'gemini',
    isFree: false,
    contextLength: 2000000,
    capabilities: { functionCalling: true, structuredOutput: true, reasoning: true, vision: true },
    recommendedTasks: ['MULTI_SOURCE_SYNTHESIS', 'LONG_RESEARCH_BRIEF', 'METHODOLOGY_CRITIQUE', 'REPORT_WRITING'],
    description: 'Maximum depth reasoning model for complex multi-source political research synthesis.'
  },

  // OpenRouter Provider Models
  {
    id: 'openrouter/free',
    name: 'OpenRouter Free Router (Dynamic Best Available)',
    provider: 'openrouter',
    isFree: true,
    contextLength: 128000,
    capabilities: { functionCalling: true, structuredOutput: true, reasoning: false, vision: false },
    recommendedTasks: ['FAST_SUMMARY', 'DATA_QA', 'CHART_EXPLANATION'],
    description: 'Routes automatically to currently available free models on OpenRouter.'
  },
  {
    id: 'meta-llama/llama-3.3-70b-instruct:free',
    name: 'Llama 3.3 70B Instruct (Free)',
    provider: 'openrouter',
    isFree: true,
    contextLength: 128000,
    capabilities: { functionCalling: true, structuredOutput: true, reasoning: false, vision: false },
    recommendedTasks: ['FAST_SUMMARY', 'DATA_QA', 'STATISTICAL_INTERPRETATION'],
    description: 'High-parameter open weights model via OpenRouter free tier.'
  },

  // Deterministic Grounded Fallback Provider
  {
    id: 'pcil-grounded-analyst',
    name: 'PCIL Deterministic Grounded Engine (Offline / Local)',
    provider: 'fallback',
    isFree: true,
    contextLength: 64000,
    capabilities: { functionCalling: true, structuredOutput: true, reasoning: true, vision: false },
    recommendedTasks: ['FAST_SUMMARY', 'DATA_QA', 'CHART_EXPLANATION', 'STATISTICAL_INTERPRETATION', 'MULTI_SOURCE_SYNTHESIS', 'LONG_RESEARCH_BRIEF', 'DATA_QUALITY_AUDIT', 'METHODOLOGY_CRITIQUE', 'REPORT_WRITING'],
    description: 'Zero external network dependency; direct execution of 14 repository tools with strict citation synthesis.'
  }
];

export class ModelRouter {
  static getRecommendedModelForTask(task: TaskType, preferredProvider: ProviderId = 'gemini'): AIModelMeta {
    const matching = REGISTERED_MODELS.filter(m => 
      m.provider === preferredProvider && m.recommendedTasks.includes(task)
    );

    if (matching.length > 0) return matching[0];

    // Fallback to any model matching task
    const anyMatching = REGISTERED_MODELS.filter(m => m.recommendedTasks.includes(task));
    return anyMatching.length > 0 ? anyMatching[0] : REGISTERED_MODELS[0];
  }

  static getModelById(modelId: string): AIModelMeta | undefined {
    return REGISTERED_MODELS.find(m => m.id === modelId);
  }

  static listModelsForProvider(provider: ProviderId): AIModelMeta[] {
    return REGISTERED_MODELS.filter(m => m.provider === provider);
  }
}
