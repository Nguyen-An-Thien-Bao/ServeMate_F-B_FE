import { useTranslation as useI18nTranslation } from 'react-i18next';

/**
 * Custom hook for i18n translation
 * Provides a convenient wrapper around react-i18next's useTranslation hook
 */
export const useI18n = () => {
  const { t, i18n } = useI18nTranslation();

  const changeLanguage = (lang: 'en' | 'jp') => {
    i18n.changeLanguage(lang);
  };

  const currentLanguage = i18n.language as 'en' | 'jp';

  return {
    t,
    changeLanguage,
    currentLanguage,
    i18n,
  };
};

/**
 * Re-export useTranslation from react-i18next for direct usage if needed
 */
export { useTranslation } from 'react-i18next';

