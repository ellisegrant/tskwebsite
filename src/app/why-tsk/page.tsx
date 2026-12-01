import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Why TSK",
  description:
    "Why choose TSK Services Limited: one provider for supply, shipping and inspection, worldwide sourcing, ready stock, fast fulfilment, quality-assured products and competitive pricing.",
};

const REASONS = [
  {
    title: "One provider for supply, shipping and inspection",
    copy: "No juggling multiple vendors. We manage the full chain, from sourcing to final delivery to independent verification.",
  },
  {
    title: "Worldwide sourcing and delivery",
    copy: "Global reach backed by local, on-the-ground execution across Ghana and West Africa.",
  },
  {
    title: "Ready stock availability",
    copy: "Common marine, offshore and industrial items held and ready, so urgent needs don't wait on procurement cycles.",
  },
  {
    title: "Fast customer fulfilment",
    copy: "Rapid-response delivery to vessels, rigs and sites, matched to your deadline.",
  },
  {
    title: "Quality-assured products from trusted manufacturers",
    copy: "Every item we supply is sourced from manufacturers we trust, so you can trust what arrives.",
  },
  {
    title: "Competitive pricing",
    copy: "Strict, transparent financial management keeps costs clear and fair, without compromising on quality.",
  },
];

export default function WhyTskPage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10 py-16 sm:py-20">
          <p className="font-display uppercase tracking-[0.2em] text-orange font-semibold text-sm mb-3">
            Why TSK?
          </p>
          <h1 className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-tight">
            A dependable partner, built on trust
          </h1>
        </div>
      </section>

      <section className="py-20 bg-paper">
        <div className="mx-auto max-w-5xl px-6 xl:px-10">
          {REASONS.map(({ title, copy }, i) => (
            <Reveal key={title} delay={i * 70}>
              <div className="grid sm:grid-cols-[auto_1fr] gap-6 sm:gap-10 py-9 border-b border-navy/15 first:pt-0 items-center">
                <span className="clip-chevron bg-navy text-white font-display font-extrabold text-3xl flex items-center justify-center w-20 h-16">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-navy mb-3 leading-tight">
                    {title}
                  </h3>
                  <p className="text-ink/70 leading-relaxed max-w-2xl">{copy}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-mist border-y border-navy/10">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10 py-14 grid sm:grid-cols-2 gap-8">
          <Reveal className="flex items-start gap-4">
            <Award size={32} className="text-orange-ink shrink-0" />
            <div>
              <h3 className="font-display font-bold uppercase text-lg text-navy mb-1">
                Ghana Chamber of Shipping
              </h3>
              <p className="text-sm text-ink/70">
                Registered member, associate member of the International
                Chamber of Shipping.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80} className="flex items-start gap-4">
            <Award size={32} className="text-orange-ink shrink-0" />
            <div>
              <h3 className="font-display font-bold uppercase text-lg text-navy mb-1">
                Ghana Ship Suppliers Association
              </h3>
              <p className="text-sm text-ink/70">Registered member.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy text-white">
        <Reveal className="mx-auto max-w-[1600px] px-6 xl:px-10 py-16 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl max-w-xl leading-tight">
            Experience the TSK difference for yourself
          </h2>
          <Link
            href="/contact"
            className="clip-chevron inline-flex items-center gap-2 bg-orange text-navy font-display font-bold uppercase tracking-wide px-8 py-4 hover:bg-white transition-colors whitespace-nowrap"
          >
            Get a Quote <ArrowRight size={18} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
