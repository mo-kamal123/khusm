"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useMotion } from "@/hooks/use-motion";
import { showcaseLogos } from "@/constants/logos";
import { spaceGrotesk } from "@/lib/fonts";
import { useTranslation } from "react-i18next";

function LogoMark({ logo }) {
  return <span className={`logos__mark logos__mark--${logo.symbol}`}>
    <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      {logo.symbol === "orbit" && <><ellipse cx="20" cy="20" rx="17" ry="9" transform="rotate(-35 20 20)" /><circle cx="20" cy="20" r="5" fill="currentColor" /></>}
      {logo.symbol === "vertex" && <path d="m3 32 17-26 17 26H3Zm10 0 7-12 7 12" />}
      {logo.symbol === "aura" && <><circle cx="15" cy="20" r="12" /><circle cx="25" cy="20" r="12" /></>}
      {logo.symbol === "north" && <path d="m20 3 13 30-13-7-13 7 13-30Z" fill="currentColor" />}
      {logo.symbol === "mono" && <><rect x="3" y="7" width="13" height="26" rx="6.5" fill="currentColor" /><rect x="24" y="7" width="13" height="26" rx="6.5" fill="currentColor" /></>}
      {logo.symbol === "arc" && <><path d="M4 32V20a16 16 0 0 1 32 0v12M12 32V20a8 8 0 0 1 16 0v12" strokeWidth="4" /></>}
    </svg><span>{logo.name}</span>
  </span>;
}

export default function LogoSlider() {
  const { t } = useTranslation();
  const root = useRef(null);
  const animation = useRef(null);
  const controls = useRef({ hover: false, focus: false, visible: false });
  const syncPlayback = () => {
    const state = controls.current;
    animation.current?.paused(state.hover || state.focus || !state.visible);
  };

  useMotion(root, () => {
    const element = root.current;
    const windowElement = element.querySelector(".logos__window");
    const slots = Array.from(element.querySelectorAll(".logos__slot"));
    const setters = slots.map((slot) => ({
      transform: (value) => { slot.firstElementChild.style.transform = value; },
      opacity: gsap.quickSetter(slot.firstElementChild, "opacity"),
    }));
    element.dataset.animated = "true";
    const updateScale = () => {
      const bounds = windowElement.getBoundingClientRect();
      const center = bounds.left + bounds.width / 2;
      slots.forEach((slot, index) => {
        const box = slot.getBoundingClientRect();
        const distance = Math.min(1, Math.abs(box.left + box.width / 2 - center) / (bounds.width / 2));
        const emphasis = Math.pow(1 - distance, 1.3);
        setters[index].transform(`scale(${0.7 + emphasis * 0.55})`);
        setters[index].opacity(0.35 + emphasis * 0.65);
      });
    };
    animation.current = gsap.fromTo(element.querySelector(".logos__rail"), { xPercent: 0 }, { xPercent: -50, duration: 30, ease: "none", repeat: -1, paused: true, onUpdate: updateScale });
    ScrollTrigger.create({ trigger: element, start: "top bottom", end: "bottom top", onToggle: (self) => { controls.current.visible = self.isActive; syncPlayback(); }, onRefresh: updateScale });
    updateScale();
    return () => {
      animation.current = null;
      delete element.dataset.animated;
      slots.forEach((slot) => { slot.firstElementChild.style.removeProperty("transform"); slot.firstElementChild.style.removeProperty("opacity"); });
    };
  });

  return <section ref={root} className={`logos ${spaceGrotesk.variable}`} dir="ltr" data-theme="light" aria-label={t("common.logoShowcase")}>
    <div className="logos__window" onMouseEnter={() => { controls.current.hover = true; syncPlayback(); }} onMouseLeave={() => { controls.current.hover = false; syncPlayback(); }} onFocusCapture={() => { controls.current.focus = true; syncPlayback(); }} onBlurCapture={() => { controls.current.focus = false; syncPlayback(); }}>
      <div className="logos__rail">{[0, 1].map((copy) => <ul key={copy} className={`logos__group${copy ? " logos__group--copy" : ""}`} aria-hidden={copy ? true : undefined}>{showcaseLogos.map((logo) => <li key={logo.name} className="logos__slot"><LogoMark logo={logo} /></li>)}</ul>)}</div>
    </div>
  </section>;
}
