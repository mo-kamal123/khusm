"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/hooks/use-motion";

export default function ContactMotion({ children, className = "" }) {
  const root = useRef(null);
  useMotion(root, () => {
    const element = root.current;
    gsap.fromTo(element.querySelector(".contact__title-row"), { y: 36, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.9, ease: "power3.out",
      scrollTrigger: { trigger: element, start: "top 82%", once: true },
    });
    gsap.fromTo(element.querySelector(".contact__form"), { y: 28, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
      scrollTrigger: { trigger: element.querySelector(".contact__form"), start: "top 90%", once: true },
    });
  });
  return <section ref={root} id="contact" className={`contact ${className}`} data-theme="light" aria-labelledby="contact-title" tabIndex={-1}>{children}</section>;
}
