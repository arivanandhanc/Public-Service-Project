// NOTE: This module reads server-only environment variables (API keys). It must
// only be imported from server code (API routes / server actions). It is never
// imported by a Client Component, so keys never reach the browser bundle.
import type { AIProvider, AIProviderName } from './types';
import { LocalAIProvider } from './providers/local';
import { AnthropicProvider } from './providers/anthropic';

/**
 * Server-side AI provider factory. Selected via AI_PROVIDER. Falls back to the
 * local deterministic provider whenever the configured provider is unavailable
 * (e.g. missing key), so the app always works.
 *
 * The `server-only` import guarantees this module — and therefore any API key
 * it reads — can never be bundled into client code.
 */
export function getAIProvider(): AIProvider {
  const name = (process.env.AI_PROVIDER as AIProviderName) || 'local';
  switch (name) {
    case 'anthropic': {
      const p = new AnthropicProvider();
      return p.available ? p : new LocalAIProvider();
    }
    // 'openai' and 'google' implementations can be added here following the
    // same AIProvider contract. Until then they degrade to local.
    case 'openai':
    case 'google':
    case 'local':
    default:
      return new LocalAIProvider();
  }
}
