"use client";

import { createContext, useContext, useEffect, useMemo, useSyncExternalStore } from "react";

const storageKey = "khusm-motion-preference";
const changeEvent = "khusm:motion-preference";
const MotionPreferenceContext = createContext(null);
let fallbackPreference = "full";

function readPreference() {
  try {
    const value = localStorage.getItem(storageKey);
    return ["full", "reduced", "system"].includes(value) ? value : "full";
  } catch {
    return fallbackPreference;
  }
}

function snapshot() {
  return `${readPreference()}:${window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "reduced" : "full"}`;
}

function subscribe(callback) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  window.addEventListener("storage", callback);
  window.addEventListener(changeEvent, callback);
  return () => {
    query.removeEventListener("change", callback);
    window.removeEventListener("storage", callback);
    window.removeEventListener(changeEvent, callback);
  };
}

const serverSnapshot = () => "full:pending";

function setPreference(value) {
  if (!["system", "full", "reduced"].includes(value)) return;
  fallbackPreference = value;
  try { localStorage.setItem(storageKey, value); } catch { /* Keep the choice for this session. */ }
  window.dispatchEvent(new Event(changeEvent));
}

export function useMotionPreference() {
  return useContext(MotionPreferenceContext);
}

export default function MotionPreferenceProvider({ children }) {
  const value = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const [preference, system] = value.split(":");
  const ready = system !== "pending";
  const enabled = ready && (preference === "full" || (preference === "system" && system === "full"));
  useEffect(() => {
    if (!ready) return;
    document.documentElement.dataset.motion = enabled ? "full" : "reduced";
    return () => { delete document.documentElement.dataset.motion; };
  }, [ready, enabled]);
  const context = useMemo(() => ({ preference, system, ready, enabled, setPreference }), [preference, system, ready, enabled]);
  return <MotionPreferenceContext.Provider value={context}>{children}</MotionPreferenceContext.Provider>;
}
