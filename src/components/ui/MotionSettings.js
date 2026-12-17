"use client";

import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";
import { useTranslation } from "react-i18next";

export function MotionNotice() {
  const { t } = useTranslation();
  const { ready, enabled, setPreference } = useMotionPreference();
  if (!ready || enabled) return null;
  return (
    <div className="motion-notice">
      <div className="container"><span>{t("common.animationsOff")}</span><button type="button" onClick={() => setPreference("full")}>{t("common.enableMotion")} <span aria-hidden="true">↗</span></button></div>
    </div>
  );
}
