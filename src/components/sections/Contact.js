import Container from "@/components/ui/Container";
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
        </header>
        <ContactForm services={contactContent.services} />
      </Container>
    </ContactMotion>
  );
}
