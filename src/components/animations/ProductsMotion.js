"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";

export default function ProductsMotion({ children, className = "" }) {
  const root = useRef(null);
  const { enabled } = useMotionPreference();

  useGSAP(() => {
    if (!enabled) return;
    const media = gsap.matchMedia();
    media.add("(max-width: 47.999rem)", () => {
      // One short reveal per card; native scrolling stays independent of animation.
      root.current.querySelectorAll(".product-card").forEach((card) => {
        gsap.fromTo(card, { y: 32, opacity: 0 }, {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: card, start: "top 92%", once: true },
        });
      });
    }, root);
    media.add("(min-width: 64rem) and (min-height: 44rem)", () => {
      const element = root.current;
      const viewport = element.querySelector(".products__viewport");
      const rail = element.querySelector(".products__rail");
      const cards = Array.from(element.querySelectorAll(".product-card"));
      const counter = element.querySelector(".products__current");
      element.dataset.layout = "horizontal";
      let travel = 0;
      let scrollDistance = 1;
      const measure = () => {
        travel = Math.max(0, rail.scrollWidth - viewport.clientWidth);
        scrollDistance = Math.max(1, travel * 1.15);
        element.style.setProperty("--products-scroll-space", `${scrollDistance}px`);
      };
      measure();
      const movement = gsap.to(rail, {
        x: () => -travel, ease: "none",
        scrollTrigger: {
          trigger: element, start: "top top", end: () => `+=${scrollDistance}`,
          refreshPriority: -10,
          scrub: 0.65, invalidateOnRefresh: true,
          onRefreshInit: measure,
          onUpdate: (self) => {
            element.style.setProperty("--products-progress", self.progress);
            const center = travel * self.progress + viewport.clientWidth / 2;
            let active = 0;
            let closest = Infinity;
            cards.forEach((card, index) => {
              const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
              if (distance < closest) { closest = distance; active = index; }
            });
            element.dataset.currentIndex = active;
            counter.textContent = String(active + 1).padStart(2, "0");
          },
        },
      });
      cards.forEach((card) => {
        if (card.dataset.imageType === "system") return;
        gsap.fromTo(card.querySelector(".product-card__image"), { xPercent: -3, scale: 1.08 }, {
          xPercent: 3, scale: 1.08, ease: "none",
          scrollTrigger: { trigger: card, containerAnimation: movement, start: "left right", end: "right left", scrub: true },
        });
      });
      return () => {
        delete element.dataset.layout;
        delete element.dataset.currentIndex;
        element.style.removeProperty("--products-scroll-space");
        element.style.removeProperty("--products-progress");
        counter.textContent = "01";
      };
    }, root);
    return () => media.revert();
  }, { scope: root, dependencies: [enabled], revertOnUpdate: true });

  return <section ref={root} id="products" className={`products ${className}`} data-theme="dark" aria-labelledby="products-title" tabIndex={-1}>{children}</section>;
}
