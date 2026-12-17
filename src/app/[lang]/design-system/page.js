import { getTranslations } from "@/i18n/server";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import AnimatedLink from "@/components/ui/AnimatedLink";
import Button from "@/components/ui/Button";
import IconButton from "@/components/ui/IconButton";
import Logo from "@/components/ui/Logo";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

const palette = [
  { name: "Brand teal", hex: "#27ACA2" },
  { name: "Charcoal", hex: "#232323" },
  { name: "White", hex: "#FCFCFC" },
  { name: "Accessible teal · light surfaces", hex: "#08776F" },
];

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = await getTranslations(lang);
  return { title: t("preview.design.meta"), robots: { index: false, follow: false }, alternates: { languages: { en: "/en/design-system", ar: "/ar/design-system" } } };
}

export default async function Home({ params }) {
  const { lang } = await params;
  const t = await getTranslations(lang);
  const copy = t("preview.design", { returnObjects: true });
  return (
    <>
      <main id="foundation">
        <Section index={0} aria-labelledby="foundation-title">
          <div className="preview-topline">
            <Logo theme="dark" />
            <span className="preview-caption">{copy.caption}</span>
          </div>
          <SectionHeading as="h1" id="foundation-title" eyebrow={copy.foundation} description={copy.intro}>
            {copy.identity}<br />{copy.perspectives}
          </SectionHeading>
          <div className="preview-rule preview-actions">
            <Button href="#palette">{copy.explore} <ArrowDown size={16} aria-hidden="true" /></Button>
            <AnimatedLink href="#components">{copy.componentsLink}</AnimatedLink>
          </div>
        </Section>

        <Section index={1} id="palette" aria-labelledby="palette-title">
          <div className="preview-topline"><Logo theme="light" /><span className="preview-caption">{copy.light}</span></div>
          <SectionHeading id="palette-title" eyebrow={copy.color} description={copy.colorDescription}>{copy.colorTitle}</SectionHeading>
          <div className="layout-grid preview-palette preview-rule">
            {palette.map(({ hex }, index) => (
              <div key={hex}>
                <div className="preview-swatch" style={{ backgroundColor: hex }} />
                <p>{copy.palette[index]}</p><p className="preview-caption">{hex}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section index={2} id="components" aria-labelledby="components-title">
          <SectionHeading id="components-title" eyebrow={copy.components} description={copy.componentsDescription}>{copy.componentsTitle}</SectionHeading>
          <div className="preview-rule preview-stack">
            <div className="preview-actions">
              <Button href="#typography">{copy.primary} <ArrowUpRight size={16} aria-hidden="true" /></Button>
              <Button href="#typography" variant="secondary">{copy.secondary}</Button>
              <Button href="#typography" variant="ghost">{copy.ghost}</Button>
              <IconButton href="#typography" label={copy.typographyLink}><ArrowDown size={18} /></IconButton>
            </div>
            <div className="preview-actions">
              <Button size="sm" disabled>{copy.disabled}</Button>
              <Button href="#typography" disabled variant="secondary">{copy.disabledLink}</Button>
              <AnimatedLink href="#typography">{copy.link}</AnimatedLink>
            </div>
          </div>
        </Section>

        <Section index={3} id="typography" aria-labelledby="typography-title">
          <SectionHeading id="typography-title" eyebrow={copy.typography}>{copy.typographyTitle}</SectionHeading>
          <div className="preview-rule preview-stack">
            <p className="preview-type">Aa — 0123</p>
            <p className="preview-subheading">{copy.font}</p>
            <p className="preview-note">{copy.typographyDescription}</p>
            <div className="preview-actions">
              <Button href="#foundation">{copy.back} <ArrowUpRight size={16} aria-hidden="true" /></Button>
              <Button href="#components" variant="secondary">{copy.review}</Button>
              <IconButton href="#components" label={copy.return}><ArrowUpRight size={18} /></IconButton>
            </div>
            <p className="preview-caption">{copy.note}</p>
          </div>
        </Section>
      </main>
    </>
  );
}
