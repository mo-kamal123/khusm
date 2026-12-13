"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import ServiceDropdown from "@/components/ui/ServiceDropdown";

export default function ContactForm({ services }) {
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
    <form className="contact__form" onSubmit={handleSubmit} aria-label="Project inquiry">
      <p className="contact__form-caption">Tell us what you have in mind.</p>
      <div className="contact__fields">
        <label className="contact__field"><span>Name <span aria-hidden="true">*</span></span><input name="name" autoComplete="name" placeholder="Your full name" required maxLength={120} pattern=".*\S.*" /></label>
        <label className="contact__field"><span>Email <span aria-hidden="true">*</span></span><input type="email" name="email" autoComplete="email" placeholder="you@company.com" required maxLength={254} /></label>
        <div className="contact__field"><span>Service <span aria-hidden="true">*</span></span><ServiceDropdown services={services} value={service} onChange={(value) => { setService(value); setServiceInvalid(false); }} invalid={serviceInvalid} triggerRef={serviceRef} /></div>
        <label className="contact__field contact__message"><span>Project <span aria-hidden="true">*</span></span><textarea name="message" rows={2} placeholder="A little about your idea and what you’d like to achieve…" required minLength={10} maxLength={5000} /></label>
      </div>
      <div className="contact__actions">
        <button type="submit" className="button contact__submit">
          <span key={`label-${submission}`} className="contact__submit-label" data-animate={submission > 0}>Send Your Message</span>
          <span key={`arrow-${submission}`} className="contact__submit-icon" data-animate={submission > 0} aria-hidden="true"><ArrowUpRight size={24} /></span>
        </button>
      </div>
    </form>
  );
}
