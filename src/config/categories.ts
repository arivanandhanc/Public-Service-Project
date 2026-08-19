import type { CategoryKey } from '@/types';

export interface CategoryDef {
  key: CategoryKey;
  /** Emoji icon — lightweight, no image assets, renders on low-end devices. */
  icon: string;
  /** Keywords (multi-lingual, lowercase) used by the local classifier. */
  keywords: string[];
}

// Order shown in the wizard. `unknown` ("I don't know") is always offered last.
export const CATEGORIES: CategoryDef[] = [
  { key: 'roads', icon: '🛣️', keywords: ['road', 'pothole', 'street', 'சாலை', 'ரோடு', 'सड़क', 'ರಸ್ತೆ'] },
  { key: 'water', icon: '💧', keywords: ['water', 'tap', 'drinking', 'குடிநீர்', 'தண்ணீர்', 'पानी', 'नल', 'ನೀರು'] },
  { key: 'electricity', icon: '💡', keywords: ['electric', 'power', 'current', 'street light', 'மின்சாரம்', 'விளக்கு', 'बिजली', 'ವಿದ್ಯುತ್', 'ದೀಪ'] },
  { key: 'pension', icon: '👵', keywords: ['pension', 'ஓய்வூதியம்', 'पेंशन', 'ಪಿಂಚಣಿ'] },
  { key: 'ration', icon: '🌾', keywords: ['ration', 'pds', 'food', 'ரேஷன்', 'राशन', 'ರೇಷನ್'] },
  { key: 'police', icon: '🚓', keywords: ['police', 'fir', 'theft', 'harass', 'காவல்', 'पुलिस', 'ಪೊಲೀಸ್'] },
  { key: 'municipality', icon: '🏛️', keywords: ['municipal', 'garbage', 'drain', 'panchayat', 'நகராட்சி', 'நகராட்சி', 'नगरपालिका', 'ಪುರಸಭೆ'] },
  { key: 'govt_office', icon: '🏢', keywords: ['office', 'certificate', 'document', 'அலுவலகம்', 'कार्यालय', 'ಕಚೇರಿ'] },
  { key: 'education', icon: '🎓', keywords: ['school', 'college', 'scholarship', 'கல்வி', 'शिक्षा', 'ಶಿಕ್ಷಣ'] },
  { key: 'healthcare', icon: '🏥', keywords: ['hospital', 'health', 'doctor', 'medicine', 'சுகாதாரம்', 'स्वास्थ्य', 'ಆರೋಗ್ಯ'] },
  { key: 'employment', icon: '💼', keywords: ['job', 'employment', 'mgnrega', 'wages', 'வேலை', 'रोजगार', 'ಉದ್ಯೋಗ'] },
  { key: 'agriculture', icon: '🚜', keywords: ['farm', 'crop', 'agriculture', 'விவசாயம்', 'कृषि', 'ಕೃಷಿ'] },
  { key: 'transport', icon: '🚌', keywords: ['bus', 'transport', 'rto', 'license', 'போக்குவரத்து', 'परिवहन', 'ಸಾರಿಗೆ'] },
  { key: 'land', icon: '📜', keywords: ['land', 'property', 'patta', 'survey', 'நிலம்', 'भूमि', 'ಭೂಮಿ'] },
  { key: 'environment', icon: '🌳', keywords: ['pollution', 'environment', 'tree', 'சுற்றுச்சூழல்', 'पर्यावरण', 'ಪರಿಸರ'] },
  { key: 'social_welfare', icon: '🤝', keywords: ['welfare', 'scheme', 'benefit', 'சமூக', 'कल्याण', 'ಕಲ್ಯಾಣ'] },
  { key: 'other', icon: '📋', keywords: [] },
  { key: 'unknown', icon: '❓', keywords: [] },
];

export const CATEGORY_KEYS = CATEGORIES.map((c) => c.key);

export function getCategory(key: CategoryKey): CategoryDef {
  return CATEGORIES.find((c) => c.key === key) ?? CATEGORIES[CATEGORIES.length - 2];
}
