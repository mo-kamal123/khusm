"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import ServiceDropdown from "@/components/ui/ServiceDropdown";

export default function ContactForm({ services }) {
  const [preview, setPreview] = useState(null);
  const [submission, setSubmission] = useState(0);
  const previewRef = useRef(null);
  const serviceRef = useRef(null);
  const [service, setService] = useState("");
  const [serviceInvalid, setServiceInvalid] = useState(false);
  function reviewInquiry(event) {
    event.preventDefault();
    if (!service) {
      setServiceInvalid(true);
      serviceRef.current?.focus();
      return;
    }
    const data = new FormData(event.currentTarget);
    setSubmission((count) => count + 1);
    setPreview({ name: data.get("name").trim(), email: data.get("email").trim(), service: data.get("service"), message: data.get("message").trim() });
    requestAnimationFrame(() => previewRef.current?.focus({ preventScroll: true }));
  }

  return (
    <form className="contact__form" onSubmit={reviewInquiry} aria-label="Project inquiry">
      <p className="contact__form-caption">Tell us what you have in mind.</p>
      <div className="contact__fields">
        <label className="contact__field"><span>Name <span aria-hidden="true">*</span></span><input name="name" autoComplete="name" placeholder="Your full name" required maxLength={120} pattern=".*\S.*" /></label>
        <label className="contact__field"><span>Email <span aria-hidden="true">*</span></span><input type="email" name="email" autoComplete="email" placeholder="you@company.com" required maxLength={254} /></label>
        <div className="contact__field"><span>Service <span aria-hidden="true">*</span></span><ServiceDropdown services={services} value={service} onChange={(value) => { setService(value); setServiceInvalid(false); }} invalid={serviceInvalid} triggerRef={serviceRef} /></div>
        <label className="contact__field contact__message"><span>Project <span aria-hidden="true">*</span></span><textarea name="message" rows={4} placeholder="A little about your idea and what you’d like to achieve…" required minLength={10} maxLength={5000} /></label>
      </div>
      <div className="contact__actions">
        <button type="submit" className="button contact__submit">
          <span key={`label-${submission}`} className="contact__submit-label" data-animate={submission > 0}>Send Your Message</span>
          <span key={`arrow-${submission}`} className="contact__submit-icon" data-animate={submission > 0} aria-hidden="true"><ArrowUpRight size={24} /></span>
        </button>
      </div>
      {preview && <div className="contact__preview" ref={previewRef} tabIndex={-1} role="status" aria-label="Message preview">
        <h3>Your project brief</h3><p className="contact__preview-note">Preview only — nothing has been sent.</p>
        <dl><div><dt>From</dt><dd>{preview.name} · {preview.email}</dd></div><div><dt>Interested in</dt><dd>{preview.service}</dd></div><div><dt>Project</dt><dd>{preview.message}</dd></div></dl>
      </div>}
    </form>
  );
}
