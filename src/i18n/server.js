import "server-only";
import { cache } from "react";
import { createInstance } from "i18next";
import en from "./locales/en";
import ar from "./locales/ar.json";
import { i18nOptions } from "./config";
import previews from "./locales/previews";

export const resources = { en: { translation: { ...en, preview: previews.en } }, ar: { translation: { ...ar, preview: previews.ar } } };

// A separate instance per locale/render avoids cross-request language changes.
export const getTranslations = cache(async (locale) => {
  const instance = createInstance();
  await instance.init(i18nOptions(locale, resources));
  return instance.getFixedT(locale);
});
