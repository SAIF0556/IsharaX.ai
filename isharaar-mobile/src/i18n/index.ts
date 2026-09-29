/**
 * Hindi/English UI strings (Frontend Tech Doc FE-1.4).
 *
 * REVIEW STATUS: hi.json is a draft. It must be reviewed by a Hindi-literate Deaf educator
 * before the pilot; the UI copy must not ship machine- or engineer-translated.
 * Never use the term "hearing impaired" in user-facing text.
 */
import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import type { AppLanguage } from '@/data/kv/settings';
import en from '@/i18n/en.json';
import hi from '@/i18n/hi.json';

export const resources = {
  en: { translation: en },
  hi: { translation: hi },
} as const;

let initialised = false;

export function initI18n(language: AppLanguage): typeof i18next {
  if (!initialised) {
    i18next.use(initReactI18next).init({
      resources,
      lng: language,
      fallbackLng: 'en',
      interpolation: { escapeValue: false },
      initAsync: false,
    });
    initialised = true;
  } else if (i18next.language !== language) {
    i18next.changeLanguage(language);
  }
  return i18next;
}

export function setI18nLanguage(language: AppLanguage): void {
  i18next.changeLanguage(language);
}

export { useTranslation } from 'react-i18next';
