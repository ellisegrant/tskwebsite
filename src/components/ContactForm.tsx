"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`;
    const mailto = `mailto:info@tskservices.org.gh?subject=${encodeURIComponent(
      form.subject || "Website Enquiry"
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  }

  const inputClass =
    "w-full bg-paper border border-navy/20 px-4 py-3 text-ink placeholder:text-ink/40 focus:outline-none focus:border-orange transition-colors";
  const labelClass =
    "block font-display font-semibold uppercase text-xs tracking-[0.15em] text-navy/60 mb-1.5";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="cf-name" className={labelClass}>
            Full name <span aria-hidden="true">*</span>
          </label>
          <input
            id="cf-name"
            required
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Kofi Mensah"
            autoComplete="name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="cf-email" className={labelClass}>
            Email address <span aria-hidden="true">*</span>
          </label>
          <input
            id="cf-email"
            required
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            autoComplete="email"
            className={inputClass}
          />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="cf-phone" className={labelClass}>
            Phone number
          </label>
          <input
            id="cf-phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+233 ..."
            autoComplete="tel"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="cf-subject" className={labelClass}>
            Subject
          </label>
          <input
            id="cf-subject"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="What's this about?"
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label htmlFor="cf-message" className={labelClass}>
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="cf-message"
          required
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={5}
          placeholder="Tell us what you need..."
          className={inputClass}
        />
      </div>
      <button
        type="submit"
        className="clip-chevron inline-flex items-center gap-2 bg-navy text-white font-display font-bold uppercase tracking-wide px-8 py-4 hover:bg-navy-deep active:bg-navy-deep active:scale-[0.98] transition-all"
      >
        Send Message <Send size={18} />
      </button>
    </form>
  );
}
