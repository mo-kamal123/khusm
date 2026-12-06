"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

const getSnapshot = () => window.scrollY > 32;
const getServerSnapshot = () => false;

export function useScrolled() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
