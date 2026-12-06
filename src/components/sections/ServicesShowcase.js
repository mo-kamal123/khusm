"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

export default function ServicesShowcase({ items }) {
  const root = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(() => {
    const element = root.current;
    const rows = Array.from(element.querySelectorAll(".services__item"));
    const preview = element.querySelector(".services__preview");
    element.dataset.enhanced = "true";
    const updateActive = () => {
      const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect().height ?? 80;
      const readingLine = window.innerWidth >= 768
        ? window.innerHeight * 0.46
        : headerHeight + preview.getBoundingClientRect().height + 32 + rows[0].getBoundingClientRect().height / 2;
      let closest = 0;
      let distance = Infinity;
      rows.forEach((row, index) => {
        const bounds = row.getBoundingClientRect();
        const delta = Math.abs(bounds.top + bounds.height / 2 - readingLine);
        if (delta < distance) { distance = delta; closest = index; }
      });
      setActiveIndex((previous) => previous === closest ? previous : closest);
    };
    // Activation is functional, so it remains enabled when decorative motion is reduced.
    ScrollTrigger.create({
      trigger: element, start: "top bottom", end: "bottom top",
      onUpdate: updateActive, onRefresh: updateActive,
    });
    return () => { delete element.dataset.enhanced; };
  }, { scope: root });

  return (
    <div ref={root} className="services__showcase" data-active-index={activeIndex}>
      <div className="services__preview-column">
        <div className="services__preview" aria-hidden="true">
          {items.map((service, index) => (
            <figure key={service.id} className="services__panel" data-active={index === activeIndex} data-position={index < activeIndex ? "before" : index > activeIndex ? "after" : "active"}>
              <Image src={service.image} alt="" fill sizes="(min-width: 768px) 34vw, 100vw" className="services__image" />
              <div className="services__image-shade" />
              <span className="services__image-index">{String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
              <figcaption>{service.description}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="services__list">
        {items.map((service, index) => (
          <article key={service.id} id={service.id} className="services__item" data-active={index === activeIndex} tabIndex={-1} aria-labelledby={`${service.id}-title`}>
            <div>
              <h3 id={`${service.id}-title`}><a href={`#${service.id}`} className="services__link" aria-current={index === activeIndex ? "true" : undefined}><span>{service.title}</span><sup aria-hidden="true">{`{${String(index + 1).padStart(2, "0")}}`}</sup></a></h3>
              <p className="services__item-description">{service.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
