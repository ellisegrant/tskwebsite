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

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <input
          required
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Full name"
          className={inputClass}
        />
        <input
          required
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email address"
          className={inputClass}
        />
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone number"
          className={inputClass}
        />
        <input
          name="subject"
          value={form.subject}
          onChange={handleChange}
          placeholder="Subject"
          className={inputClass}
        />
      </div>
      <textarea
        required
        name="message"
        value={form.message}
        onChange={handleChange}
        rows={5}
        placeholder="Tell us what you need..."
        className={inputClass}
      />
      <button
        type="submit"
        className="clip-chevron inline-flex items-center gap-2 bg-navy text-white font-display font-bold uppercase tracking-wide px-8 py-4 hover:bg-navy-deep transition-colors"
      >
        Send Message <Send size={18} />
      </button>
    </form>
  );
}
