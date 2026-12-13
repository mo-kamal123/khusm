"use client";

import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";

export function MotionNotice() {
  const { ready, enabled, setPreference } = useMotionPreference();
  if (!ready || enabled) return null;
  return (
    <div className="motion-notice">
      <div className="container"><span>Animations are off.</span><button type="button" onClick={() => setPreference("full")}>Enable motion <span aria-hidden="true">↗</span></button></div>
    </div>
  );
}
