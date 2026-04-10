import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import translation files
import enTranslations from '../locales/en/translation.json';
import jpTranslations from '../locales/jp/translation.json';

i18n
  // Pass the i18n instance to react-i18next
  .use(initReactI18next)
  // Initialize i18next
  .init({
    resources: {
      en: {
        translation: enTranslations,
      },
      jp: {
        translation: jpTranslations,
      },
    },
    lng: 'jp', // Default language
    fallbackLng: 'en',
    defaultNS: 'translation',
    ns: 'translation',
    
    interpolation: {
      escapeValue: false, // React already escapes values
    },
  });

export default i18n;

