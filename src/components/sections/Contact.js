import Container from "@/components/ui/Container";
import Image from "next/image";
import contactLogo from "../../../public/images/logo-white-cropped.png";
import ContactForm from "@/components/ui/ContactForm";
import SocialIcon from "@/components/ui/SocialIcon";
import ContactMotion from "@/components/animations/ContactMotion";
import { inter, spaceGrotesk } from "@/lib/fonts";

export default function Contact({ t }) {
  const contactContent = t("contact", { returnObjects: true });
  return (
    <ContactMotion className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <Image src={contactLogo} alt="" aria-hidden="true" sizes="(max-width: 767px) 65vw, 36vw" className="contact__watermark" />
      <Container className="contact__layout">
        <header className="contact__heading">
          <p className="contact__eyebrow">{contactContent.eyebrow}</p>
          <div className="contact__title-row">
            <h2 id="contact-title">{contactContent.title}<br /><span>{contactContent.highlight}</span></h2>
          </div>
          <p className="contact__description">{contactContent.description}</p>
          <ul className="contact__socials" aria-label={t("common.socialMedia")}>
            {contactContent.socials.map(({ label, href }) => <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={t("common.newTab", { label })}>
                <span className="contact__social-icon"><SocialIcon name={label} filled /></span><span>{label}</span>
              </a>
            </li>)}
          </ul>
        </header>
        <ContactForm services={contactContent.services} />
      </Container>
    </ContactMotion>
  );
}
