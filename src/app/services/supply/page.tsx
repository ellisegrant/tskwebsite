import type { Metadata } from "next";
import { Container, PageHeader, ContactBand, SectionHeading, PhotoBand } from "@/components/ui";
import { PHOTOS } from "@/data/photos";

export const metadata: Metadata = {
  title: "Supply Services",
  description:
    "Quality-assured marine, offshore and industrial supplies from TSK Services Limited — marine fuels, PPE, spare parts, tools and rapid-response delivery to vessels, rigs and sites.",
};

const SUPPLY_ITEMS = [
  "Marine fuels, bunkers and lubricants",
  "Provisions, dry stores and galley supplies",
  "Marine and offshore equipment and spares",
  "PPE and safety equipment",
  "Tools, machinery and consumables",
  "Pipes, valves, fittings and fasteners",
  "Chemicals and cleaning supplies",
  "Electrical and instrumentation parts",
  "Lifting, rigging and mooring equipment",
  "Urgent, rapid-response delivery",
];

export default function SupplyPage() {
  return (
    <>
      <PageHeader
        title="Marine & industrial supply"
        intro="Quality-assured supplies for vessels, rigs and sites, delivered on schedule."
        crumbs={[{ label: "Services", href: "/services" }, { label: "Supply" }]}
        image={PHOTOS.ghanaFuelTanker.src}
        imageAlt={PHOTOS.ghanaFuelTanker.alt}
        credit={PHOTOS.ghanaFuelTanker.credit}
      />

      <section className="py-20 lg:py-24">
        <Container>
          <SectionHeading kicker="Product range" title="What we supply" />
          <ul className="mt-12 grid gap-px bg-line border border-line sm:grid-cols-2 lg:grid-cols-5">
            {SUPPLY_ITEMS.map((item) => (
              <li key={item} className="bg-paper p-6 font-semibold text-navy leading-snug">
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <PhotoBand
        photo={PHOTOS.takoradiTugCargoShips}
        kicker="Delivered"
        title="To the vessel, the rig or the site"
        text="Sourced from established manufacturers and checked before it leaves."
      />

      <ContactBand
        title="Need something sourced and delivered?"
        text="Send your requisition and we'll confirm stock, lead time and price."
        cta="Request supply"
      />
    </>
  );
}
