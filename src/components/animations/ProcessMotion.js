"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";

export default function ProcessMotion({ children, className = "" }) {
  const root = useRef(null);
  const { enabled } = useMotionPreference();

  useGSAP(() => {
    if (!enabled) return;
    const media = gsap.matchMedia();
    // Short viewports retain the readable document layout, including zoomed screens.
    media.add("(min-width: 48rem) and (min-height: 44rem), (min-width: 23.4375rem) and (max-width: 47.999rem) and (min-height: 50rem)", () => {
      const element = root.current;
      const chapters = Array.from(element.querySelectorAll(".process__chapter"));
      const links = Array.from(element.querySelectorAll(".process__step-link"));
      let stepSpace = 1;
      let active = -1;
      element.dataset.layout = "sticky";
      const measure = () => {
        stepSpace = element.querySelector(".process__viewport").clientHeight * 0.65;
        element.style.setProperty("--process-step-space", `${stepSpace}px`);
        element.style.setProperty("--process-scroll-space", `${stepSpace * chapters.length}px`);
      };
      const update = (timeline) => {
        const index = Math.min(chapters.length - 1, Math.floor(timeline.time()));
        if (index !== active) {
          active = index;
          links.forEach((link, i) => {
            if (i === index) link.setAttribute("aria-current", "step");
            else link.removeAttribute("aria-current");
          });
          element.dataset.activeStep = String(index + 1);
        }
        element.style.setProperty("--process-progress", timeline.progress());
      };
      measure();
      // Opacity keeps every stage in the accessibility tree; there are no hidden controls.
      gsap.set(chapters, { opacity: 0, y: 24 });
      gsap.set(chapters[0], { opacity: 1, y: 0 });
      const timeline = gsap.timeline({
        onUpdate() { update(this); },
        scrollTrigger: {
          trigger: element, start: "top top", end: () => `+=${stepSpace * chapters.length}`,
          scrub: 0.35, onRefreshInit: measure,
        },
      });
      chapters.slice(1).forEach((chapter, index) => {
        const position = index + 1;
        timeline.to(chapters[index], { opacity: 0, y: -24, duration: 0.3, ease: "none" }, position - 0.15)
          .to(chapter, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, position);
      });
      // Give the final stage the same reading time before the section releases.
      timeline.to({}, { duration: 0.6 }, chapters.length - 0.6);
      update(timeline);
      return () => {
        delete element.dataset.layout;
        delete element.dataset.activeStep;
        element.style.removeProperty("--process-step-space");
        element.style.removeProperty("--process-scroll-space");
        element.style.removeProperty("--process-progress");
        links.forEach((link) => link.removeAttribute("aria-current"));
      };
    }, root);
    return () => media.revert();
  }, { scope: root, dependencies: [enabled], revertOnUpdate: true });

  return <section ref={root} id="process" className={`process ${className}`} data-theme="light" aria-labelledby="process-title" tabIndex={-1}>{children}</section>;
}
