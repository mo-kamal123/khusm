"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";

export default function ProcessMotion({ children, className = "" }) {
  const root = useRef(null);
  const { enabled } = useMotionPreference();

  useGSAP(() => {
    const element = root.current;
    const timeline = element.querySelector(".process__timeline");
    const rows = Array.from(element.querySelectorAll(".process__step"));
    const markers = rows.map((row) => row.querySelector(".process__marker"));
    let lineStart = 0;
    let lineLength = 1;
    const measure = () => {
      const bounds = timeline.getBoundingClientRect();
      const first = markers[0].getBoundingClientRect();
      const last = markers.at(-1).getBoundingClientRect();
      lineStart = first.top + first.height / 2 - bounds.top;
      lineLength = Math.max(1, last.top + last.height / 2 - first.top - first.height / 2);
      element.style.setProperty("--process-line-start", `${lineStart}px`);
      element.style.setProperty("--process-line-length", `${lineLength}px`);
    };
    const update = () => {
      const readingLine = window.innerHeight * 0.55;
      const progress = Math.max(0, Math.min(1, (readingLine - timeline.getBoundingClientRect().top - lineStart) / lineLength));
      element.style.setProperty("--process-progress", progress);
      let current = -1;
      markers.forEach((marker, index) => {
        const bounds = marker.getBoundingClientRect();
        if (bounds.top + bounds.height / 2 <= readingLine + 1) current = index;
      });
      element.dataset.activeStep = String(current + 1);
      rows.forEach((row, index) => {
        row.dataset.state = index < current ? "complete" : index === current ? "current" : "pending";
        if (index === current) markers[index].setAttribute("aria-current", "step");
        else markers[index].removeAttribute("aria-current");
      });
    };
    measure();
    // The line and active stage remain functional with reduced motion enabled.
    ScrollTrigger.create({ trigger: timeline, start: "top bottom", end: "bottom top", onRefreshInit: measure, onRefresh: update, onUpdate: update });

    if (enabled) {
      rows.forEach((row) => {
        const marker = row.querySelector(".process__marker");
        const visual = row.querySelector(".process__visual");
        const frame = row.querySelector(".process__image-frame");
        gsap.fromTo(row.querySelector(".process__copy"), { opacity: 0.3, y: 18, filter: "blur(4px)" }, {
          opacity: 1, y: 0, filter: "blur(0px)", ease: "none",
          scrollTrigger: { trigger: marker, start: "center 80%", end: "center 60%", scrub: 0.35 },
        });
        gsap.fromTo(visual, { height: "0%" }, {
          height: "100%", ease: "none",
          scrollTrigger: { trigger: frame, start: "top 90%", end: "top 45%", scrub: 0.5 },
        });
        gsap.fromTo(row.querySelector(".process__image"), { yPercent: -3, scale: 1.18 }, {
          yPercent: 3, scale: 1.08, ease: "none",
          scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: 0.5 },
        });
      });
    }
    return () => {
      delete element.dataset.activeStep;
      element.style.removeProperty("--process-line-start");
      element.style.removeProperty("--process-line-length");
      element.style.removeProperty("--process-progress");
      rows.forEach((row) => delete row.dataset.state);
      markers.forEach((marker) => marker.removeAttribute("aria-current"));
    };
  }, { scope: root, dependencies: [enabled], revertOnUpdate: true });

  return <section ref={root} id="process" className={`process ${className}`} data-theme="light" aria-labelledby="process-title" tabIndex={-1}>{children}</section>;
}
