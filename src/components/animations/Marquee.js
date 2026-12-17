"use client";

import { useRef, useState, useEffect } from "react";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/hooks/use-motion";
import { classNames } from "@/lib/class-names";
import { useTranslation } from "react-i18next";

// Text items only: duplicated decorative content must never contain focusable controls.
export default function Marquee({ items, speed = 60, label = "Scrolling list", className, ...props }) {
  const { t } = useTranslation();
  const root = useRef(null);
  const track = useRef(null);
  const group = useRef(null);
  const tween = useRef(null);
  const pauseButton = useRef(null);
  const inView = useRef(false);
  const [paused, setPaused] = useState(false);

  useMotion(root, () => {
    const element = root.current;
    const first = group.current;
    const trackElement = track.current;
    const initialTransform = trackElement.style.transform;
    element.dataset.running = "true";
    const resize = () => {
      element.style.setProperty("--marquee-width", `${element.clientWidth}px`);
      if (tween.current) {
        const progress = tween.current.progress();
        tween.current.duration(first.offsetWidth / Math.max(1, speed)).invalidate().progress(progress);
      }
    };
    resize();
    const animation = gsap.fromTo(track.current, { x: 0 }, {
      x: () => -first.offsetWidth, duration: first.offsetWidth / Math.max(1, speed),
      ease: "none", repeat: -1,
      paused: true,
    });
    tween.current = animation;
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    observer.observe(first);
    const visibility = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting;
      animation.paused(!entry.isIntersecting || pauseButton.current.getAttribute("aria-pressed") === "true" || document.hidden);
    });
    const onVisibility = () => animation.paused(document.hidden || !inView.current || pauseButton.current.getAttribute("aria-pressed") === "true");
    visibility.observe(element);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      tween.current = null;
      // Resize invalidation can change GSAP's recorded start; restore the actual DOM baseline.
      trackElement.style.transform = initialTransform;
      delete element.dataset.running;
      element.style.removeProperty("--marquee-width");
    };
  }, [items, speed]);

  useEffect(() => { tween.current?.paused(paused || !inView.current || document.hidden); }, [paused]);

  return (
    <div ref={root} className={classNames("marquee", className)} {...props}>
      <div className="sr-only">{label}: {items.join(", ")}</div>
      <div className="marquee__viewport" aria-hidden="true" dir="ltr">
        <div ref={track} className="marquee__track">
          <div ref={group} className="marquee__group">{items.map((item, index) => <span key={index}>{item}</span>)}</div>
          <div className="marquee__group marquee__copy">{items.map((item, index) => <span key={index}>{item}</span>)}</div>
        </div>
      </div>
      <button ref={pauseButton} className="button button--secondary button--sm marquee__pause" type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>
        {paused ? t("common.resumeMotion") : t("common.pauseMotion")}
      </button>
    </div>
  );
}
