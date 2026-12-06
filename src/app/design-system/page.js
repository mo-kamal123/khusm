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

export const metadata = { title: "Design system | KHUSM", robots: { index: false, follow: false } };

export default function Home() {
  return (
    <>
      <main id="foundation">
        <Section index={0} aria-labelledby="foundation-title">
          <div className="preview-topline">
            <Logo theme="dark" />
            <span className="preview-caption">DESIGN SYSTEM / PHASE 02</span>
          </div>
          <SectionHeading as="h1" id="foundation-title" eyebrow="01 / Foundation" description="A shared visual language drawn from the KHUSM identity. Teal accents, expressive type, and a deliberate rhythm of dark and light.">
            One identity.<br />Two perspectives.
          </SectionHeading>
          <div className="preview-rule preview-actions">
            <Button href="#palette">Explore the palette <ArrowDown size={16} aria-hidden="true" /></Button>
            <AnimatedLink href="#components">View components</AnimatedLink>
          </div>
        </Section>

        <Section index={1} id="palette" aria-labelledby="palette-title">
          <div className="preview-topline"><Logo theme="light" /><span className="preview-caption">LIGHT SURFACE</span></div>
          <SectionHeading id="palette-title" eyebrow="02 / Color" description="The original teal stays at the center. A darker teal supports readable text on light surfaces.">The logo sets the tone.</SectionHeading>
          <div className="layout-grid preview-palette preview-rule">
            {palette.map(({ name, hex }) => (
              <div key={hex}>
                <div className="preview-swatch" style={{ backgroundColor: hex }} />
                <p>{name}</p><p className="preview-caption">{hex}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section index={2} id="components" aria-labelledby="components-title">
          <SectionHeading id="components-title" eyebrow="03 / Components" description="Square edges, generous targets, and clear keyboard focus. Shared controls adapt to the surface around them.">Built to work together.</SectionHeading>
          <div className="preview-rule preview-stack">
            <div className="preview-actions">
              <Button href="#typography">Primary <ArrowUpRight size={16} aria-hidden="true" /></Button>
              <Button href="#typography" variant="secondary">Secondary</Button>
              <Button href="#typography" variant="ghost">Ghost</Button>
              <IconButton href="#typography" label="View typography"><ArrowDown size={18} /></IconButton>
            </div>
            <div className="preview-actions">
              <Button size="sm" disabled>Disabled</Button>
              <Button href="#typography" disabled variant="secondary">Disabled link</Button>
              <AnimatedLink href="#typography">An understated link</AnimatedLink>
            </div>
          </div>
        </Section>

        <Section index={3} id="typography" aria-labelledby="typography-title">
          <SectionHeading id="typography-title" eyebrow="04 / Typography">Clarity at every scale.</SectionHeading>
          <div className="preview-rule preview-stack">
            <p className="preview-type">Aa — 0123</p>
            <p className="preview-subheading">Geist Sans. A clear voice for complex ideas.</p>
            <p className="preview-note">Fluid typography and responsive spacing maintain hierarchy from small screens to wide displays. Geist Mono gives labels and technical details their own quiet rhythm.</p>
            <div className="preview-actions">
              <Button href="#foundation">Back to foundation <ArrowUpRight size={16} aria-hidden="true" /></Button>
              <Button href="#components" variant="secondary">Review controls</Button>
              <IconButton href="#components" label="Return to component examples"><ArrowUpRight size={18} /></IconButton>
            </div>
            <p className="preview-caption">COMPONENT PREVIEW ONLY · WEBSITE SECTIONS BEGIN IN LATER PHASES</p>
          </div>
        </Section>
      </main>
    </>
  );
}
