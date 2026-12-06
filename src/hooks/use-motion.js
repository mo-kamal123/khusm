"use client";

import { gsap, useGSAP } from "@/lib/gsap";
import { animationConfig } from "@/lib/animation-config";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";

// All created animations belong to this component and media-query lifecycle.
export function useMotion(scope, setup, dependencies = []) {
  const { enabled } = useMotionPreference();
  useGSAP(() => {
    if (!enabled) return;
    const media = gsap.matchMedia();
    media.add({ ...animationConfig.media, motion: "all" }, (context) => {
      return setup(context.conditions);
    }, scope);
    return () => media.revert();
  }, { scope, dependencies: [enabled, ...dependencies], revertOnUpdate: true });
}
