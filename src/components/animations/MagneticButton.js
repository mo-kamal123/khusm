"use client";

import { useRef } from "react";
import Button from "@/components/ui/Button";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/hooks/use-motion";

export default function MagneticButton({ strength = 0.2, maxDistance = 12, ...props }) {
  const root = useRef(null);
  useMotion(root, ({ finePointer, desktop }) => {
    if (!finePointer || !desktop || props.disabled) return;
    const wrapper = root.current;
    const target = wrapper.querySelector("button, a");
    if (!target) return;
    const xTo = gsap.quickTo(target, "x", { duration: 0.3, ease: "power2.out" });
    const yTo = gsap.quickTo(target, "y", { duration: 0.3, ease: "power2.out" });
    const reset = () => { xTo(0); yTo(0); };
    const move = (event) => {
      if (target.matches(":focus-visible")) return;
      const rect = wrapper.getBoundingClientRect();
      const clamp = gsap.utils.clamp(-maxDistance, maxDistance);
      xTo(clamp((event.clientX - rect.left - rect.width / 2) * strength));
      yTo(clamp((event.clientY - rect.top - rect.height / 2) * strength));
    };
    wrapper.addEventListener("pointermove", move);
    wrapper.addEventListener("pointerleave", reset);
    wrapper.addEventListener("focusin", reset);
    return () => {
      wrapper.removeEventListener("pointermove", move);
      wrapper.removeEventListener("pointerleave", reset);
      wrapper.removeEventListener("focusin", reset);
    };
  }, [strength, maxDistance, props.disabled]);
  return <span ref={root} className="magnetic-button"><Button {...props} /></span>;
}
