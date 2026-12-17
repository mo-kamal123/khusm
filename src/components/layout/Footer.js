import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import FooterWordmark from "@/components/ui/FooterWordmark";
import SocialIcon from "@/components/ui/SocialIcon";
import { inter, spaceGrotesk } from "@/lib/fonts";

// Add the real profile URLs here when the social accounts are ready.
const socials = [
  { label: "LinkedIn", href: null },
  { label: "Instagram", href: null },
  { label: "Facebook", href: null },
];

export default function Footer({ t }) {
  const footerContent = t("footer", { returnObjects: true });
  return (
    <footer className={`site-footer ${spaceGrotesk.variable} ${inter.variable}`} data-theme="dark">
      <Container>
        <div className="site-footer__contact" aria-label={footerContent.label}>
          <div className="site-footer__info">
            <p>{footerContent.location}</p>
            <p className="site-footer__hours">{footerContent.workingDays} · {footerContent.workingHours}</p>
          </div>
          <div className="site-footer__links">
            <a href={`mailto:${footerContent.email}`} dir="ltr">{footerContent.email}</a>
            <a href={`tel:${footerContent.phone.replace(/[^+\d]/g, "")}`} dir="ltr">{footerContent.phone}</a>
          </div>
        </div>
        <div className="site-footer__bar">
          <p>{footerContent.rights}</p>
          <div className="site-footer__actions">
            <ul className="site-footer__socials" aria-label={t("common.socialMedia")}>
              {socials.map(({ label, href }) => <li key={label}>{href
                ? <a href={href} className="site-footer__social" aria-label={label} target="_blank" rel="noopener noreferrer"><SocialIcon name={label} /></a>
                : <span className="site-footer__social" role="img" aria-label={t("footer.comingSoon", { label })} title={t("footer.comingSoon", { label })}><SocialIcon name={label} /></span>
              }</li>)}
            </ul>
            <a className="site-footer__top" href="#main-content">{footerContent.backToTop}<ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <FooterWordmark />
      </Container>
    </footer>
  );
}
