import Image from "next/image";
import Container from "@/components/ui/Container";
import ProcessMotion from "@/components/animations/ProcessMotion";
import { processContent } from "@/constants/process";
import { inter, spaceGrotesk } from "@/lib/fonts";

export default function Process() {
  return (
    <ProcessMotion className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <Container className="process__inner">
        <header className="process__heading">
          <p className="process__eyebrow">{processContent.eyebrow}</p>
          <h2 id="process-title">{processContent.title}</h2>
        </header>
        <ol className="process__timeline" aria-label="Our development process">
          <li className="process__line" aria-hidden="true"><span /></li>
          {processContent.items.map((step, index) => (
            <li key={step.id} id={`process-${step.id}`} className="process__step" tabIndex={-1} aria-labelledby={`process-${step.id}-title`}>
              <div className="process__copy">
                <h3 id={`process-${step.id}-title`}>{step.title}</h3>
                <p className="process__description">{step.description}</p>
              </div>
              <a href={`#process-${step.id}`} className="process__marker" aria-label={`Step ${index + 1}: ${step.title}`}><span aria-hidden="true">{index + 1}</span></a>
              <div className="process__image-frame">
                <figure className="process__visual">
                  <div className="process__image-canvas"><Image src={step.image} alt="" fill sizes="(min-width: 768px) 42vw, 100vw" className="process__image" /></div>
                </figure>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </ProcessMotion>
  );
}
