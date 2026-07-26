import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en/translation.json";
import fa from "./locales/fa/translation.json";

const savedLanguage = typeof window !== "undefined" ? localStorage.getItem("lang") || "fa" : "fa";

i18next.use(initReactI18next).init({
    resources: {
        en: {
            translation: en,
        },
        fa: {
            translation: fa,
        },
    },
    lng: savedLanguage,
    fallbackLng: "fa",
    interpolation: {
        escapeValue: false,
    },
});

if (typeof document !== "undefined") {
    document.documentElement.lang = savedLanguage;
}

export default i18next;
