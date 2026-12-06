"use client";

import { useRef } from "react";
import { gsap, SplitText } from "@/lib/gsap";
import { useMotion } from "@/hooks/use-motion";
import { animationConfig as motion } from "@/lib/animation-config";

export default function AboutMotion({ children }) {
  const root = useRef(null);
  useMotion(root, () => {
    const element = root.current;
    const title = element.querySelector(".about__title");
    const split = SplitText.create(title, {
      type: "lines", mask: "lines", autoSplit: true, aria: "auto",
      onSplit(self) {
        return gsap.fromTo(self.lines, { yPercent: 110 }, {
          yPercent: 0, duration: 1, ease: motion.ease.reveal,
          scrollTrigger: { trigger: title, start: motion.scroll.start, once: true },
        });
      },
    });
    gsap.fromTo(".about__copy > *", { y: 24, opacity: 0 }, {
      y: 0, opacity: 1, duration: motion.duration.reveal, stagger: 0.14, ease: motion.ease.reveal,
      scrollTrigger: { trigger: element.querySelector(".about__copy"), start: motion.scroll.start, once: true },
    });
    return () => split.revert();
  });
  return <div ref={root}>{children}</div>;
}
