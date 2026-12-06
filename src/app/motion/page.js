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

export const metadata = { title: "Motion preview | KHUSM", robots: { index: false, follow: false } };

export default function MotionPreview() {
  return (
    <>
      <main id="motion-content">
        <Section index={0} aria-labelledby="motion-title">
          <div className="preview-topline"><Logo theme="dark" /><Link className="animated-link" href="/design-system">Design system</Link></div>
          <p className="eyebrow">Phase 03 / Motion infrastructure</p>
          <CharacterReveal as="h1" id="motion-title" className="heading" trigger="entrance">Motion with intention.</CharacterReveal>
          <p className="section-heading__description">An isolated component playground. Scroll to review reveals, parallax, counters, and a seamless text loop. These are demonstration values, not company claims.</p>
          <div className="preview-rule preview-actions"><MagneticButton href="#text-motion">Explore motion</MagneticButton><Link href="#continuous-motion" className="animated-link">Skip to continuous motion</Link></div>
        </Section>
        <Section index={1} id="text-motion" aria-labelledby="text-title">
          <SectionHeading id="text-title" eyebrow="01 / Text">Different rhythms. One system.</SectionHeading>
          <div className="preview-rule motion-demo__grid">
            <div className="motion-demo__sample"><p className="eyebrow">Masked words</p><TextReveal as="h3" split="words">Ideas become clearer, word by word.</TextReveal></div>
            <div className="motion-demo__sample"><p className="eyebrow">Masked lines</p><TextReveal as="h3">Responsive lines reflow as the viewport changes.</TextReveal></div>
            <div className="motion-demo__sample"><p className="eyebrow">Scroll-linked text</p><TextReveal as="h3" split="words" mask={false} scrub={0.5}>A reveal that follows your scroll.</TextReveal></div>
            <ScrollReveal className="motion-demo__sample" variant="fade"><p className="eyebrow">Fade</p><h3>A quieter entrance.</h3><p className="preview-note">Opacity only. Content remains readable when motion is disabled.</p></ScrollReveal>
          </div>
        </Section>
        <Section index={2} aria-labelledby="visual-title">
          <SectionHeading id="visual-title" eyebrow="02 / Visual motion" description="A restrained clipping reveal and scroll-linked translation. Travel reduces on smaller screens.">Depth without distraction.</SectionHeading>
          <ScrollReveal className="motion-demo__frame" variant="clip"><Parallax distance={32} scale={1.2}><div className="motion-demo__art" aria-label="Abstract teal typography sample">Aa / 03</div></Parallax></ScrollReveal>
          <StaggerReveal className="preview-rule motion-demo__grid">
            <div className="motion-demo__sample"><p className="eyebrow">01 / Stagger</p><h3>Establish context.</h3></div>
            <div className="motion-demo__sample"><p className="eyebrow">02 / Stagger</p><h3>Guide attention.</h3></div>
          </StaggerReveal>
        </Section>
        <Section index={3} id="continuous-motion" aria-labelledby="continuous-title">
          <SectionHeading id="continuous-title" eyebrow="03 / Numbers & loops" description="A sample counter and a loop with an explicit pause control. Reduced-motion mode presents the final value and a static, wrapping list.">Keep the user in control.</SectionHeading>
          <div className="preview-rule"><p className="preview-caption">DEMO VALUE / NOT A COMPANY METRIC</p><AnimatedCounter value={128} className="motion-demo__counter" /></div>
          <div className="preview-rule"><Marquee items={["Design", "Develop", "Refine", "Repeat"]} label="Demonstration process" className="motion-demo__marquee" /></div>
          <div className="preview-rule preview-actions"><MagneticButton href="/design-system" variant="secondary">Back to design system</MagneticButton><p className="preview-caption">MOTION COMPONENT PREVIEW</p></div>
        </Section>
      </main>
    </>
  );
}
