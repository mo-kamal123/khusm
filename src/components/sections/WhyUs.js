import { Check, X } from "lucide-react";
import Container from "@/components/ui/Container";
import WhyUsMotion from "@/components/animations/WhyUsMotion";
import { inter, spaceGrotesk } from "@/lib/fonts";

export default function WhyUs({ t }) {
  const whyUsContent = t("whyUs", { returnObjects: true });
  return (
    <WhyUsMotion className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <Container className="why-us__inner">
        <header className="why-us__heading">
          <p className="why-us__eyebrow">{whyUsContent.eyebrow}</p>
          <h2 id="why-us-title">{whyUsContent.title}</h2>
        </header>
        <div className="why-us__comparison">
          <article className="why-us__card why-us__card--khusm" aria-labelledby="why-us-khusm">
            <h3 id="why-us-khusm">{whyUsContent.brand}</h3>
            <ul>{whyUsContent.khusm.map((text) => <li key={text}><Check size={18} strokeWidth={1.7} aria-hidden="true" /><span>{text}</span></li>)}</ul>
          </article>
          <div className="why-us__circles" aria-hidden="true">
            <span className="why-us__circle why-us__circle--khusm">{whyUsContent.brand}</span>
            <span className="why-us__circle why-us__circle--other">{whyUsContent.otherCircle}</span>
          </div>
          <article className="why-us__card why-us__card--other" aria-labelledby="why-us-other">
            <h3 id="why-us-other">{whyUsContent.other}</h3>
            <ul>{whyUsContent.others.map((text) => <li key={text}><X size={18} strokeWidth={1.7} aria-hidden="true" /><span>{text}</span></li>)}</ul>
          </article>
        </div>
      </Container>
    </WhyUsMotion>
  );
}
