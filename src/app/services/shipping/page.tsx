import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Shipping & Logistics",
  description:
    "Customised freight solutions by sea, land and air from TSK Services Limited, with customs support, cargo handling, storage and tracking from supplier to final destination.",
};

const FREIGHT_MODES = [
  {
    n: "01",
    title: "Sea Freight",
    tag: "Cost-effective transport for bulk and heavy cargo.",
    items: [
      "Full container load (FCL) and less-than-container load (LCL)",
      "Break-bulk and project cargo",
      "Delivery to ports, vessels and offshore support bases",
    ],
  },
  {
    n: "02",
    title: "Air Freight",
    tag: "Speed when time is critical.",
    items: [
      "Urgent and time-sensitive shipments",
      "Emergency spares for vessels, rigs and mine sites",
      "Flexible options matched to your deadline and budget",
    ],
  },
  {
    n: "03",
    title: "Land Freight",
    tag: "Dependable transport across Ghana and the region.",
    items: [
      "Port-to-site and door-to-door delivery",
      "Full-truck and part-load options",
      "Delivery to mines, construction sites and industrial facilities",
    ],
  },
];

const SHIPPING_SERVICES = [
  "Customised logistics planning: a shipping solution built around your cargo, timeline and budget.",
  "Customs clearance support: documentation and coordination to keep cargo moving.",
  "Cargo handling and storage: safe handling and warehousing where needed.",
  "Shipment tracking and updates: clear communication from pickup to delivery.",
  "Integrated supply and delivery: source your supplies and ship them with one provider.",
];

export default function ShippingPage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10 pt-6 pb-16 sm:pb-20">
          <div className="mb-8">
            <Breadcrumbs
              trail={[
                { label: "Services", href: "/services" },
                { label: "Shipping" },
              ]}
            />
          </div>
          <span className="clip-chevron inline-flex bg-orange text-navy font-display font-extrabold text-3xl px-5 py-2 mb-4">
            02
          </span>
          <h1 className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-tight">
            Shipping and Logistics
          </h1>
          <p className="mt-5 text-white/75 max-w-2xl text-lg leading-relaxed">
            Whatever you need moved, wherever it needs to go, TSK Services
            delivers it safely and on time. We manage the journey from
            supplier to final destination, so you can focus on running your
            operations.
          </p>
        </div>
      </section>

      <section className="py-20 bg-paper">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10">
          <div className="border-t border-navy/15 mb-14">
            {FREIGHT_MODES.map(({ n, title, tag, items }, i) => (
              <Reveal key={title} delay={i * 90}>
                <div className="grid sm:grid-cols-[80px_1fr] gap-6 sm:gap-10 py-9 border-b border-navy/15">
                  <span className="font-display text-3xl font-extrabold text-navy/25">
                    {n}
                  </span>
                  <div className="grid lg:grid-cols-[260px_1fr] gap-3 lg:gap-10">
                    <div>
                      <h3 className="font-display font-bold uppercase text-xl text-navy mb-1">
                        {title}
                      </h3>
                      <p className="text-sm text-orange-ink font-semibold">{tag}</p>
                    </div>
                    <ul className="space-y-2">
                      {items.map((it) => (
                        <li key={it} className="text-ink/70 leading-relaxed">
                          &bull; {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="bg-navy text-white p-8 sm:p-10">
            <h3 className="font-display font-bold uppercase text-2xl mb-6">
              Our Shipping Services
            </h3>
            <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-4">
              {SHIPPING_SERVICES.map((s) => (
                <li key={s} className="text-white/80 text-sm leading-relaxed border-l-2 border-orange pl-4">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-mist border-t border-navy/10">
        <Reveal className="mx-auto max-w-[1600px] px-6 xl:px-10 py-16 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-navy max-w-xl leading-tight">
            Have cargo that needs to move?
          </h2>
          <Link
            href="/contact"
            className="clip-chevron inline-flex items-center gap-2 bg-navy text-white font-display font-bold uppercase tracking-wide px-8 py-4 hover:bg-navy-deep transition-colors whitespace-nowrap"
          >
            Get A Shipping Quote <ArrowRight size={18} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
