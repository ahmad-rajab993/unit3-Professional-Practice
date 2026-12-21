import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./Locales/en.json";
import ar from "./Locales/ar.json";
import tr from "./Locales/tr.json";
import LanguageDetector from "i18next-browser-languagedetector";

// the translations (the next section moves them into files)
const resources = {
  en: {
    translation: en,
  },
  ar: {
    translation: ar,
  },
  tr: {
    translation: tr,
  },
};

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    supportedLngs: ["ar", "en", "tr"],
    resources,
    detection: {
      order: ["localStorage", "navigator"],
      lookupLocalStorage: "i18nextLng",
    },

    fallbackLng: "en",
    interpolation: {
      // React escapes what it renders; escape t() output yourself
      // before dangerouslySetInnerHTML
      escapeValue: false,
    },
  });

export default i18n;
