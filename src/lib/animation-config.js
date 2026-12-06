// GSAP durations are in seconds; CSS equivalents live in styles/tokens.css.
export const animationConfig = Object.freeze({
  duration: Object.freeze({ fast: 0.18, normal: 0.3, reveal: 0.8 }),
  ease: Object.freeze({ standard: "power2.out", reveal: "power3.out" }),
  stagger: 0.08,
  services: Object.freeze({ wheelMultiplier: 0.45 }),
  scroll: Object.freeze({ start: "top 88%", end: "bottom 25%" }),
  media: Object.freeze({
    motion: "(prefers-reduced-motion: no-preference)",
    desktop: "(min-width: 64rem)",
    finePointer: "(hover: hover) and (pointer: fine)",
  }),
});
