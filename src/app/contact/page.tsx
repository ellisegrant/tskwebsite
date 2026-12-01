import type { Metadata } from "next";
import { Phone, Mail, Globe, MapPin, Clock } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with TSK Services Limited — 6th Floor, B Wing, TDC Towers, Tema Community 2, Ghana. Open 24 hours a day, 365 days a year.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10 py-16 sm:py-20">
          <p className="font-display uppercase tracking-[0.2em] text-orange font-semibold text-sm mb-3">
            Contact
          </p>
          <h1 className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-tight">
            Let&apos;s move, supply or inspect it together
          </h1>
        </div>
      </section>

      <section className="py-20 bg-paper">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10 grid lg:grid-cols-[0.9fr_1.1fr] gap-14">
          <Reveal>
            <h2 className="font-display font-extrabold uppercase text-3xl text-navy mb-8">
              Get In Touch
            </h2>
            <ul className="border-t border-navy/15 mb-12">
              <li className="flex items-start gap-4 py-5 border-b border-navy/15">
                <Phone size={20} className="text-orange-ink shrink-0 mt-1" />
                <div>
                  <p className="font-display font-semibold uppercase text-xs tracking-[0.15em] text-navy/60 mb-1">
                    Phone
                  </p>
                  <a href="tel:+233247487438" className="block text-ink/80 hover:text-navy">
                    +233 24 748 7438
                  </a>
                  <a href="tel:+233596143779" className="block text-ink/80 hover:text-navy">
                    +233 59 614 3779
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4 py-5 border-b border-navy/15">
                <Mail size={20} className="text-orange-ink shrink-0 mt-1" />
                <div>
                  <p className="font-display font-semibold uppercase text-xs tracking-[0.15em] text-navy/60 mb-1">
                    Email
                  </p>
                  <a
                    href="mailto:info@tskservices.org.gh"
                    className="text-ink/80 hover:text-navy"
                  >
                    info@tskservices.org.gh
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4 py-5 border-b border-navy/15">
                <Globe size={20} className="text-orange-ink shrink-0 mt-1" />
                <div>
                  <p className="font-display font-semibold uppercase text-xs tracking-[0.15em] text-navy/60 mb-1">
                    Website
                  </p>
                  <span className="text-ink/80">tskservices.org.gh</span>
                </div>
              </li>
              <li className="flex items-start gap-4 py-5 border-b border-navy/15">
                <MapPin size={20} className="text-orange-ink shrink-0 mt-1" />
                <div>
                  <p className="font-display font-semibold uppercase text-xs tracking-[0.15em] text-navy/60 mb-1">
                    Office
                  </p>
                  <span className="text-ink/80">
                    6th Floor, B Wing, TDC Towers, Tema Community 2, Ghana
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-4 py-5 border-b border-navy/15">
                <Clock size={20} className="text-orange-ink shrink-0 mt-1" />
                <div>
                  <p className="font-display font-semibold uppercase text-xs tracking-[0.15em] text-navy/60 mb-1">
                    Hours
                  </p>
                  <span className="text-ink/80">
                    Open 24 hours a day, 365 days a year
                  </span>
                </div>
              </li>
            </ul>

            <div className="relative">
              <div className="absolute -inset-3 border-2 border-orange -z-10 hidden sm:block" />
              <div className="aspect-[4/3] w-full border border-navy/15 overflow-hidden">
                <iframe
                  title="TSK Services Limited location — TDC Towers, Tema"
                  src="https://www.google.com/maps?q=TDC+Towers+Tema+Community+2+Ghana&output=embed"
                  className="w-full h-full"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="bg-mist p-8 sm:p-10">
            <h2 className="font-display font-extrabold uppercase text-3xl text-navy mb-2">
              Send Us A Message
            </h2>
            <p className="text-sm text-ink/60 mb-8">
              Fill in the form and we&apos;ll get back to you as soon as
              possible.
            </p>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
