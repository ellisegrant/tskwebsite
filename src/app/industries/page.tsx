import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "TSK Services Limited supports the maritime, oil & gas, mining, construction, manufacturing, hospitality, education, healthcare and government sectors across Ghana and West Africa.",
};

const INDUSTRIES = [
  {
    title: "Maritime",
    copy: "Vessel supply, bunkering, marine spares and port logistics support for shipowners, charterers and agents operating along the West African coast.",
    size: "lg",
  },
  {
    title: "Oil and Gas",
    copy: "Sourcing and delivery of offshore equipment, PPE and rig supplies, backed by cargo and ship inspection services.",
    size: "sm",
  },
  {
    title: "Mining",
    copy: "Industrial consumables, tools and machinery delivered to mine sites, supported by a dependable land freight network.",
    size: "sm",
  },
  {
    title: "Construction",
    copy: "Port-to-site haulage and sourcing of materials, fasteners and site equipment, matched to your project timeline.",
    size: "sm",
  },
  {
    title: "Manufacturing",
    copy: "Dependable supply of raw materials, components and industrial consumables to keep production lines running.",
    size: "lg",
  },
  {
    title: "Hospitality",
    copy: "Fresh provisions, dry stores and consumable supplies sourced and delivered for hotels and catering operations.",
    size: "sm",
  },
  {
    title: "Education",
    copy: "Supply and logistics support for institutions, alongside our own Wonɔ ocean literacy programme for schools.",
    size: "sm",
  },
  {
    title: "Healthcare",
    copy: "Sourcing and delivery of supplies and equipment to keep healthcare facilities stocked and operational.",
    size: "sm",
  },
  {
    title: "Government and Public Sector",
    copy: "Procurement, logistics and inspection support for public sector projects and programmes.",
    size: "lg",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10 py-16 sm:py-20">
          <p className="font-display uppercase tracking-[0.25em] text-orange font-semibold text-sm mb-3">
            Industries We Serve
          </p>
          <h1 className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-tight">
            Built for complex, demanding operations
          </h1>
        </div>
      </section>

      <section className="py-20 bg-paper">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 auto-rows-[1fr] gap-5">
            {INDUSTRIES.map(({ title, copy, size }, i) => (
              <Reveal
                key={title}
                delay={(i % 3) * 80}
                className={size === "lg" ? "lg:col-span-2" : ""}
              >
                <div className="group relative h-full bg-navy text-white p-8 overflow-hidden hover:bg-navy-deep transition-colors">
                  <span
                    className="clip-chevron absolute -right-6 -top-6 w-28 h-28 bg-orange/90 group-hover:scale-110 transition-transform"
                    aria-hidden="true"
                  />
                  <div className="relative">
                    <h3 className="font-display font-bold uppercase text-2xl mb-3 max-w-[80%]">
                      {title}
                    </h3>
                    <p className="text-white/70 leading-relaxed max-w-md">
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
            Don&apos;t see your industry? We still want to hear from you.
          </h2>
          <Link
            href="/contact"
            className="clip-chevron inline-flex items-center gap-2 bg-navy text-white font-display font-bold uppercase tracking-wide px-8 py-4 hover:bg-navy-deep transition-colors whitespace-nowrap"
          >
            Talk To Us <ArrowRight size={18} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
