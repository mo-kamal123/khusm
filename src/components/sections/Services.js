import Section from "@/components/ui/Section";
import ServicesShowcase from "./ServicesShowcase";
import { servicesContent } from "@/constants/services";
import { inter, spaceGrotesk } from "@/lib/fonts";

export default function Services({ t }) {
  const content = t("services", { returnObjects: true });
  const items = servicesContent.items.map((item) => ({ ...item, ...content.items[item.id] }));
  return (
    <div className="services-scene">
    <Section theme="dark" id="services" className={`services ${spaceGrotesk.variable} ${inter.variable}`} aria-labelledby="services-title" tabIndex={-1}>
      <div className="services__header">
        <p className="services__eyebrow">{content.eyebrow}</p>
        <div className="services__heading">
          <h2 id="services-title">{content.title} <span>{content.accent}</span></h2>
          <p className="services__introduction">{content.introduction}</p>
        </div>
      </div>
      <ServicesShowcase items={items} />
    </Section>
    </div>
  );
}
