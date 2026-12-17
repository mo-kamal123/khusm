import { getTranslations } from "@/i18n/server";
import { localizedPath } from "@/i18n/config";
import Link from "next/link";
import Logo from "@/components/ui/Logo";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import TextReveal from "@/components/animations/TextReveal";
import CharacterReveal from "@/components/animations/CharacterReveal";
import ScrollReveal from "@/components/animations/ScrollReveal";
import StaggerReveal from "@/components/animations/StaggerReveal";
import Parallax from "@/components/animations/Parallax";
import MagneticButton from "@/components/animations/MagneticButton";
import AnimatedCounter from "@/components/animations/AnimatedCounter";
import Marquee from "@/components/animations/Marquee";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = await getTranslations(lang);
  return { title: t("preview.motion.meta"), robots: { index: false, follow: false }, alternates: { languages: { en: "/en/motion", ar: "/ar/motion" } } };
}

export default async function MotionPreview({ params }) {
  const { lang } = await params;
  const t = await getTranslations(lang);
  const copy = t("preview.motion", { returnObjects: true });
  return (
    <>
      <main id="motion-content">
        <Section index={0} aria-labelledby="motion-title">
          <div className="preview-topline"><Logo theme="dark" /><Link className="animated-link" href={localizedPath("/design-system", lang)}>{copy.designLink}</Link></div>
          <p className="eyebrow">{copy.eyebrow}</p>
          <CharacterReveal as="h1" id="motion-title" className="heading" trigger="entrance">{copy.title}</CharacterReveal>
          <p className="section-heading__description">{copy.intro}</p>
          <div className="preview-rule preview-actions"><MagneticButton href="#text-motion">{copy.explore}</MagneticButton><Link href="#continuous-motion" className="animated-link">{copy.skip}</Link></div>
        </Section>
        <Section index={1} id="text-motion" aria-labelledby="text-title">
          <SectionHeading id="text-title" eyebrow={copy.text}>{copy.textTitle}</SectionHeading>
          <div className="preview-rule motion-demo__grid">
            <div className="motion-demo__sample"><p className="eyebrow">{copy.words}</p><TextReveal as="h3" split="words">{copy.wordsSample}</TextReveal></div>
            <div className="motion-demo__sample"><p className="eyebrow">{copy.lines}</p><TextReveal as="h3">{copy.linesSample}</TextReveal></div>
            <div className="motion-demo__sample"><p className="eyebrow">{copy.scroll}</p><TextReveal as="h3" split="words" mask={false} scrub={0.5}>{copy.scrollSample}</TextReveal></div>
            <ScrollReveal className="motion-demo__sample" variant="fade"><p className="eyebrow">{copy.fade}</p><h3>{copy.fadeSample}</h3><p className="preview-note">{copy.fadeNote}</p></ScrollReveal>
          </div>
        </Section>
        <Section index={2} aria-labelledby="visual-title">
          <SectionHeading id="visual-title" eyebrow={copy.visual} description={copy.visualDescription}>{copy.visualTitle}</SectionHeading>
          <ScrollReveal className="motion-demo__frame" variant="clip"><Parallax distance={32} scale={1.2}><div className="motion-demo__art" aria-label={copy.artLabel}>Aa / 03</div></Parallax></ScrollReveal>
          <StaggerReveal className="preview-rule motion-demo__grid">
            <div className="motion-demo__sample"><p className="eyebrow">{copy.stagger1}</p><h3>{copy.context}</h3></div>
            <div className="motion-demo__sample"><p className="eyebrow">{copy.stagger2}</p><h3>{copy.attention}</h3></div>
          </StaggerReveal>
        </Section>
        <Section index={3} id="continuous-motion" aria-labelledby="continuous-title">
          <SectionHeading id="continuous-title" eyebrow={copy.numbers} description={copy.numbersDescription}>{copy.numbersTitle}</SectionHeading>
          <div className="preview-rule"><p className="preview-caption">{copy.demo}</p><AnimatedCounter value={128} className="motion-demo__counter" /></div>
          <div className="preview-rule"><Marquee items={copy.items} label={copy.process} className="motion-demo__marquee" /></div>
          <div className="preview-rule preview-actions"><MagneticButton href={localizedPath("/design-system", lang)} variant="secondary">{copy.back}</MagneticButton><p className="preview-caption">{copy.note}</p></div>
        </Section>
      </main>
    </>
  );
}
