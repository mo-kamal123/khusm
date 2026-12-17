"use client";

import { useTranslation } from "react-i18next";
import { usePathname } from "next/navigation";
import { localizedPath } from "@/i18n/config";

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const pathname = usePathname();
  const target = i18n.language === "ar" ? "en" : "ar";

  function switchLanguage(event) {
    // A document navigation also resets scroll animations and the root direction.
    document.cookie = `khusm-locale=${target}; Path=/; Max-Age=31536000; SameSite=Lax`;
    event.currentTarget.href = `${localizedPath(pathname, target)}${window.location.search}${window.location.hash}`;
  }

  return (
    <a className="language-switcher" href={localizedPath(pathname, target)} lang={target} dir="ltr" hrefLang={target} aria-label={t("common.language")} title={t("common.language")} onClick={switchLanguage}>
      <svg className="language-switcher__flag" width="24" height="16" viewBox="0 0 60 40" aria-hidden="true" focusable="false">
        {target === "ar" ? <>
          <path fill="#ce1126" d="M0 0h60v40H0z" />
          <path fill="#fff" d="M0 13.333h60v13.334H0z" />
          <path fill="#000" d="M0 26.667h60V40H0z" />
          <path fill="#c09300" d="m30 16 2 2 4-1-1 7-3-2v3h-4v-3l-3 2-1-7 4 1z" />
        </> : <>
          <path fill="#012169" d="M0 0h60v40H0z" />
          <path stroke="#fff" strokeWidth="8" d="m0 0 60 40M60 0 0 40" />
          <path stroke="#c8102e" strokeWidth="3" d="m0 0 60 40M60 0 0 40" />
          <path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60" />
          <path stroke="#c8102e" strokeWidth="7" d="M30 0v40M0 20h60" />
        </>}
      </svg>
      <span className="language-switcher__symbol" aria-hidden="true">{target === "ar" ? "ع" : "A"}</span>
    </a>
  );
}
