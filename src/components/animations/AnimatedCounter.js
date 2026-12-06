"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/hooks/use-motion";
import { animationConfig as motion } from "@/lib/animation-config";

export default function AnimatedCounter({ value, from = 0, decimals = 0, prefix = "", suffix = "", duration = 1.6, ...props }) {
  const root = useRef(null);
  const number = useRef(null);
  const format = (amount) => `${prefix}${new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals, maximumFractionDigits: decimals,
  }).format(amount)}${suffix}`;
  const finalText = format(value);

  useMotion(root, () => {
    const target = number.current;
    const counter = { value: from };
    gsap.to(counter, {
      value, duration, ease: motion.ease.standard,
      scrollTrigger: { trigger: root.current, start: motion.scroll.start, once: true },
      onUpdate: () => { target.textContent = format(counter.value); },
      onComplete: () => { target.textContent = finalText; },
    });
    return () => { target.textContent = finalText; };
  }, [value, from, decimals, prefix, suffix, duration]);

  return <span ref={root} {...props}><span className="sr-only">{finalText}</span><span ref={number} aria-hidden="true">{finalText}</span></span>;
}
