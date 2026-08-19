import type { CategoryKey, Channel, GrievanceInput, GuidanceResult, SubjectOfComplaint } from '@/types';
import { classifyCategory, detectEmergency } from './classify';
import { STATE_TO_LOCALE } from '@/i18n/config';

/**
 * Grievance Guidance Engine.
 *
 * Deterministic and conservative. It NEVER blindly routes everyone to CPGRAMS.
 * It explains which channel is likely appropriate, admits uncertainty, and
 * always offers official resources. No fabricated authorities.
 */

// Categories that are usually handled by local bodies (municipality/panchayat)
// as the appropriate FIRST step, not CPGRAMS.
const LOCAL_BODY_CATEGORIES: CategoryKey[] = [
  'roads',
  'water',
  'electricity',
  'municipality',
  'environment',
];

// Categories that commonly map to Central Government schemes/departments and
// may be suitable for CPGRAMS (still framed cautiously).
const CENTRAL_LEANING_CATEGORIES: CategoryKey[] = ['pension'];

function channelFromSubject(subject: SubjectOfComplaint): Channel | null {
  switch (subject) {
    case 'central_govt':
      return 'cpgrams';
    case 'state_govt':
      return 'state_portal';
    case 'local_body':
      return 'local_body';
    case 'private_company':
      return 'consumer';
    case 'police':
      return 'police';
    case 'court':
      return 'court';
    default:
      return null;
  }
}

export interface GuidanceOptions {
  /** Explicit "who is this about" answer from the guide tool, if available. */
  subject?: SubjectOfComplaint;
}

export function analyzeGrievance(input: GrievanceInput, opts: GuidanceOptions = {}): GuidanceResult {
  const text = `${input.description} ${input.requestedAction ?? ''}`.trim();

  // 1. Emergency short-circuit — safety first.
  if (detectEmergency(text)) {
    return {
      channel: 'emergency',
      isEmergency: true,
      cpgramsSuitable: 'unlikely',
      explanationKey: 'emergency.body',
      officialLinkIds: [],
      confidence: 'high',
    };
  }

  // 2. If the user explicitly told us who it's about (guide tool), respect it.
  const category =
    input.category && input.category !== 'unknown'
      ? input.category
      : classifyCategory(text).category;

  const subjectChannel = opts.subject ? channelFromSubject(opts.subject) : null;

  let channel: Channel = subjectChannel ?? 'unknown';
  let cpgramsSuitable: GuidanceResult['cpgramsSuitable'] = 'maybe';
  let confidence: GuidanceResult['confidence'] = 'medium';

  if (!subjectChannel) {
    if (LOCAL_BODY_CATEGORIES.includes(category)) {
      channel = 'local_body';
      cpgramsSuitable = 'unlikely';
    } else if (CENTRAL_LEANING_CATEGORIES.includes(category)) {
      channel = 'cpgrams';
      cpgramsSuitable = 'likely';
    } else if (category === 'police') {
      channel = 'police';
      cpgramsSuitable = 'unlikely';
    } else if (category === 'unknown') {
      channel = 'unknown';
      cpgramsSuitable = 'maybe';
      confidence = 'low';
    } else {
      // Government office / education / healthcare / etc. — depends on whether
      // it's central or state. We stay cautious and mark it "maybe".
      channel = 'unknown';
      cpgramsSuitable = 'maybe';
      confidence = 'low';
    }
  } else {
    cpgramsSuitable =
      subjectChannel === 'cpgrams' ? 'likely' : subjectChannel === 'state_portal' ? 'maybe' : 'unlikely';
    confidence = 'high';
  }

  // 3. Escalation nudge: if a previous complaint exists and it's a local matter,
  // CPGRAMS / state portal may become more relevant as an escalation.
  if (input.previous.complained === 'yes' && channel === 'local_body') {
    cpgramsSuitable = 'maybe';
  }

  const officialLinkIds = officialLinksFor(channel, input);

  return {
    channel,
    isEmergency: false,
    cpgramsSuitable,
    explanationKey: `guidance.channel.${channel}`,
    suggestedAuthorityId: officialLinkIds[0],
    officialLinkIds,
    confidence,
  };
}

function officialLinksFor(channel: Channel, input: GrievanceInput): string[] {
  const links: string[] = [];
  switch (channel) {
    case 'cpgrams':
      links.push('cpgrams');
      if (input.category === 'pension') links.push('pension_cpengrams');
      break;
    case 'consumer':
      links.push('consumer_helpline');
      break;
    case 'state_portal':
    case 'local_body': {
      // Suggest the state portal if we recognise the state.
      const state = input.location.state;
      if (state === 'Karnataka') links.push('karnataka_ipgrs');
      else if (state === 'Tamil Nadu') links.push('tn_cmcell');
      links.push('india_gov');
      break;
    }
    case 'police':
      links.push('india_gov');
      break;
    case 'unknown':
      links.push('cpgrams', 'india_gov');
      break;
    default:
      break;
  }
  return links;
}

/** Suggest a regional language for a given state (for location-based prompts). */
export function suggestedLocaleForState(state?: string) {
  return state ? STATE_TO_LOCALE[state] : undefined;
}
