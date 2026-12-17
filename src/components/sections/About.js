import Section from "@/components/ui/Section";
import Image from "next/image";
import AboutMotion from "@/components/animations/AboutMotion";

export default function About({ t }) {
  const aboutContent = t("about", { returnObjects: true });
  return (
    <Section theme="light" id="about" className="about" aria-labelledby="about-title" tabIndex={-1}>
      <AboutMotion>
        <h2 id="about-title" className="about__title">{aboutContent.title}<span className="about__title-layer" aria-hidden="true">{aboutContent.title}</span></h2>
        <div className="about__body">
          <figure className="about__visual"><Image src="/images/about/team.jpg" alt={aboutContent.imageAlt} fill sizes="(min-width: 768px) 45vw, 100vw" /></figure>
        <div className="about__copy">
          <p className="about__introduction">{aboutContent.introduction}</p>
          <p className="about__description">{aboutContent.description}</p>
        </div>
        </div>
      </AboutMotion>
    </Section>
  );
}
