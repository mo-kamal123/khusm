import Container from "@/components/ui/Container";
import Image from "next/image";
import contactLogo from "../../../public/images/logo-white-cropped.png";
import ContactForm from "@/components/ui/ContactForm";
import ContactMotion from "@/components/animations/ContactMotion";
import { contactContent } from "@/constants/contact";
import { inter, spaceGrotesk } from "@/lib/fonts";

export default function Contact() {
  return (
    <ContactMotion className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <Container className="contact__layout">
        <header className="contact__heading">
          <p className="contact__eyebrow">{contactContent.eyebrow}</p>
          <div className="contact__title-row">
            <h2 id="contact-title">{contactContent.title}<br /><span>{contactContent.highlight}</span></h2>
          </div>
          <p className="contact__description">Have an idea in mind? Tell us a little about it, and let’s figure out the next step together.</p>
        </header>
        <div className="contact__form-scene">
          <Image src={contactLogo} alt="" aria-hidden="true" sizes="(max-width: 767px) 90vw, 45vw" className="contact__watermark" />
          <ContactForm services={contactContent.services} />
        </div>
      </Container>
    </ContactMotion>
  );
}
