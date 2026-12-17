"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { animationConfig } from "@/lib/animation-config";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";

export default function HeroMotion({ children, className = "" }) {
  const root = useRef(null);
  const { enabled } = useMotionPreference();
  useGSAP(() => {
    if (!enabled) return;
    const media = gsap.matchMedia();
    // Phones and touch devices keep the server-rendered hero visible and static.
    media.add("(min-width: 48rem) and (hover: hover) and (pointer: fine)", () => {
      const element = root.current;
      const navbar = document.querySelector(".navbar__bar");
      const headlineParts = element.querySelectorAll(".hero__headline-part");
      const rtl = document.documentElement.dir === "rtl";
      // Keep the shared sequence outside onSplit: font/width changes must only rebuild text.
      const timeline = gsap.timeline({ paused: true, defaults: { ease: animationConfig.ease.reveal } })
        .fromTo(navbar, { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0)
        .fromTo(".hero__eyebrow", { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.28)
        .fromTo(".hero__strapline", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.5)
        .fromTo(".hero__description", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.65)
        .fromTo(".hero__actions", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.75)
        .fromTo(".hero__background", { opacity: 0 }, { opacity: 1, duration: 1.2 }, 0.45)
        .fromTo(".hero__figure", { opacity: 0 }, { opacity: 1, duration: 1.1 }, 0.6)
        .fromTo(".hero__bottom", { opacity: 0 }, { opacity: 1, duration: 0.7 }, 1);
      const split = SplitText.create(headlineParts, {
        type: rtl ? "lines,words" : "lines,chars", mask: "lines", autoSplit: true, aria: "none",
        onSplit(self) {
          const text = gsap.fromTo(rtl ? self.words : self.chars, { yPercent: 110 }, { yPercent: 0, duration: 0.95, stagger: 0.025, ease: animationConfig.ease.reveal });
          timeline.add(text, 0.18);
          return text;
        },
      });
      timeline.play(0);
      gsap.fromTo(".hero__character-motion", { y: 0 }, {
        y: () => window.matchMedia("(min-width: 80rem)").matches ? 65 : 24,
        force3D: true,
        ease: "none",
        scrollTrigger: { trigger: element, start: "top top", end: "bottom top", scrub: 0.2, invalidateOnRefresh: true },
      });
      return () => split.revert();
    }, root);
    return () => media.revert();
  }, { scope: root, dependencies: [enabled], revertOnUpdate: true });

  return <section ref={root} id="hero" className={`hero ${className}`} data-theme="dark" aria-labelledby="hero-title">{children}</section>;
}
