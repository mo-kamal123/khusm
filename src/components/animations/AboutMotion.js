"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/hooks/use-motion";
import { animationConfig as motion } from "@/lib/animation-config";

export default function AboutMotion({ children }) {
  const root = useRef(null);
  useMotion(root, () => {
    const element = root.current;
    const title = element.querySelector(".about__title");
    gsap.fromTo(element.querySelector(".about__title-layer"), { clipPath: "inset(0% 100% 0% 0%)" }, {
      clipPath: "inset(0% 0% 0% 0%)", ease: "none",
      scrollTrigger: { trigger: title, start: "top 85%", end: "bottom 45%", scrub: 0.5 },
    });
    gsap.fromTo(".about__copy > *", { y: 24, opacity: 0 }, {
      y: 0, opacity: 1, duration: motion.duration.reveal, stagger: 0.14, ease: motion.ease.reveal,
      scrollTrigger: { trigger: element.querySelector(".about__copy"), start: motion.scroll.start, once: true },
    });
    const visual = element.querySelector(".about__visual");
    gsap.fromTo(visual, { clipPath: "inset(0% 0% 100% 0%)", opacity: 0.6 }, {
      clipPath: "inset(0% 0% 0% 0%)", opacity: 1, ease: "none",
      scrollTrigger: { trigger: visual, start: "top 90%", end: "top 55%", scrub: 0.5 },
    });
    gsap.fromTo(element.querySelector(".about__visual img"), { scale: 1.12, yPercent: -3 }, {
      scale: 1.04, yPercent: 1, ease: "none",
      scrollTrigger: { trigger: element.querySelector(".about__visual"), start: "top bottom", end: "bottom top", scrub: 0.5 },
    });
  });
  return <div ref={root}>{children}</div>;
}
