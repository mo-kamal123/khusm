import Section from "@/components/ui/Section";
import AboutMotion from "@/components/animations/AboutMotion";
import { aboutContent } from "@/constants/about";

export default function About() {
  return (
    <Section theme="light" id="about" className="about" aria-labelledby="about-title" tabIndex={-1}>
      <AboutMotion>
        <h2 id="about-title" className="about__title">{aboutContent.title}</h2>
        <div className="about__copy">
          <p className="about__introduction">{aboutContent.introduction}</p>
          <p className="about__description">{aboutContent.description}</p>
        </div>
      </AboutMotion>
    </Section>
  );
}
