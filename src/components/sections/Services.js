import Section from "@/components/ui/Section";
import ServicesShowcase from "./ServicesShowcase";
import { servicesContent } from "@/constants/services";
import { inter, spaceGrotesk } from "@/lib/fonts";

export default function Services() {
  return (
    <div className="services-scene">
    <Section theme="dark" id="services" className={`services ${spaceGrotesk.variable} ${inter.variable}`} aria-labelledby="services-title" tabIndex={-1}>
      <div className="services__header">
        <p className="services__eyebrow">02 / Our services</p>
        <div className="services__heading">
          <h2 id="services-title">{servicesContent.title} <span>{servicesContent.accent}</span></h2>
          <p className="services__introduction">{servicesContent.introduction}</p>
        </div>
      </div>
      <ServicesShowcase items={servicesContent.items} />
    </Section>
    </div>
  );
}
