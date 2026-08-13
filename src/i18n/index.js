import 'intl-pluralrules';
import { initReactI18next } from 'react-i18next';
import i18next from 'i18next';
import { defaultLng, languageResources } from './languageConfig';

i18next.use(initReactI18next).init({
  resources: languageResources,
  lng: defaultLng,
  fallbackLng: defaultLng,
  interpolation: {
    escapeValue: false,
  },
});

export default i18next;
