"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/hooks/use-motion";
import { classNames } from "@/lib/class-names";

export default function Parallax({ children, distance = 48, scale = 1, className, ...props }) {
  const root = useRef(null);
  const content = useRef(null);
  useMotion(root, ({ desktop }) => {
    const travel = desktop ? distance : distance / 3;
    gsap.fromTo(content.current, { y: -travel, scale }, {
      y: travel, scale, ease: "none",
      scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
    });
  }, [distance, scale]);
  return <div ref={root} className={classNames("parallax", className)} {...props}><div ref={content}>{children}</div></div>;
}
