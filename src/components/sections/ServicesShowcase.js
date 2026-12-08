"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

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
        : Math.min(window.innerHeight * 0.65, headerHeight + preview.getBoundingClientRect().height + 32 + rows[0].getBoundingClientRect().height / 2);
      let closest = 0;
      let distance = Infinity;
      rows.forEach((row, index) => {
        const bounds = row.getBoundingClientRect();
        const delta = Math.abs(bounds.top + bounds.height / 2 - readingLine);
        if (delta < distance) { distance = delta; closest = index; }
      });
      setActiveIndex((previous) => previous === closest ? previous : closest);
    };
    const media = gsap.matchMedia();
    // Active-service progression remains functional with reduced motion.
    media.add({ all: "all", sequence: "(min-height: 34rem)", mobile: "(max-width: 767px)" }, (context) => {
      if (!context.conditions.sequence) {
        ScrollTrigger.create({ trigger: element, start: "top bottom", end: "bottom top", onUpdate: updateActive, onRefresh: updateActive });
        return;
      }
      element.dataset.scrollSequence = "true";
      const section = element.closest(".services");
      section.dataset.sequenceFrame = "true";
      let activationRange = 1;
      const updateSequence = (self) => {
        const index = Math.min(items.length - 1, Math.floor(self.progress / activationRange * items.length));
        setActiveIndex((previous) => previous === index ? previous : index);
      };
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${Math.max(180, window.innerHeight * 0.2) * items.length}`,
        pin: section,
        pinSpacing: true,
        refreshPriority: 10,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: updateSequence,
        onRefresh: (self) => {
          const pinnedHeight = section.getBoundingClientRect().height;
          activationRange = Math.min(1, Math.max(0.25, 1 - Math.max(0, window.innerHeight - pinnedHeight) / (self.end - self.start)));
          rows.forEach((row, index) => { row.dataset.serviceScroll = String(self.start + (index + 0.25) / items.length * activationRange * (self.end - self.start)); });
          updateSequence(self);
        },
      });
      const refreshFrame = requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
      return () => {
        cancelAnimationFrame(refreshFrame);
        delete element.dataset.scrollSequence;
        delete section.dataset.sequenceFrame;
        rows.forEach((row) => delete row.dataset.serviceScroll);
      };
    });
    return () => { media.revert(); delete element.dataset.enhanced; };
  }, { scope: root, dependencies: [items] });

  function navigateService(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const row = event.currentTarget.closest(".services__item");
    if (!row.dataset.serviceScroll) return;
    event.preventDefault();
    history.pushState(history.state, "", `#${row.id}`);
    window.scrollTo({ top: Number(row.dataset.serviceScroll), behavior: "instant" });
    row.focus({ preventScroll: true });
  }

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
              <h3 id={`${service.id}-title`}><a href={`#${service.id}`} onClick={navigateService} className="services__link" aria-current={index === activeIndex ? "true" : undefined}><span>{service.title}</span><sup aria-hidden="true">{`{${String(index + 1).padStart(2, "0")}}`}</sup></a></h3>
              <p className="services__item-description">{service.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
