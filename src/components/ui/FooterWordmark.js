"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/hooks/use-motion";
import { useTranslation } from "react-i18next";

export default function FooterWordmark() {
  const { t, i18n } = useTranslation();
  const root = useRef(null);
  useMotion(root, () => {
    gsap.fromTo(root.current.querySelector(".site-footer__wordmark-inner"), { yPercent: 105 }, {
      yPercent: 0,
      ease: "power2.out",
      scrollTrigger: { trigger: root.current, start: "top 95%", end: "clamp(bottom bottom)", scrub: 0.65 },
    });
  });
  function moveGlow(event) {
    if (event.pointerType === "touch") return;
    const element = root.current;
    const bounds = element.getBoundingClientRect();
    element.style.setProperty("--glow-x", `${(event.clientX - bounds.left) / bounds.width * 100}%`);
    element.style.setProperty("--glow-y", `${(event.clientY - bounds.top) / bounds.height * 100}%`);
  }

  return (
    <Link ref={root} href={`/${i18n.language}`} dir="ltr" className="site-footer__wordmark" aria-label={t("common.home")} onPointerMove={moveGlow} onPointerEnter={moveGlow}>
      <span className="site-footer__wordmark-inner">
      <svg viewBox="0 0 1200 300" aria-hidden="true" className="site-footer__letters">
        <defs><linearGradient id="footer-letter-shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2b2b2e" /><stop offset="100%" stopColor="#171719" /></linearGradient></defs>
        <text x="600" y="290" textAnchor="middle" textLength="1180" lengthAdjust="spacingAndGlyphs" fill="url(#footer-letter-shade)">KHUSM</text>
      </svg>
      <svg viewBox="0 0 1200 300" aria-hidden="true" className="site-footer__letters site-footer__letters--glow">
        <text x="600" y="290" textAnchor="middle" textLength="1180" lengthAdjust="spacingAndGlyphs">KHUSM</text>
      </svg>
      </span>
    </Link>
  );
}
