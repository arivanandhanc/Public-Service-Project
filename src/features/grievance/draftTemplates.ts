import type { LocaleCode } from '@/types';

/**
 * Sentence scaffolding for generated grievances, per language. The citizen's
 * own words (already in their language) are slotted in; these are only the
 * connective, respectful phrases. Kept centralized so translations are easy to
 * extend. English is the fallback.
 *
 * Placeholders: {issue} {location} {date} {where} {response} {action}
 */
export interface DraftTemplate {
  subjectPrefix: string;
  openingSimple: string; // "There is a problem: {issue}"
  openingFormal: string;
  location: string; // "This is happening in {location}."
  previous: string; // "I had already complained at {where}..."
  previousDate: string; // " on/around {date}"
  response: string; // "The response I received was: {response}."
  noResolution: string; // "The problem is still not resolved."
  requestSimple: string; // "Please {action}."
  requestFormal: string;
  closingSimple: string;
  closingFormal: string;
}

const en: DraftTemplate = {
  subjectPrefix: 'Grievance regarding',
  openingSimple: 'I want to report a problem: {issue}',
  openingFormal:
    'I wish to respectfully bring the following grievance to your attention: {issue}',
  location: 'This concerns {location}.',
  previous: 'I had already raised this at {where}',
  previousDate: ' around {date}',
  response: 'The response I received was: {response}.',
  noResolution: 'Despite this, the matter remains unresolved.',
  requestSimple: 'Please help resolve this: {action}',
  requestFormal: 'I respectfully request the following action: {action}',
  closingSimple: 'Thank you for your help.',
  closingFormal: 'I would be grateful for your timely intervention. Thank you.',
};

const hi: DraftTemplate = {
  subjectPrefix: 'शिकायत:',
  openingSimple: 'मैं एक समस्या बताना चाहता/चाहती हूँ: {issue}',
  openingFormal: 'मैं आपके ध्यान में निम्नलिखित शिकायत सादर प्रस्तुत करना चाहता/चाहती हूँ: {issue}',
  location: 'यह {location} से संबंधित है।',
  previous: 'मैंने यह शिकायत पहले {where} पर की थी',
  previousDate: ' लगभग {date} को',
  response: 'मुझे यह जवाब मिला: {response}।',
  noResolution: 'इसके बावजूद, समस्या अभी तक हल नहीं हुई है।',
  requestSimple: 'कृपया इसे हल करने में मदद करें: {action}',
  requestFormal: 'मैं सादर निम्नलिखित कार्रवाई का अनुरोध करता/करती हूँ: {action}',
  closingSimple: 'आपकी मदद के लिए धन्यवाद।',
  closingFormal: 'आपके समय पर हस्तक्षेप के लिए आभारी रहूँगा/रहूँगी। धन्यवाद।',
};

const ta: DraftTemplate = {
  subjectPrefix: 'குறை:',
  openingSimple: 'நான் ஒரு பிரச்சினையை தெரிவிக்க விரும்புகிறேன்: {issue}',
  openingFormal: 'பின்வரும் குறையை உங்கள் கவனத்திற்கு மரியாதையுடன் சமர்ப்பிக்கிறேன்: {issue}',
  location: 'இது {location} தொடர்பானது.',
  previous: 'இதை நான் ஏற்கனவே {where} இல் தெரிவித்தேன்',
  previousDate: ' சுமார் {date} அன்று',
  response: 'எனக்கு கிடைத்த பதில்: {response}.',
  noResolution: 'இருப்பினும், பிரச்சினை இன்னும் தீர்க்கப்படவில்லை.',
  requestSimple: 'இதைத் தீர்க்க உதவுங்கள்: {action}',
  requestFormal: 'பின்வரும் நடவடிக்கையை மரியாதையுடன் கோருகிறேன்: {action}',
  closingSimple: 'உங்கள் உதவிக்கு நன்றி.',
  closingFormal: 'உரிய நேரத்தில் நடவடிக்கை எடுத்தால் நன்றியுடன் இருப்பேன். நன்றி.',
};

const kn: DraftTemplate = {
  subjectPrefix: 'ದೂರು:',
  openingSimple: 'ನಾನು ಒಂದು ಸಮಸ್ಯೆಯನ್ನು ವರದಿ ಮಾಡಲು ಬಯಸುತ್ತೇನೆ: {issue}',
  openingFormal: 'ಈ ಕೆಳಗಿನ ಕುಂದುಕೊರತೆಯನ್ನು ನಿಮ್ಮ ಗಮನಕ್ಕೆ ಗೌರವಪೂರ್ವಕವಾಗಿ ಸಲ್ಲಿಸುತ್ತೇನೆ: {issue}',
  location: 'ಇದು {location} ಗೆ ಸಂಬಂಧಿಸಿದೆ.',
  previous: 'ಇದನ್ನು ನಾನು ಈಗಾಗಲೇ {where} ನಲ್ಲಿ ತಿಳಿಸಿದ್ದೆ',
  previousDate: ' ಸುಮಾರು {date} ರಂದು',
  response: 'ನನಗೆ ಸಿಕ್ಕ ಪ್ರತಿಕ್ರಿಯೆ: {response}.',
  noResolution: 'ಆದರೂ, ಸಮಸ್ಯೆ ಇನ್ನೂ ಪರಿಹಾರವಾಗಿಲ್ಲ.',
  requestSimple: 'ದಯವಿಟ್ಟು ಇದನ್ನು ಪರಿಹರಿಸಲು ಸಹಾಯ ಮಾಡಿ: {action}',
  requestFormal: 'ಈ ಕೆಳಗಿನ ಕ್ರಮವನ್ನು ಗೌರವಪೂರ್ವಕವಾಗಿ ಕೋರುತ್ತೇನೆ: {action}',
  closingSimple: 'ನಿಮ್ಮ ಸಹಾಯಕ್ಕೆ ಧನ್ಯವಾದಗಳು.',
  closingFormal: 'ಸಕಾಲಿಕ ಕ್ರಮಕ್ಕಾಗಿ ಕೃತಜ್ಞನಾಗಿರುತ್ತೇನೆ. ಧನ್ಯವಾದಗಳು.',
};

const TEMPLATES: Partial<Record<LocaleCode, DraftTemplate>> = { en, hi, ta, kn };

export function getDraftTemplate(locale: LocaleCode): DraftTemplate {
  return TEMPLATES[locale] ?? en;
}
