import type { Metadata } from "next";
import { Container, PageHeader, ContactBand, SectionHeading, BulletList } from "@/components/ui";

export const metadata: Metadata = {
  title: "Inspection Services",
  description:
    "Cargo and ship inspection services from TSK Services Limited for shipowners, charterers, traders and agents — draft surveys, cargo inspection, bunker surveys and clear written reports.",
};

const CARGO_INSPECTION_SCOPE = [
  "Bulk oil ullaging",
  "Bulk cargo inspection",
  "Container loading and unloading supervision",
  "Draft survey",
  "Sampling and sample sealing",
  "Quantity and quality determination",
  "Warehouse inspection",
  "Damage and condition survey",
  "Pre-shipment survey",
  "Stock monitoring",
];

const SHIP_INSPECTION = [
  "Pre-loading inspection of cargo holds and tanks",
  "On-hire and off-hire condition surveys",
  "Bunker quantity surveys",
  "Condition and damage inspections",
];

const DELIVERABLES = [
  { title: "Accurate quantities", copy: "Cargo quantities determined by recognised survey methods." },
  { title: "Written report", copy: "A clear, structured report every party can work from." },
  { title: "Photographic record", copy: "Supporting photographs of cargo, holds and condition." },
  { title: "Timely reporting", copy: "Findings issued promptly so operations are not held up." },
  { title: "Qualified surveyors", copy: "Inspections carried out by experienced, qualified personnel." },
];

export default function InspectionPage() {
  return (
    <>
      <PageHeader
        title="Cargo & ship inspection"
        intro="Independent cargo and ship inspection for shipowners, charterers, traders and agents. Every job ends with a clear written report, so all parties work from the same facts."
        crumbs={[{ label: "Services", href: "/services" }, { label: "Inspection" }]}
        image="/images/inspection-dock.jpg"
        imageAlt="Inspector examining a vessel's hull at the dock"
      />

      <section className="py-20 lg:py-24">
        <Container>
          <SectionHeading kicker="Scope" title="Inspection services" />
          <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="border-t-2 border-navy pt-6">
              <h3 className="text-xl font-semibold text-navy mb-5">Marine cargo inspection</h3>
              <BulletList items={CARGO_INSPECTION_SCOPE} className="sm:columns-2 sm:gap-8 sm:space-y-0 [&>li]:mb-3 [&>li]:break-inside-avoid" />
            </div>
            <div className="border-t-2 border-navy pt-6">
              <h3 className="text-xl font-semibold text-navy mb-5">Ship inspection</h3>
              <BulletList items={SHIP_INSPECTION} />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-24 bg-mist">
        <Container>
          <SectionHeading kicker="Deliverables" title="What you receive" />
          <div className="mt-12 grid gap-px bg-line border border-line sm:grid-cols-2 lg:grid-cols-5">
            {DELIVERABLES.map((d) => (
              <div key={d.title} className="bg-paper p-6">
                <h3 className="font-semibold text-navy mb-2">{d.title}</h3>
                <p className="text-slate text-[15px] leading-relaxed">{d.copy}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ContactBand
        title="Need a cargo or ship inspection?"
        text="Tell us the vessel, port, cargo and the type of survey required, and we will confirm availability."
        cta="Book an inspection"
      />
    </>
  );
}
