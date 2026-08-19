// Shared domain types for JanSeva.

export type LocaleCode =
  | 'en'
  | 'hi'
  | 'ta'
  | 'kn'
  | 'te'
  | 'ml'
  | 'mr'
  | 'bn'
  | 'gu'
  | 'pa'
  | 'or'
  | 'as'
  | 'ur';

/** A grievance category key. Labels are resolved through i18n. */
export type CategoryKey =
  | 'roads'
  | 'water'
  | 'electricity'
  | 'pension'
  | 'ration'
  | 'police'
  | 'municipality'
  | 'govt_office'
  | 'education'
  | 'healthcare'
  | 'employment'
  | 'agriculture'
  | 'transport'
  | 'land'
  | 'environment'
  | 'social_welfare'
  | 'other'
  | 'unknown';

/** Who the complaint is about — drives CPGRAMS suitability. */
export type SubjectOfComplaint =
  | 'central_govt'
  | 'state_govt'
  | 'local_body'
  | 'private_company'
  | 'individual'
  | 'police'
  | 'court'
  | 'unknown';

export interface PreviousComplaint {
  complained: 'yes' | 'no' | 'unsure';
  where?: string;
  approxDate?: string;
  referenceNumber?: string;
  response?: string;
}

export interface LocationInfo {
  state?: string;
  district?: string;
  taluk?: string;
  locality?: string;
  freeText?: string;
}

export interface GrievanceInput {
  language: LocaleCode;
  category: CategoryKey;
  description: string;
  location: LocationInfo;
  previous: PreviousComplaint;
  requestedAction?: string;
  // Optional contact info the citizen chooses to include in the draft.
  contactName?: string;
  contactPhone?: string;
  contactEmail?: string;
  assistedBy?: string; // name of helper, if "someone is helping me"
}

export type Channel =
  | 'cpgrams'
  | 'local_body'
  | 'state_portal'
  | 'police'
  | 'consumer'
  | 'court'
  | 'emergency'
  | 'unknown';

export interface GuidanceResult {
  channel: Channel;
  isEmergency: boolean;
  cpgramsSuitable: 'likely' | 'maybe' | 'unlikely';
  /** Plain-language explanation shown to the citizen. */
  explanationKey: string;
  /** Interpolation values for the explanation. */
  explanationVars?: Record<string, string>;
  suggestedAuthorityId?: string;
  officialLinkIds: string[];
  confidence: 'low' | 'medium' | 'high';
}

export interface GrievanceDraft {
  subject: string;
  simple: string;
  formal: string;
}

/** Result of the pre-submission quality check. */
export interface QualityCheck {
  ready: boolean;
  missing: string[]; // i18n keys for missing items
  present: string[];
}
