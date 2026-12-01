import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Supply Services",
  description:
    "Quality-assured marine, offshore and industrial supplies from TSK Services Limited — marine fuels, PPE, spare parts, tools and rapid-response delivery to vessels, rigs and sites.",
};

const SUPPLY_ITEMS = [
  {
    title: "Marine fuels, bunkers and lubricants",
    copy: "Dependable fuel and lubricant supply for vessels and offshore operations, sourced from trusted manufacturers.",
  },
  {
    title: "Fresh provisions, dry stores and galley supplies",
    copy: "Quality food, dry stores and galley essentials delivered on schedule, wherever your vessel is berthed.",
  },
  {
    title: "Marine and offshore equipment and spare parts",
    copy: "Equipment and spares for marine and offshore applications, sourced and delivered to keep operations running.",
  },
  {
    title: "Personal protective equipment (PPE) and safety gear",
    copy: "Certified safety gear and PPE for crews and site personnel, available on short notice.",
  },
  {
    title: "Tools, machinery and industrial consumables",
    copy: "From hand tools to heavier machinery and day-to-day consumables, sourced to fit your project.",
  },
  {
    title: "Pipes, valves, fittings and fasteners",
    copy: "A wide range of piping and fastening components for marine, offshore and industrial installations.",
  },
  {
    title: "Chemicals and cleaning supplies",
    copy: "Industrial and marine-grade chemicals and cleaning products, supplied with quality assurance in mind.",
  },
  {
    title: "Electrical and instrumentation components",
    copy: "Electrical and instrumentation parts sourced to spec for vessels, rigs and industrial sites.",
  },
  {
    title: "Lifting, rigging and mooring equipment",
    copy: "Rigging, lifting and mooring equipment for safe, compliant marine and offshore operations.",
  },
  {
    title: "Urgent, rapid-response delivery",
    copy: "Time-critical delivery to vessels, rigs and sites when the need can't wait for the usual lead time.",
  },
];

export default function SupplyPage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10 pt-6 pb-16 sm:pb-20">
          <div className="mb-8">
            <Breadcrumbs
              trail={[
                { label: "Services", href: "/services" },
                { label: "Supply" },
              ]}
            />
          </div>
          <span className="clip-chevron inline-flex bg-orange text-navy font-display font-extrabold text-3xl px-5 py-2 mb-4">
            01
          </span>
          <h1 className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-tight">
            Supply
          </h1>
          <p className="mt-5 text-white/75 max-w-2xl text-lg leading-relaxed">
            Global experience in providing supply solutions across different
            domains. We are the preferred supply partner for quality-assured
            supplies, delivered to vessels, rigs and sites.
          </p>
        </div>
      </section>

      <section className="py-20 bg-paper">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10">
          <div className="border-t border-navy/15">
            {SUPPLY_ITEMS.map(({ title, copy }, i) => (
              <Reveal key={title} delay={(i % 5) * 60}>
                <div className="grid sm:grid-cols-[80px_1fr] gap-6 sm:gap-10 py-9 border-b border-navy/15">
                  <span className="font-display text-3xl font-extrabold text-navy/25">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="grid lg:grid-cols-[340px_1fr] gap-3 lg:gap-10">
                    <h3 className="font-display font-bold uppercase text-xl text-navy">
                      {title}
                    </h3>
                    <p className="text-ink/70 leading-relaxed max-w-2xl">
                      {copy}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist border-t border-navy/10">
        <Reveal className="mx-auto max-w-[1600px] px-6 xl:px-10 py-16 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-navy max-w-xl leading-tight">
            Need something sourced and delivered fast?
          </h2>
          <Link
            href="/contact"
            className="clip-chevron inline-flex items-center gap-2 bg-navy text-white font-display font-bold uppercase tracking-wide px-8 py-4 hover:bg-navy-deep transition-colors whitespace-nowrap"
          >
            Request Supply <ArrowRight size={18} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
