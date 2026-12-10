import type { Metadata } from "next";
import { Container, PageHeader, ContactBand, SectionHeading, BulletList, PhotoBand } from "@/components/ui";
import { PHOTOS } from "@/data/photos";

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
  "Accurate quantities",
  "Written report",
  "Photographic record",
  "Timely findings",
  "Qualified surveyors",
];

export default function InspectionPage() {
  return (
    <>
      <PageHeader
        title="Cargo & ship inspection"
        intro="Independent surveys for shipowners, charterers, traders and agents."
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

      <PhotoBand
        photo={PHOTOS.takoradiContainerShip}
        kicker="What you receive"
        title="Every job ends with a clear written report"
      >
        <ul className="mt-6 flex flex-wrap gap-2">
          {DELIVERABLES.map((d) => (
            <li key={d} className="border border-white/40 px-3 py-1.5 text-sm">
              {d}
            </li>
          ))}
        </ul>
      </PhotoBand>

      <ContactBand
        title="Need a cargo or ship inspection?"
        text="Tell us the vessel, port and cargo, and we'll confirm availability."
        cta="Book an inspection"
      />
    </>
  );
}
