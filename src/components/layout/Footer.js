import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import FooterWordmark from "@/components/ui/FooterWordmark";
import SocialIcon from "@/components/ui/SocialIcon";
import { inter, spaceGrotesk } from "@/lib/fonts";
import { footerContent } from "@/constants/footer";

// Add the real profile URLs here when the social accounts are ready.
const socials = [
  { label: "LinkedIn", href: null },
  { label: "Instagram", href: null },
  { label: "Facebook", href: null },
];

export default function Footer() {
  return (
    <footer className={`site-footer ${spaceGrotesk.variable} ${inter.variable}`} data-theme="dark">
      <Container>
        <div className="site-footer__contact" aria-label="Contact information">
          <div className="site-footer__info">
            <p>{footerContent.location}</p>
            <p className="site-footer__hours">{footerContent.workingDays} · {footerContent.workingHours}</p>
          </div>
          <div className="site-footer__links">
            <a href={`mailto:${footerContent.email}`}>{footerContent.email}</a>
            <a href={`tel:${footerContent.phone.replace(/[^+\d]/g, "")}`}>{footerContent.phone}</a>
          </div>
        </div>
        <div className="site-footer__bar">
          <p>© 2026 Khusm. All rights reserved.</p>
          <div className="site-footer__actions">
            <ul className="site-footer__socials" aria-label="Social media">
              {socials.map(({ label, href }) => <li key={label}>{href
                ? <a href={href} className="site-footer__social" aria-label={label} target="_blank" rel="noopener noreferrer"><SocialIcon name={label} /></a>
                : <span className="site-footer__social" role="img" aria-label={`${label} — profile coming soon`} title={`${label} — profile coming soon`}><SocialIcon name={label} /></span>
              }</li>)}
            </ul>
            <a className="site-footer__top" href="#main-content">Back to top<ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <FooterWordmark />
      </Container>
    </footer>
  );
}
