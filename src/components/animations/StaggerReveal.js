"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/hooks/use-motion";
import { animationConfig as motion } from "@/lib/animation-config";

export default function StaggerReveal({ as: Tag = "div", children, stagger = motion.stagger, duration = motion.duration.reveal, ...props }) {
  const root = useRef(null);
  useMotion(root, ({ desktop }) => {
    gsap.from(Array.from(root.current.children), {
      opacity: 0, y: desktop ? 32 : 16, stagger, duration, ease: motion.ease.reveal,
      scrollTrigger: { trigger: root.current, start: motion.scroll.start, once: true },
    });
  }, [children, stagger, duration]);
  return <Tag ref={root} {...props}>{children}</Tag>;
}
