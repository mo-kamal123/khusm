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

export default function MotionSettings() {
  const { preference, system, ready, setPreference } = useMotionPreference();
  return (
    <div className="motion-settings">
      <label htmlFor="motion-preference">Animations</label>
      <select id="motion-preference" aria-label="Animation preference" value={preference} onChange={(event) => setPreference(event.target.value)}>
        <option value="system">Use system setting</option>
        <option value="full">Full motion</option>
        <option value="reduced">Reduced motion</option>
      </select>
      {ready && preference === "system" && <span className="sr-only">System setting: {system === "reduced" ? "reduced motion" : "full motion"}.</span>}
    </div>
  );
}
