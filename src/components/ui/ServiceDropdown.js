"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function ServiceDropdown({ services, value, onChange, invalid, triggerRef }) {
  const { t } = useTranslation();
  const id = useId();
  const root = useRef(null);
  const search = useRef({ text: "", time: 0 });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (!root.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  useEffect(() => {
    if (open) root.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  function choose(index) {
    onChange(services[index]);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function onKeyDown(event) {
    const { key } = event;
    if (["ArrowDown", "ArrowUp", "Home", "End", "Enter", " ", "Escape"].includes(key)) event.preventDefault();
    if (key === "Escape" || key === "Tab") { setOpen(false); return; }
    if (key === "Enter" || key === " ") {
      if (open) choose(active);
      else { setActive(Math.max(0, services.indexOf(value))); setOpen(true); }
    } else if (key === "ArrowDown" || key === "ArrowUp") {
      const direction = key === "ArrowDown" ? 1 : -1;
      setActive(open ? (active + direction + services.length) % services.length : value ? services.indexOf(value) : direction > 0 ? 0 : services.length - 1);
      setOpen(true);
    } else if (key === "Home" || key === "End") {
      setActive(key === "Home" ? 0 : services.length - 1);
      setOpen(true);
    } else if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      const now = Date.now();
      const text = now - search.current.time < 600 ? search.current.text + key : key;
      search.current = { text, time: now };
      const index = services.findIndex((service) => service.toLowerCase().startsWith(text.toLowerCase()));
      if (index >= 0) { setActive(index); setOpen(true); }
    }
  }

  return (
    <div className="contact__dropdown" ref={root} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
      <input type="hidden" name="service" value={value} />
      <button ref={triggerRef} type="button" role="combobox" className="contact__dropdown-trigger" aria-labelledby={`${id}-label ${id}-value`} aria-expanded={open} aria-controls={open ? `${id}-list` : undefined} aria-haspopup="listbox" aria-required="true" aria-invalid={invalid || undefined} aria-describedby={invalid ? `${id}-error` : undefined} aria-activedescendant={open ? `${id}-option-${active}` : undefined} onKeyDown={onKeyDown} onClick={() => { setActive(Math.max(0, services.indexOf(value))); setOpen(!open); }}>
        <span id={`${id}-label`} className="contact__sr-only">{t("form.service")}</span>
        <span id={`${id}-value`} data-placeholder={!value}>{value || t("form.chooseService")}</span>
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      {open && <ul id={`${id}-list`} role="listbox" aria-label={t("form.services")} className="contact__dropdown-menu" data-lenis-prevent onMouseDown={(event) => event.preventDefault()}>
        {services.map((service, index) => <li key={service} id={`${id}-option-${index}`} role="option" aria-selected={value === service} data-active={active === index} onPointerMove={() => setActive(index)} onClick={() => choose(index)}>
          <span>{service}</span>{value === service && <Check size={15} aria-hidden="true" />}
        </li>)}
      </ul>}
      {invalid && <p id={`${id}-error`} className="contact__dropdown-error">{t("form.serviceError")}</p>}
    </div>
  );
}
