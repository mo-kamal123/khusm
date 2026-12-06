"use client";

import { gsap, useGSAP } from "@/lib/gsap";
import { animationConfig } from "@/lib/animation-config";

// All created animations belong to this component and media-query lifecycle.
export function useMotion(scope, setup, dependencies = []) {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add(animationConfig.media, (context) => {
      if (!context.conditions.motion) return;
      return setup(context.conditions);
    }, scope);
    return () => media.revert();
  }, { scope, dependencies, revertOnUpdate: true });
}
