export const locales = ["en", "ar"];
export const defaultLocale = "en";
export const isLocale = (value) => locales.includes(value);
export const direction = (locale) => locale === "ar" ? "rtl" : "ltr";

export function i18nOptions(locale, resources) {
  return {
    lng: locale,
    supportedLngs: locales,
    fallbackLng: defaultLocale,
    defaultNS: "translation",
    resources,
    initAsync: false,
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  };
}

export function localizedPath(href, locale) {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const path = href.replace(/^\/(en|ar)(?=\/|#|\?|$)/, "").replace(/^\/(?=[#?]|$)/, "");
  return `/${locale}${path}`;
}
