"use client";

import { useState } from "react";
import { createInstance } from "i18next";
import { I18nextProvider } from "react-i18next";
import { i18nOptions } from "@/i18n/config";

export default function I18nProvider({ locale, resources, children }) {
  const [instance] = useState(() => {
    const i18n = createInstance();
    // Bundled resources initialize synchronously on both server and client.
    i18n.init(i18nOptions(locale, resources));
    return i18n;
  });
  return <I18nextProvider i18n={instance}>{children}</I18nextProvider>;
}
