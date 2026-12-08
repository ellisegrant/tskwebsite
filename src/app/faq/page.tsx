import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import { Container, PageHeader, ContactBand } from "@/components/ui";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about TSK Services Limited's supply, shipping and inspection services, coverage area, hours, and how to request a quote.",
};

const FAQS = [
  {
    q: "What services does TSK Services Limited provide?",
    a: "We provide three integrated services: supply (marine, offshore and industrial supplies), shipping (freight by sea, land and air with customs support, cargo handling and tracking) and inspection (cargo and ship inspection with clear written reports). See our Services page for the full breakdown.",
  },
  {
    q: "What industries do you serve?",
    a: "Maritime, oil and gas, mining, construction, manufacturing, hospitality, education, healthcare, and government and the public sector. See our Industries page for details on each.",
  },
  {
    q: "Where is TSK Services Limited based?",
    a: "Our office is at TDC Towers, Tema Community 2, Ghana, and we serve clients across West Africa.",
  },
  {
    q: "What are your operating hours?",
    a: "Our operations desk is open 24 hours a day, 365 days a year.",
  },
  {
    q: "How do I request a quote?",
    a: "Contact us through the Contact page, by phone or by email. Our team will respond with a quote based on your requirements.",
  },
  {
    q: "Is TSK Services Limited a registered company?",
    a: "Yes. TSK Services Limited is registered under the Companies Act, 2019 (Act 992), and is a registered member of the Ghana Chamber of Shipping and the Ghana Ship Suppliers Association.",
  },
  {
    q: "What do I receive after a cargo or ship inspection?",
    a: "An accurate cargo quantity, a clear written report, a photographic record and timely reporting, all prepared by qualified surveyors.",
  },
  {
    q: "Can you handle urgent or time-sensitive requests?",
    a: "Yes. We offer rapid-response delivery for supplies and air freight options for time-critical shipments.",
  },
  {
    q: "Does TSK do anything beyond commercial services?",
    a: "Yes. Through the Wonɔ initiative we run an ocean literacy programme for coastal communities. See our Sustainability page for details.",
  },
  {
    q: "How can I partner with or support the Wonɔ initiative?",
    a: "We welcome organisations that want to help build sustainable futures in coastal communities. Contact us to start the conversation.",
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHeader
        title="Frequently asked questions"
        intro="Answers to common questions about our services, coverage and how to work with us."
        crumbs={[{ label: "FAQ" }]}
      />

      <section className="py-20 lg:py-24">
        <Container className="max-w-[880px]">
          <div className="border-t border-line">
            {FAQS.map(({ q, a }) => (
              <details key={q} className="group border-b border-line">
                <summary className="flex items-center justify-between gap-6 py-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span className="text-lg font-semibold text-navy">{q}</span>
                  <ChevronDown
                    size={20}
                    aria-hidden="true"
                    className="shrink-0 text-slate transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="text-slate leading-relaxed pb-6 pr-10">{a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <ContactBand title="Still have a question?" cta="Contact us" />
    </>
  );
}
