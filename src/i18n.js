import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import Backend from "i18next-http-backend";

i18n
  .use(Backend)
  .use(initReactI18next)
  .init({
    fallbackLng: "en",
    debug: false,
    ns: ["navbar"],
    defaultNS: "navbar",

    backend: {
      loadPath:
        import.meta.env.MODE === "production"
          ? "/vccc/locales/{{lng}}/{{ns}}.json"
          : "public/locales/{{lng}}/{{ns}}.json",
    },
  });

export default i18n;
