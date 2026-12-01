import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Supply, shipping & logistics, and inspection services from TSK Services Limited — marine fuels, freight by sea/air/land, customs support and cargo & ship inspection.",
};

const SERVICES = [
  {
    n: "01",
    title: "Supply",
    copy: "Quality-assured marine, offshore and industrial supplies, delivered to vessels, rigs and sites — from marine fuels and lubricants to PPE, tools and spare parts.",
    href: "/services/supply",
  },
  {
    n: "02",
    title: "Shipping and Logistics",
    copy: "Customised freight solutions by sea, land and air, with customs support, cargo handling and tracking from supplier to final destination.",
    href: "/services/shipping",
  },
  {
    n: "03",
    title: "Inspection Services",
    copy: "Cargo and ship inspection for shipowners, charterers, traders and agents — with clear, qualified reports every party can rely on.",
    href: "/services/inspection",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10 py-16 sm:py-20">
          <p className="font-display uppercase tracking-[0.25em] text-orange font-semibold text-sm mb-3">
            Services
          </p>
          <h1 className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-tight">
            Supply. Shipping. Inspection.
          </h1>
          <p className="mt-5 text-white/75 max-w-xl text-lg">
            Global experience in providing solutions across different
            domains &mdash; everything from sourcing to final delivery to
            independent verification.
          </p>
        </div>
      </section>

      <section className="py-20 bg-paper">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10">
          <div className="border-t border-navy/15">
            {SERVICES.map(({ n, title, copy, href }, i) => (
              <Reveal key={n} delay={i * 90}>
                <Link
                  href={href}
                  className="group grid sm:grid-cols-[100px_1fr_auto] items-center gap-6 sm:gap-10 py-12 border-b border-navy/15 hover:bg-mist transition-colors px-2 -mx-2"
                >
                  <span className="relative inline-flex items-center justify-center">
                    <span className="clip-chevron absolute inset-0 bg-navy/5 group-hover:bg-orange/15 transition-colors" />
                    <span className="relative font-display text-4xl font-extrabold text-navy py-3">
                      {n}
                    </span>
                  </span>
                  <div>
                    <h2 className="font-display font-bold uppercase text-2xl sm:text-3xl text-navy mb-2">
                      {title}
                    </h2>
                    <p className="text-ink/65 leading-relaxed max-w-2xl">
                      {copy}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={28}
                    className="hidden sm:block text-navy/30 group-hover:text-orange-ink group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
