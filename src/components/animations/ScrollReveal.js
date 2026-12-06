"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/hooks/use-motion";
import { animationConfig as motion } from "@/lib/animation-config";

export default function ScrollReveal({
  as: Tag = "div", children, variant = "slide", distance = 36,
  duration = motion.duration.reveal, delay = 0, scrub = false, ...props
}) {
  const root = useRef(null);
  useMotion(root, ({ desktop }) => {
    const from = variant === "clip"
      ? { clipPath: "inset(12% 12% 12% 12%)", scale: 0.94, opacity: 0 }
      : { opacity: 0, y: variant === "fade" ? 0 : desktop ? distance : distance / 2 };
    gsap.from(root.current, {
      ...from, duration, delay, ease: motion.ease.reveal,
      scrollTrigger: {
        trigger: root.current, start: motion.scroll.start, end: motion.scroll.end,
        once: !scrub, scrub: scrub || undefined,
      },
    });
  }, [variant, distance, duration, delay, scrub]);
  return <Tag ref={root} {...props}>{children}</Tag>;
}
