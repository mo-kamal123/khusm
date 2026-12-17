"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import ServiceDropdown from "@/components/ui/ServiceDropdown";
import { useTranslation } from "react-i18next";

export default function ContactForm({ services }) {
  const { t } = useTranslation();
  const [submission, setSubmission] = useState(0);
  const serviceRef = useRef(null);
  const [service, setService] = useState("");
  const [serviceInvalid, setServiceInvalid] = useState(false);
  function handleSubmit(event) {
    event.preventDefault();
    if (!service) {
      setServiceInvalid(true);
      serviceRef.current?.focus();
      return;
    }
    setSubmission((count) => count + 1);
  }

  return (
    <form className="contact__form" onSubmit={handleSubmit} aria-label={t("form.label")}>
      <p className="contact__form-caption">{t("form.caption")}</p>
      <div className="contact__fields">
        <label className="contact__field"><span>{t("form.name")} <span aria-hidden="true">*</span></span><input name="name" autoComplete="name" dir="auto" placeholder={t("form.namePlaceholder")} required maxLength={120} pattern=".*\S.*" /></label>
        <label className="contact__field"><span>{t("form.email")} <span aria-hidden="true">*</span></span><input type="email" name="email" autoComplete="email" dir="ltr" placeholder={t("form.emailPlaceholder")} required maxLength={254} /></label>
        <div className="contact__field"><span>{t("form.service")} <span aria-hidden="true">*</span></span><ServiceDropdown services={services} value={service} onChange={(value) => { setService(value); setServiceInvalid(false); }} invalid={serviceInvalid} triggerRef={serviceRef} /></div>
        <label className="contact__field contact__message"><span>{t("form.project")} <span aria-hidden="true">*</span></span><textarea name="message" rows={2} dir="auto" placeholder={t("form.projectPlaceholder")} required minLength={10} maxLength={5000} /></label>
      </div>
      <div className="contact__actions">
        <button type="submit" className="button contact__submit">
          <span key={`label-${submission}`} className="contact__submit-label" data-animate={submission > 0}>{t("form.send")}</span>
          <span key={`arrow-${submission}`} className="contact__submit-icon" data-animate={submission > 0} aria-hidden="true"><ArrowUpRight size={24} /></span>
        </button>
      </div>
    </form>
  );
}
