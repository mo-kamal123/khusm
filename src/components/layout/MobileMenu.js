"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { animationConfig } from "@/lib/animation-config";
import { useTranslation } from "react-i18next";
import { localizedPath } from "@/i18n/config";
import { useScrollLock } from "@/components/providers/SmoothScrollProvider";
import Logo from "@/components/ui/Logo";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";

export default function MobileMenu({ open, onClose, pathname }) {
  const { t, i18n } = useTranslation();
  const navigation = t("navigation", { returnObjects: true }).map((item) => ({ ...item, href: localizedPath(item.href, i18n.language) }));
  const contact = { label: t("contactLink.label"), href: localizedPath(t("contactLink.href"), i18n.language) };
  const dialog = useRef(null);
  const release = useRef(null);
  const lockScroll = useScrollLock();
  const { enabled } = useMotionPreference();

  useGSAP(() => {
    const element = dialog.current;
    if (open && !element.open) {
      element.showModal();
      release.current = lockScroll();
    }
    if (!element.open) return;
    const media = gsap.matchMedia();
    media.add("all", () => {
      if (!enabled) {
        if (!open) element.close();
        return;
      }
      if (open) {
        gsap.timeline()
          .fromTo(element, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.75, ease: "power3.inOut" })
          .fromTo(".mobile-menu__panel", { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, ease: animationConfig.ease.reveal }, 0.15)
          .fromTo(".mobile-menu__link", { y: 48, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.09, duration: 0.65, ease: animationConfig.ease.reveal }, 0.24);
      } else {
        gsap.to(element, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.45, ease: "power3.inOut", onComplete: () => element.close() });
      }
    }, dialog);
    return () => media.revert();
  }, { scope: dialog, dependencies: [open, lockScroll, enabled], revertOnUpdate: true });

  useEffect(() => {
    const element = dialog.current;
    // Browser history and programmatic navigation also dismiss the modal.
    if (element.open) element.close();
  }, [pathname]);

  useEffect(() => {
    const element = dialog.current;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = () => {
      if (desktop.matches && element.open) {
        element.close();
        element.closest("header")?.querySelector(".site-brand")?.focus();
      }
    };
    desktop.addEventListener("change", onResize);
    return () => {
      desktop.removeEventListener("change", onResize);
      element.close();
      release.current?.();
      release.current = null;
    };
  }, []);

  const finishClose = () => {
    release.current?.();
    release.current = null;
    onClose();
  };
  const navigate = () => {
    // Release synchronously so an anchor's smooth scroll can begin in the same event.
    release.current?.();
    release.current = null;
    dialog.current.close();
  };
  const containTab = (event) => {
    if (event.key !== "Tab") return;
    const controls = Array.from(dialog.current.querySelectorAll('a[href], button:not(:disabled), [tabindex="0"]'))
      .filter((element) => element.getClientRects().length > 0);
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  return (
    <dialog ref={dialog} id="mobile-navigation" className="mobile-menu" data-theme="dark" data-lenis-prevent aria-labelledby="mobile-menu-title" onClose={finishClose} onKeyDown={containTab} onCancel={(event) => { event.preventDefault(); onClose(); }}>
      <div className="mobile-menu__panel">
        <div className="mobile-menu__top">
          <Logo theme="dark" />
          <button type="button" className="mobile-menu__close" aria-label={t("common.closeNavigation")} onClick={onClose}><X size={24} aria-hidden="true" /></button>
        </div>
        <p id="mobile-menu-title" className="eyebrow">{t("common.explore")}</p>
        <nav aria-label={t("common.mobileNavigation")}>
          <ul className="mobile-menu__list">
            {navigation.map(({ label, href }, index) => (
              <li key={href}><Link href={href} className="mobile-menu__link" onNavigate={navigate} aria-current={href === pathname ? "page" : undefined}><span className="mobile-menu__number">0{index + 1}</span>{label}<ArrowUpRight size={28} aria-hidden="true" /></Link></li>
            ))}
          </ul>
        </nav>
        <a className="button button--primary mobile-menu__contact" href={contact.href} onClick={navigate}>{contact.label}<ArrowUpRight size={18} aria-hidden="true" /></a>
        <p className="mobile-menu__note">{t("common.menuNote")}</p>
      </div>
    </dialog>
  );
}
