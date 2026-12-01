import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Inspection Services",
  description:
    "Cargo and ship inspection services from TSK Services Limited for shipowners, charterers, traders and agents — draft surveys, cargo inspection, bunker surveys and clear written reports.",
};

const CARGO_INSPECTION_SCOPE = [
  "Bulk oil ullaging",
  "Bulk cargo inspection",
  "Container loading & unloading supervision",
  "Draft survey",
  "Sampling & sample sealing",
  "Quantity & quality determination",
  "Warehouse inspection",
  "Damage & condition survey",
  "Pre-shipment survey",
  "Stock monitoring",
];

const SHIP_INSPECTION = [
  "Pre-loading inspections of cargo holds and tanks",
  "On-hire and off-hire condition surveys",
  "Bunker quantity surveys",
  "Condition and damage inspections",
];

const WHAT_YOU_RECEIVE = [
  "An accurate cargo quantity",
  "A clear written report",
  "A photographic record",
  "Timely reporting",
  "Qualified surveyors",
];

export default function InspectionPage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10 pt-6 pb-16 sm:pb-20">
          <div className="mb-8">
            <Breadcrumbs
              trail={[
                { label: "Services", href: "/services" },
                { label: "Inspection" },
              ]}
            />
          </div>
          <span className="clip-chevron inline-flex bg-orange text-navy font-display font-extrabold text-3xl px-5 py-2 mb-4">
            03
          </span>
          <h1 className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-tight">
            Inspection Services
          </h1>
          <p className="mt-5 text-white/75 max-w-2xl text-lg leading-relaxed">
            We carry out both cargo and ship inspections for shipowners,
            charterers, traders and agents. Each job ends with a clear
            written report, so every party works from the same facts.
          </p>
        </div>
      </section>

      <section className="py-20 bg-paper">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10 grid lg:grid-cols-2 gap-12 mb-14">
          <Reveal>
            <h3 className="font-display font-bold uppercase text-xl text-navy mb-5 border-b-2 border-orange pb-3">
              Scope of Marine Cargo Inspection
            </h3>
            <ol className="space-y-3">
              {CARGO_INSPECTION_SCOPE.map((item, i) => (
                <li key={item} className="flex items-baseline gap-3 text-ink/80">
                  <span className="font-display font-bold text-orange-ink w-6 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={100}>
            <h3 className="font-display font-bold uppercase text-xl text-navy mb-5 border-b-2 border-orange pb-3">
              Ship Inspection Services Include
            </h3>
            <ul className="space-y-3 mb-10">
              {SHIP_INSPECTION.map((item) => (
                <li key={item} className="flex items-start gap-3 text-ink/80">
                  <span className="h-1.5 w-1.5 mt-2 bg-navy shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <h3 className="font-display font-bold uppercase text-xl text-navy mb-5 border-b-2 border-orange pb-3">
              What You Receive
            </h3>
            <ul className="space-y-2.5">
              {WHAT_YOU_RECEIVE.map((label) => (
                <li key={label} className="flex items-start gap-3 text-ink/80">
                  <span className="h-1.5 w-1.5 mt-2 bg-navy shrink-0" />
                  {label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist border-t border-navy/10">
        <Reveal className="mx-auto max-w-[1600px] px-6 xl:px-10 py-16 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-navy max-w-xl leading-tight">
            Need a cargo or ship inspection you can rely on?
          </h2>
          <Link
            href="/contact"
            className="clip-chevron inline-flex items-center gap-2 bg-navy text-white font-display font-bold uppercase tracking-wide px-8 py-4 hover:bg-navy-deep transition-colors whitespace-nowrap"
          >
            Book An Inspection <ArrowRight size={18} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
