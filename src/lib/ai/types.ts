// AI Architecture Types and Provider Interfaces for PCIL

export type ProviderId = 'gemini' | 'openrouter' | 'fallback';

export interface AIModelMeta {
  id: string;
  name: string;
  provider: ProviderId;
  isFree: boolean;
  contextLength: number;
  capabilities: {
    functionCalling: boolean;
    structuredOutput: boolean;
    reasoning: boolean;
    vision: boolean;
  };
  recommendedTasks: TaskType[];
  description: string;
}

export type TaskType = 
  | 'FAST_SUMMARY'
  | 'DATA_QA'
  | 'CHART_EXPLANATION'
  | 'STATISTICAL_INTERPRETATION'
  | 'MULTI_SOURCE_SYNTHESIS'
  | 'LONG_RESEARCH_BRIEF'
  | 'DATA_QUALITY_AUDIT'
  | 'METHODOLOGY_CRITIQUE'
  | 'REPORT_WRITING';

export interface UserAISettings {
  provider: ProviderId;
  selectedModelId: string;
  fallbackModelId: string;
  temperature: number; // 0.0 - 1.0 (default 0.2 for analytical rigor)
  thinkingBudget: 'off' | 'low' | 'medium' | 'high';
  maxOutputTokens: number;
  enableGrounding: boolean;
  isAiEnabled: boolean;
}

export interface ToolCallRequest {
  toolName: string;
  arguments: Record<string, any>;
}

export interface ToolExecutionResult {
  toolName: string;
  success: boolean;
  data: any;
  provenance: 'VERIFIED_PUBLIC' | 'DERIVED_ESTIMATED' | 'DEMO_SYNTHETIC';
  sourceCitation: string;
  error?: string;
}

export interface StructuredAIResponse {
  answer: string;
  observation?: string;
  evidence: string[];
  possibleExplanation?: string;
  alternativeExplanation?: string;
  confidence: 'HIGH' | 'MEDIUM' | 'LOW' | 'INSUFFICIENT_EVIDENCE';
  confidenceRationale: string;
  whatWeStillDontKnow: string;
  sources: {
    title: string;
    type: string;
    citation: string;
  }[];
  limitations: string[];
  toolsExecuted: string[];
  providerUsed: ProviderId;
  modelUsed: string;
  latencyMs: number;
}
