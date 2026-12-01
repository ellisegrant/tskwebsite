import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about TSK Services Limited's supply, shipping and inspection services, coverage area, hours, and how to request a quote.",
};

const FAQS = [
  {
    q: "What services does TSK Services Limited provide?",
    a: "We provide three integrated services: Supply (marine, offshore and industrial supplies), Shipping (freight by sea, land and air with customs support, cargo handling and tracking), and Inspection (cargo and ship inspection with clear written reports). See our Services page for the full breakdown.",
  },
  {
    q: "What industries do you serve?",
    a: "Maritime, oil and gas, mining, construction, manufacturing, hospitality, education, healthcare, and government and public sector — see our Industries page for details on each.",
  },
  {
    q: "Where is TSK Services Limited based?",
    a: "We're based at TDC Towers, Tema Community 2, Ghana, with a regional footprint across West Africa.",
  },
  {
    q: "What are your operating hours?",
    a: "We are open 24 hours a day, 365 days a year.",
  },
  {
    q: "How do I request a quote?",
    a: "Reach out through our Contact page, by phone, or by email, and our team will respond with a tailored quote based on what you need.",
  },
  {
    q: "Is TSK Services Limited a registered, certified company?",
    a: "Yes. TSK Services Limited is registered under the Companies Act, 2019 (Act 992), and is a registered member of the Ghana Chamber of Shipping and the Ghana Ship Suppliers Association.",
  },
  {
    q: "What do I receive after a cargo or ship inspection?",
    a: "An accurate cargo quantity, a clear written report, a photographic record, timely reporting, and the work of qualified surveyors.",
  },
  {
    q: "Can you handle urgent or time-sensitive requests?",
    a: "Yes — we offer urgent, rapid-response delivery for supplies, and flexible air freight options for time-critical shipments.",
  },
  {
    q: "Does TSK Services Limited do anything beyond commercial services?",
    a: "Yes. Through our Wonɔ Initiative, we run an ocean literacy programme for coastal communities, supporting education, healthcare and economic empowerment — see our CSR page for details.",
  },
  {
    q: "How can I partner with or support the Wonɔ Initiative?",
    a: "We welcome organisations that want to help build sustainable futures in vulnerable communities. Contact us to start that conversation.",
  },
];

export default function FaqPage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10 py-16 sm:py-20">
          <p className="font-display uppercase tracking-[0.25em] text-orange font-semibold text-sm mb-3">
            FAQ
          </p>
          <h1 className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-tight">
            Frequently Asked Questions
          </h1>
        </div>
      </section>

      <section className="py-20 bg-paper">
        <div className="mx-auto max-w-4xl px-6 xl:px-10">
          <div className="border-t border-navy/15">
            {FAQS.map(({ q, a }, i) => (
              <Reveal key={q} delay={(i % 5) * 50}>
                <details className="group border-b border-navy/15 py-2">
                  <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none">
                    <span className="font-display font-bold text-lg sm:text-xl text-navy">
                      {q}
                    </span>
                    <span className="clip-chevron shrink-0 w-9 h-9 bg-mist group-open:bg-orange flex items-center justify-center transition-colors">
                      <Plus
                        size={18}
                        className="text-orange-ink group-open:text-navy transition-transform group-open:rotate-45"
                        aria-hidden="true"
                      />
                    </span>
                  </summary>
                  <p className="text-ink/70 leading-relaxed pb-6 pr-10">{a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist border-t border-navy/10">
        <Reveal className="mx-auto max-w-[1600px] px-6 xl:px-10 py-16 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-navy max-w-xl leading-tight">
            Still have a question?
          </h2>
          <Link
            href="/contact"
            className="clip-chevron inline-flex items-center gap-2 bg-navy text-white font-display font-bold uppercase tracking-wide px-8 py-4 hover:bg-navy-deep transition-colors whitespace-nowrap"
          >
            Ask Us Directly <ArrowRight size={18} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
