"use client";

import Lenis from "lenis";
import { createContext, useCallback, useContext, useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useMotionPreference } from "./MotionPreferenceProvider";
import { animationConfig } from "@/lib/animation-config";

const ScrollLockContext = createContext(null);

export function useScrollLock() {
  return useContext(ScrollLockContext);
}

export default function SmoothScrollProvider({ children }) {
  const { enabled } = useMotionPreference();
  const state = useRef({ instance: null, locks: new Set() });
  const lockScroll = useCallback(() => {
    const token = Symbol("scroll-lock");
    const current = state.current;
    current.locks.add(token);
    document.documentElement.classList.add("scroll-locked");
    current.instance?.stop();
    return () => {
      current.locks.delete(token);
      if (current.locks.size === 0) {
        document.documentElement.classList.remove("scroll-locked");
        current.instance?.start();
      }
    };
  }, []);

  useGSAP(() => {
    if (!enabled) return;
    const media = gsap.matchMedia();
    // Keep native scrolling on phones and touch devices; no perpetual RAF ticker.
    media.add("(min-width: 64rem) and (hover: hover) and (pointer: fine)", () => {
      const lenis = new Lenis({
        autoRaf: false,
        lerp: 0.075,
        smoothWheel: true,
        syncTouch: false,
        respectReducedMotion: false, // The shared preference already resolves system vs explicit user choice.
        anchors: false, // Handled below to preserve URL history and keyboard focus.
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
        virtualScroll: (input) => {
          if (input.event.type !== "wheel" || input.event.ctrlKey) return true;
          const region = document.querySelector(".services__showcase");
          if (!region) return true;
          const bounds = region.getBoundingClientRect();
          const readingLine = window.innerHeight * 0.46;
          if (region.dataset.scrollSequence !== "true" && bounds.top <= readingLine && bounds.bottom >= readingLine) {
            input.deltaY *= animationConfig.services.wheelMultiplier;
          }
          return true;
        },
      });
      const tick = (seconds) => lenis.raf(seconds * 1000);
      state.current.instance = lenis;
      if (state.current.locks.size) lenis.stop();
      const sync = () => ScrollTrigger.update();
      lenis.on("scroll", sync);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      ScrollTrigger.refresh();
      let restoreFocusTarget;
      let removePendingClose;
      const onAnchorClick = (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
        if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self") || link.classList.contains("skip-link")) return;
        const url = new URL(link.href, location.href);
        if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search || !url.hash) return;
        let target;
        try { target = document.getElementById(decodeURIComponent(url.hash.slice(1))); } catch { return; }
        if (!target) return;
        event.preventDefault();
        removePendingClose?.();
        const startScroll = () => {
          if (state.current.instance !== lenis || state.current.locks.size) return;
          if (location.hash !== url.hash) history.pushState(history.state, "", url.hash);
          lenis.scrollTo(target.dataset.serviceScroll ? Number(target.dataset.serviceScroll) : target, {
            lerp: 0, duration: 1.25, easing: (t) => 1 - Math.pow(1 - t, 4),
            onComplete: () => {
              restoreFocusTarget?.();
              if (!target.matches("a[href], button, input, select, textarea, [tabindex]")) {
                target.setAttribute("tabindex", "-1");
                const restore = () => { target.removeAttribute("tabindex"); target.removeEventListener("blur", restore); };
                restoreFocusTarget = restore;
                target.addEventListener("blur", restore, { once: true });
              }
              target.focus({ preventScroll: true });
            },
          });
        };
        // Wait for the native close event, including its focus restoration, before scrolling.
        const modal = link.closest("dialog[open]");
        if (modal) {
          const afterClose = () => { removePendingClose = null; startScroll(); };
          modal.addEventListener("close", afterClose, { once: true });
          removePendingClose = () => modal.removeEventListener("close", afterClose);
        } else {
          queueMicrotask(startScroll);
        }
      };
      // Capture before Next.js Link's handler so it cannot jump to the hash first.
      document.addEventListener("click", onAnchorClick, true);

      return () => {
        document.removeEventListener("click", onAnchorClick, true);
        restoreFocusTarget?.();
        removePendingClose?.();
        gsap.ticker.remove(tick);
        lenis.off("scroll", sync);
        state.current.instance = null;
        lenis.destroy();
        gsap.ticker.lagSmoothing(500, 33);
      };
    });
    return () => media.revert();
  }, { dependencies: [enabled], revertOnUpdate: true });

  return <ScrollLockContext.Provider value={lockScroll}>{children}</ScrollLockContext.Provider>;
}
