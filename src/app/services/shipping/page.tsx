import type { Metadata } from "next";
import { Container, PageHeader, ContactBand, SectionHeading, BulletList, PhotoBand } from "@/components/ui";
import { PHOTOS } from "@/data/photos";

export const metadata: Metadata = {
  title: "Shipping & Logistics",
  description:
    "Customised freight solutions by sea, land and air from TSK Services Limited, with customs support, cargo handling, storage and tracking from supplier to final destination.",
};

const FREIGHT_MODES = [
  {
    title: "Sea freight",
    tag: "For bulk and heavy cargo.",
    items: ["FCL and LCL", "Break-bulk and project cargo"],
  },
  {
    title: "Air freight",
    tag: "When time is critical.",
    items: ["Urgent shipments", "Emergency spares"],
  },
  {
    title: "Land freight",
    tag: "Across Ghana and the region.",
    items: ["Port-to-site delivery", "Full and part loads"],
  },
];

const SUPPORTING_SERVICES = [
  "Logistics planning",
  "Customs clearance",
  "Cargo handling and storage",
  "Tracking and updates",
  "Supply and delivery in one",
];

export default function ShippingPage() {
  return (
    <>
      <PageHeader
        title="Shipping & logistics"
        intro="Sea, air and land freight, from supplier to final destination."
        crumbs={[{ label: "Services", href: "/services" }, { label: "Shipping" }]}
        image={PHOTOS.temaContainerTerminal.src}
        imageAlt={PHOTOS.temaContainerTerminal.alt}
        credit={PHOTOS.temaContainerTerminal.credit}
      />

      <section className="py-20 lg:py-24">
        <Container>
          <SectionHeading kicker="Freight modes" title="Sea, air and land freight" />
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {FREIGHT_MODES.map(({ title, tag, items }) => (
              <div key={title} className="border-t-2 border-navy pt-6">
                <h3 className="text-xl font-semibold text-navy">{title}</h3>
                <p className="mt-2 mb-5 text-slate">{tag}</p>
                <BulletList items={items} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <PhotoBand
        photo={PHOTOS.ghanaCargoTruck}
        kicker="Everything around the move"
        title="Planned, cleared and tracked"
        align="right"
      >
        <ul className="mt-6 flex flex-wrap gap-2">
          {SUPPORTING_SERVICES.map((s) => (
            <li key={s} className="border border-white/40 px-3 py-1.5 text-sm">
              {s}
            </li>
          ))}
        </ul>
      </PhotoBand>

      <ContactBand
        title="Have cargo that needs to move?"
        text="Send the origin, destination and cargo details for a quote."
        cta="Request a shipping quote"
      />
    </>
  );
}
