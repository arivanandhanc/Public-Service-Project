import type { AIProvider, ExtractedDetails } from '../types';
import type { GrievanceDraft, LocaleCode } from '@/types';
import { classifyCategory, extractReference } from '@/features/grievance/classify';

/**
 * Local, deterministic AI provider. No network, no keys, no hallucination.
 * This is the DEFAULT so the whole product works out of the box and offline.
 * It uses heuristics only and never fabricates authorities or facts.
 */
export class LocalAIProvider implements AIProvider {
  readonly name = 'local';
  readonly available = true;

  async extract(text: string, _locale: LocaleCode): Promise<ExtractedDetails> {
    const { category } = classifyCategory(text);
    const ref = extractReference(text);
    const previousMentioned = /(already|complain|पहले|शिकायत|முன்பு|புகார்|ಈಗಾಗಲೇ|ದೂರು)/i.test(text);
    // First sentence as a naive summary.
    const summary = text.split(/[.!?।]\s/)[0]?.slice(0, 200);
    return {
      category,
      summary,
      referenceNumber: ref,
      hasPreviousComplaint: previousMentioned || Boolean(ref),
    };
  }

  async enhanceDraft(draft: GrievanceDraft, _locale: LocaleCode): Promise<GrievanceDraft> {
    // The template draft is already clean and factual; nothing to add.
    return draft;
  }
}
