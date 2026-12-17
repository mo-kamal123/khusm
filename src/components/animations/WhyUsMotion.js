"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";

export default function WhyUsMotion({ children, className = "" }) {
  const root = useRef(null);
  const { enabled } = useMotionPreference();

  useGSAP(() => {
    if (!enabled) return;
    const element = root.current;
    const scene = element.querySelector(".why-us__comparison");
    const cards = Array.from(element.querySelectorAll(".why-us__card"));
    const circles = element.querySelectorAll(".why-us__circle");
    const media = gsap.matchMedia();

    // Mobile uses fully visible, static cards without scroll-linked animation.
    media.add("(min-width: 768px)", () => {
      const directionFactor = document.documentElement.dir === "rtl" ? -1 : 1;
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: scene, start: "top 85%", end: "top 28%", scrub: 0.65, invalidateOnRefresh: true },
      });
      cards.forEach((card, index) => {
        const direction = (index === 0 ? 1 : -1) * directionFactor;
        timeline.fromTo(card, {
          x: () => direction * (scene.clientWidth - card.offsetWidth) / 2,
          y: 0,
          rotationY: direction * 24,
          scale: 0.92,
          opacity: 0.25,
        }, { x: 0, y: 0, rotationY: 0, scale: 1, opacity: 1, duration: 1, ease: "power2.out" }, 0);
      });
      gsap.set(circles, {
        scale: 0,
        x: (index) => (index === 0 ? 24 : -24) * directionFactor,
        opacity: 0,
      });
      timeline.to(circles, { scale: 1, x: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "back.out(1.3)" }, 0.55);
    });
    return () => media.revert();
  }, { scope: root, dependencies: [enabled], revertOnUpdate: true });

  return <section ref={root} id="why-us" className={`why-us ${className}`} data-theme="dark" aria-labelledby="why-us-title" tabIndex={-1}>{children}</section>;
}
