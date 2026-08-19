import type { CategoryKey, GrievanceDraft, LocaleCode } from '@/types';

/** Structured details an AI provider may extract from free-text. */
export interface ExtractedDetails {
  category?: CategoryKey;
  summary?: string;
  location?: string;
  approxDate?: string;
  hasPreviousComplaint?: boolean;
  referenceNumber?: string;
  requestedAction?: string;
  /** Follow-up questions the provider thinks are worth asking (i18n-free text). */
  followUps?: string[];
}

/**
 * Provider abstraction. Implementations must NEVER be given the ability to
 * fabricate government facts, authorities, or reference numbers — see the
 * hardened system prompt used by remote providers. The local provider is
 * purely heuristic and cannot hallucinate.
 */
export interface AIProvider {
  readonly name: string;
  /** Whether this provider is usable (e.g. has a key configured). */
  readonly available: boolean;
  extract(text: string, locale: LocaleCode): Promise<ExtractedDetails>;
  /**
   * Optionally improve wording of an already-generated, factual draft. Must not
   * add new claims — only rephrase. Returning the input unchanged is valid.
   */
  enhanceDraft(draft: GrievanceDraft, locale: LocaleCode): Promise<GrievanceDraft>;
}

export type AIProviderName = 'local' | 'anthropic' | 'openai' | 'google';
