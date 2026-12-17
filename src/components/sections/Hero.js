import Image, { getImageProps } from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import character from "../../../public/images/Hero khusm try.webp";
import background from "../../../public/images/Teal Arc on Dark Gradient.png";
import HeroMotion from "@/components/animations/HeroMotion";
import Container from "@/components/ui/Container";
import MagneticButton from "@/components/animations/MagneticButton";
import Button from "@/components/ui/Button";
import { inter, spaceGrotesk } from "@/lib/fonts";

export default function Hero({ t }) {
  const heroContent = t("hero", { returnObjects: true });
  const { props: backgroundProps } = getImageProps({ src: background, alt: "", fill: true, sizes: "100vw" });

  return (
    <HeroMotion className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <div className="hero__background" aria-hidden="true">
        <picture>
          <source media="(min-width: 48rem)" srcSet={backgroundProps.srcSet} sizes={backgroundProps.sizes} />
          <Image src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'/%3E" alt="" fill className="hero__background-image" />
        </picture>
      </div>
      <Container className="hero__stage">
        <p className="hero__eyebrow">{heroContent.eyebrow}</p>
        <div className="hero__visual">
          <h1 id="hero-title" className="hero__headline" aria-label={heroContent.headline.join(" ")}>
            {heroContent.headline.map((part) => <span className="hero__headline-part" aria-hidden="true" key={part}>{part}</span>)}
          </h1>
          <p className="hero__strapline">{heroContent.strapline}</p>
          <div className="hero__figure" aria-hidden="true">
            <div className="hero__character-motion"><Image src={character} alt="" fill preload sizes="(min-width: 1280px) 80vw, (min-width: 768px) 85vw, 100vw" className="hero__character" /></div>
          </div>
        </div>
        <div className="hero__description" id="hero-details" tabIndex={-1}>
          <p>{heroContent.description}</p>
        </div>
        <div className="hero__actions">
          <MagneticButton href={heroContent.primaryAction.href}>{heroContent.primaryAction.label}<ArrowUpRight size={17} aria-hidden="true" /></MagneticButton>
          <Button variant="secondary" className="hero__secondary" href={heroContent.secondaryAction.href}>{heroContent.secondaryAction.label}<ArrowDown size={17} aria-hidden="true" /></Button>
        </div>
        <div className="hero__bottom"><span>{heroContent.purpose}</span><a href="#about" className="hero__scroll">{heroContent.scroll}<ArrowDown size={14} aria-hidden="true" /></a><span className="hero__edition">{heroContent.edition}</span></div>
      </Container>
    </HeroMotion>
  );
}
