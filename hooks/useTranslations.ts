import { translations } from '../lib/translations';

// A simple translation hook that returns the correct dictionary
// based on the provided language code. Falls back to English.
export const useTranslations = (languageCode?: string) => {
  const langKey = languageCode as keyof typeof translations;
  if (langKey && langKey in translations) {
    return translations[langKey];
  }
  return translations['en-GB']; // Default to English
};