"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useScrolled } from "@/hooks/use-scrolled";
import { animationConfig } from "@/lib/animation-config";
import { navigation, contact } from "@/constants/navigation";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import MobileMenu from "./MobileMenu";
import { MotionNotice } from "@/components/ui/MotionSettings";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";

export default function Navbar() {
  const root = useRef(null);
  const { enabled } = useMotionPreference();
  const pathname = usePathname();
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const theme = scrolled ? "light" : "dark";

  useEffect(() => {
    const element = root.current;
    let previous = Math.max(0, window.scrollY);
    let direction = 0;
    let distance = 0;
    element.dataset.hidden = "false";
    const reveal = () => { element.dataset.hidden = "false"; distance = 0; };
    const onScroll = () => {
      // Clamp elastic overscroll so a bounce at either edge cannot flip the direction.
      const maximum = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const current = Math.max(0, Math.min(window.scrollY, maximum));
      const delta = current - previous;
      previous = current;
      if (menuOpen || current < element.offsetHeight + 32 || element.matches(":focus-within")) {
        reveal();
        return;
      }
      if (Math.abs(delta) < 0.5) return;
      const nextDirection = Math.sign(delta);
      distance = nextDirection === direction ? distance + Math.abs(delta) : Math.abs(delta);
      direction = nextDirection;
      // Small thresholds avoid jitter while making upward scrolling feel responsive.
      if (distance >= (direction > 0 ? 14 : 6)) {
        element.dataset.hidden = direction > 0 ? "true" : "false";
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", reveal);
    element.addEventListener("focusin", reveal);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", reveal);
      element.removeEventListener("focusin", reveal);
      delete element.dataset.hidden;
    };
  }, [menuOpen, pathname]);

  useGSAP(() => {
    const element = root.current;
    element.dataset.enhanced = "true";
    const media = gsap.matchMedia();
    media.add("all", () => {
      if (!enabled) return;
      if (pathname === "/") return; // The homepage hero owns the coordinated entrance.
      gsap.from(".navbar__bar", { y: -12, opacity: 0, duration: 0.65, ease: animationConfig.ease.reveal, clearProps: "transform,opacity" });
    }, root);
    return () => { media.revert(); delete element.dataset.enhanced; };
  }, { scope: root, dependencies: [pathname, enabled], revertOnUpdate: true });

  return (
    <header ref={root} className="site-header" data-home={pathname === "/"} data-theme={theme} data-scrolled={scrolled}>
      <Container className="navbar__bar">
        <Link className="site-brand" href="/" aria-label="KHUSM home"><Logo theme={theme} /></Link>
        <nav className="desktop-navigation" aria-label="Main navigation">
          {navigation.map(({ label, href }) => <Link key={href} href={href} className="navbar__link" aria-current={href === pathname ? "page" : undefined}>{label}</Link>)}
        </nav>
        <a className="button button--primary button--sm navbar__contact" href={contact.href}>{contact.label}<ArrowUpRight size={16} aria-hidden="true" /></a>
        <button type="button" className="navbar__toggle" aria-label="Open navigation" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-haspopup="dialog" onClick={() => setMenuOpen(true)}><span>Menu</span><Menu size={22} aria-hidden="true" /></button>
      </Container>
      <details className="mobile-fallback">
        <summary>Menu</summary>
        <nav aria-label="Mobile navigation fallback">{navigation.map(({ label, href }) => <Link key={href} href={href}>{label}</Link>)}<a href={contact.href}>{contact.label}</a></nav>
      </details>
      <MobileMenu open={menuOpen} onClose={closeMenu} pathname={pathname} />
      <MotionNotice />
    </header>
  );
}
