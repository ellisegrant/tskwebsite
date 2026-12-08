import type { Metadata } from "next";
import Image from "next/image";
import { Container, PageHeader, ContactBand, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Why TSK",
  description:
    "Why choose TSK Services Limited: one provider for supply, shipping and inspection, worldwide sourcing, ready stock, fast fulfilment, quality-assured products and competitive pricing.",
};

const REASONS = [
  {
    title: "One provider for supply, shipping and inspection",
    copy: "One point of contact manages the full chain, from sourcing to final delivery to independent verification.",
  },
  {
    title: "Worldwide sourcing, local execution",
    copy: "International sourcing backed by on-the-ground teams across Ghana and West Africa.",
  },
  {
    title: "Ready stock",
    copy: "Common marine, offshore and industrial items are held ready, so urgent needs don't wait on procurement cycles.",
  },
  {
    title: "Fast fulfilment",
    copy: "Rapid-response delivery to vessels, rigs and sites, planned around your deadline.",
  },
  {
    title: "Quality-assured products",
    copy: "Supplies are sourced from established manufacturers, so you can rely on what arrives.",
  },
  {
    title: "Transparent pricing",
    copy: "Clear, itemised costs and strict financial controls, without compromising on quality.",
  },
];

const MEMBERSHIPS = [
  {
    name: "Ghana Chamber of Shipping",
    detail: "Registered member. The Chamber is an associate member of the International Chamber of Shipping.",
    logo: "/images/ghana-chamber-logo.png",
  },
  {
    name: "Ghana Ship Suppliers Association",
    detail: "Registered member.",
  },
];

export default function WhyTskPage() {
  return (
    <>
      <PageHeader
        title="Why clients choose TSK"
        intro="What working with a single, accountable provider means in practice."
        crumbs={[{ label: "Why TSK" }]}
      />

      <section className="py-20 lg:py-24">
        <Container>
          <div className="grid gap-px bg-line border border-line sm:grid-cols-2 lg:grid-cols-3">
            {REASONS.map(({ title, copy }) => (
              <div key={title} className="bg-paper p-8">
                <h2 className="text-xl font-semibold text-navy mb-3">{title}</h2>
                <p className="text-slate leading-relaxed">{copy}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-24 bg-mist">
        <Container>
          <SectionHeading kicker="Memberships" title="Recognised by Ghana's shipping bodies" />
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {MEMBERSHIPS.map((m) => (
              <li key={m.name} className="bg-paper border border-line p-8 flex gap-6 items-start">
                {m.logo && (
                  <Image src={m.logo} alt="" width={570} height={480} className="h-14 w-auto shrink-0" />
                )}
                <div>
                  <h3 className="text-lg font-semibold text-navy">{m.name}</h3>
                  <p className="mt-1 text-slate">{m.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
