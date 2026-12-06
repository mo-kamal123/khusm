"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { animationConfig } from "@/lib/animation-config";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";

export default function HeroMotion({ children }) {
  const root = useRef(null);
  const { enabled } = useMotionPreference();
  useGSAP(() => {
    if (!enabled) return;
    const media = gsap.matchMedia();
    media.add({ all: "all", desktop: "(min-width: 80rem)" }, ({ conditions }) => {
      const element = root.current;
      const navbar = document.querySelector(".navbar__bar");
      const headlineParts = element.querySelectorAll(".hero__headline-part");
      // Keep the shared sequence outside onSplit: font/width changes must only rebuild text.
      const timeline = gsap.timeline({ paused: true, defaults: { ease: animationConfig.ease.reveal } })
        .fromTo(navbar, { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0)
        .fromTo(".hero__eyebrow", { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.28)
        .fromTo(".hero__strapline", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.5)
        .fromTo(".hero__description", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.65)
        .fromTo(".hero__supporting", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.7)
        .fromTo(".hero__actions", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.75)
        .fromTo(".hero__background", { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: 1.2 }, 0.45)
        .fromTo(".hero__figure", { opacity: 0, y: 55, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 1.1 }, 0.6)
        .fromTo(".hero__bottom", { opacity: 0 }, { opacity: 1, duration: 0.7 }, 1);
      const split = SplitText.create(headlineParts, {
        type: "lines,chars", mask: "lines", autoSplit: true, aria: "none",
        onSplit(self) {
          const text = gsap.fromTo(self.chars, { yPercent: 110 }, { yPercent: 0, duration: 0.95, stagger: 0.025, ease: animationConfig.ease.reveal });
          timeline.add(text, 0.18);
          return text;
        },
      });
      timeline.play(0);
      gsap.to(".hero__character-motion", {
        y: conditions.desktop ? 65 : 24, ease: "none",
        scrollTrigger: { trigger: element, start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
      });
      return () => split.revert();
    }, root);
    return () => media.revert();
  }, { scope: root, dependencies: [enabled], revertOnUpdate: true });

  return <section ref={root} id="hero" className="hero" data-theme="dark" aria-labelledby="hero-title">{children}</section>;
}
