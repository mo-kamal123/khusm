import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import { navigation, contact } from "@/constants/navigation";
import MotionSettings from "@/components/ui/MotionSettings";

export default function Footer() {
  return (
    <footer className="site-footer" data-theme="dark">
      <Container>
        <div className="site-footer__grid">
          <div><Link href="/" className="site-brand" aria-label="KHUSM home"><Logo theme="dark" /></Link><p className="site-footer__description">Software. Thoughtfully engineered.</p></div>
          <nav aria-label="Footer navigation"><p className="eyebrow">Explore</p><ul>{navigation.map(({ label, href }) => <li key={href}><Link href={href} className="animated-link">{label}</Link></li>)}</ul></nav>
          <div id="contact" tabIndex={-1}><h2 className="eyebrow">Contact</h2><p className="site-footer__description">{contact.placeholder}</p></div>
        </div>
        <div className="site-footer__bottom"><p>© KHUSM. All rights reserved.</p><MotionSettings /><a className="animated-link site-footer__top" href="#main-content">Back to top<ArrowUpRight size={16} aria-hidden="true" /></a></div>
      </Container>
    </footer>
  );
}
