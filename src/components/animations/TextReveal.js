"use client";

import { useRef } from "react";
import { gsap, SplitText } from "@/lib/gsap";
import { useMotion } from "@/hooks/use-motion";
import { animationConfig as motion } from "@/lib/animation-config";
import { classNames } from "@/lib/class-names";

// Use plain text only. Keep interactive or semantically rich children outside SplitText.
export default function TextReveal({
  as: Tag = "p", children, split = "lines", mask = true, trigger = "scroll",
  duration = motion.duration.reveal, stagger = motion.stagger,
  delay = 0, scrub = false, className, ...props
}) {
  const root = useRef(null);
  useMotion(root, () => {
    // Character wrappers disconnect Arabic glyphs; animate complete words instead.
    const requested = split === "chars" && document.documentElement.dir === "rtl" ? "words" : split;
    const type = ["chars", "words", "lines"].includes(requested) ? requested : "lines";
    const instance = SplitText.create(root.current, {
      type: type === "chars" ? "lines,words,chars" : type === "words" ? "lines,words" : "lines",
      autoSplit: true,
      aria: "auto",
      mask: mask ? type : undefined,
      onSplit(self) {
        return gsap.from(self[type], {
          yPercent: mask ? 110 : 30,
          opacity: 0,
          duration,
          delay,
          stagger,
          ease: motion.ease.reveal,
          scrollTrigger: trigger === "scroll" ? {
            trigger: root.current,
            start: motion.scroll.start,
            end: motion.scroll.end,
            once: !scrub,
            scrub: scrub || undefined,
          } : undefined,
        });
      },
    });
    return () => instance.revert();
  }, [children, split, mask, trigger, duration, stagger, delay, scrub]);

  return <Tag ref={root} className={classNames("text-reveal", className)} {...props}>{children}</Tag>;
}
