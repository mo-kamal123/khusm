import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import character from "../../../public/images/Hero khusm try.png";
import background from "../../../public/images/Teal Arc on Dark Gradient.png";
import HeroMotion from "@/components/animations/HeroMotion";
import Container from "@/components/ui/Container";
import MagneticButton from "@/components/animations/MagneticButton";
import { heroContent } from "@/constants/home";

export default function Hero() {
  return (
    <HeroMotion>
      <div className="hero__background" aria-hidden="true"><Image src={background} alt="" fill sizes="100vw" preload className="hero__background-image" /></div>
      <Container className="hero__stage">
        <div className="hero__heading">
          <p className="hero__eyebrow">{heroContent.eyebrow}</p>
          <h1 id="hero-title" className="hero__headline">{heroContent.headline.map((line, index) => <span className={`hero__headline-line${index === 1 ? " hero__headline-accent" : ""}`} key={line}>{line}{index === 0 ? " " : ""}</span>)}</h1>
        </div>
        <div className="hero__figure" aria-hidden="true">
          <div className="hero__character-motion"><Image src={character} alt="" fill preload sizes="(min-width: 1280px) 50vw, (min-width: 768px) 65vw, 100vw" className="hero__character" /></div>
        </div>
        <div className="hero__description" id="hero-details" tabIndex={-1}>
          <span className="hero__small-label">Built for what’s next.</span>
          <p>{heroContent.description}</p>
        </div>
        <div className="hero__actions">
          <MagneticButton href={heroContent.primaryAction.href} size="lg">{heroContent.primaryAction.label}<ArrowUpRight size={18} aria-hidden="true" /></MagneticButton>
          <a className="hero__secondary" href={heroContent.secondaryAction.href}>{heroContent.secondaryAction.label}<ArrowDown size={16} aria-hidden="true" /></a>
        </div>
        <div className="hero__bottom"><span>Ideas. Code. Possibilities.</span><a href="#contact" className="hero__scroll">Scroll to connect<span><ArrowDown size={16} aria-hidden="true" /></span></a><span className="hero__edition">Independent thinking. Lasting impact.</span></div>
      </Container>
    </HeroMotion>
  );
}
