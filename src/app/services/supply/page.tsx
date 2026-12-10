import type { Metadata } from "next";
import { Container, PageHeader, ContactBand, SectionHeading } from "@/components/ui";
import { PHOTOS } from "@/data/photos";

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
    title: "Provisions, dry stores and galley supplies",
    copy: "Food, dry stores and galley essentials delivered on schedule, wherever your vessel is berthed.",
  },
  {
    title: "Marine and offshore equipment and spares",
    copy: "Equipment and spare parts for marine and offshore applications, sourced and delivered to keep operations running.",
  },
  {
    title: "PPE and safety equipment",
    copy: "Certified safety gear and personal protective equipment for crews and site personnel, available at short notice.",
  },
  {
    title: "Tools, machinery and industrial consumables",
    copy: "From hand tools to heavier machinery and day-to-day consumables, sourced to fit your project.",
  },
  {
    title: "Pipes, valves, fittings and fasteners",
    copy: "Piping and fastening components for marine, offshore and industrial installations.",
  },
  {
    title: "Chemicals and cleaning supplies",
    copy: "Industrial and marine-grade chemicals and cleaning products, supplied with quality assurance.",
  },
  {
    title: "Electrical and instrumentation components",
    copy: "Electrical and instrumentation parts sourced to specification for vessels, rigs and industrial sites.",
  },
  {
    title: "Lifting, rigging and mooring equipment",
    copy: "Rigging, lifting and mooring equipment for safe, compliant marine and offshore operations.",
  },
  {
    title: "Urgent, rapid-response delivery",
    copy: "Time-critical delivery to vessels, rigs and sites when the need can't wait for standard lead times.",
  },
];

export default function SupplyPage() {
  return (
    <>
      <PageHeader
        title="Marine & industrial supply"
        intro="Quality-assured supplies for vessels, rigs and project sites, sourced from established manufacturers and delivered on schedule."
        crumbs={[{ label: "Services", href: "/services" }, { label: "Supply" }]}
        image={PHOTOS.ghanaFuelTanker.src}
        imageAlt={PHOTOS.ghanaFuelTanker.alt}
        credit={PHOTOS.ghanaFuelTanker.credit}
      />

      <section className="py-20 lg:py-24">
        <Container>
          <SectionHeading kicker="Product range" title="What we supply" />
          <div className="mt-12 grid gap-px bg-line border border-line md:grid-cols-2">
            {SUPPLY_ITEMS.map(({ title, copy }) => (
              <div key={title} className="bg-paper p-8">
                <h3 className="text-lg font-semibold text-navy mb-2">{title}</h3>
                <p className="text-slate leading-relaxed">{copy}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ContactBand
        title="Need something sourced and delivered?"
        text="Send us your requisition or specification and our team will confirm availability, lead time and price."
        cta="Request supply"
      />
    </>
  );
}
