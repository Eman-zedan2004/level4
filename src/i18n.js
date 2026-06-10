import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import english from "./language/en.json";
import arabic from "./language/ar.json";
import french from "./language/fr.json";

const resources = {
  en: {
    translation: english,
  },
  ar: {
    translation: arabic,
  },
  fr: {
    translation: french,
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,

    detection: {
      order: ["localStorage", "htmlTag"],
      caches: ["localStorage"],
    },

    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
