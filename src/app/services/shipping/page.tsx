import type { Metadata } from "next";
import { Container, PageHeader, ContactBand, SectionHeading, BulletList } from "@/components/ui";
import { PHOTOS } from "@/data/photos";

export const metadata: Metadata = {
  title: "Shipping & Logistics",
  description:
    "Customised freight solutions by sea, land and air from TSK Services Limited, with customs support, cargo handling, storage and tracking from supplier to final destination.",
};

const FREIGHT_MODES = [
  {
    title: "Sea freight",
    tag: "Cost-effective transport for bulk and heavy cargo.",
    items: [
      "Full container load (FCL) and less-than-container load (LCL)",
      "Break-bulk and project cargo",
      "Delivery to ports, vessels and offshore support bases",
    ],
  },
  {
    title: "Air freight",
    tag: "Speed when time is critical.",
    items: [
      "Urgent and time-sensitive shipments",
      "Emergency spares for vessels, rigs and mine sites",
      "Options matched to your deadline and budget",
    ],
  },
  {
    title: "Land freight",
    tag: "Dependable transport across Ghana and the region.",
    items: [
      "Port-to-site and door-to-door delivery",
      "Full-truck and part-load options",
      "Delivery to mines, construction sites and industrial facilities",
    ],
  },
];

const SUPPORTING_SERVICES = [
  { title: "Logistics planning", copy: "A shipping plan built around your cargo, timeline and budget." },
  { title: "Customs clearance support", copy: "Documentation and coordination to keep cargo moving." },
  { title: "Cargo handling and storage", copy: "Safe handling and warehousing where needed." },
  { title: "Tracking and updates", copy: "Clear communication from pickup to delivery." },
  { title: "Integrated supply and delivery", copy: "Source your supplies and ship them with one provider." },
];

export default function ShippingPage() {
  return (
    <>
      <PageHeader
        title="Shipping & logistics"
        intro="We manage the journey from supplier to final destination by sea, air and land, so you can focus on running your operations."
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

      <section className="py-20 lg:py-24 bg-mist">
        <Container className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <SectionHeading
            kicker="Supporting services"
            title="Everything around the move"
            intro="The services that keep a shipment on schedule and fully documented."
          />
          <dl className="border-t border-line">
            {SUPPORTING_SERVICES.map((s) => (
              <div key={s.title} className="grid sm:grid-cols-[240px_1fr] gap-2 sm:gap-6 py-5 border-b border-line">
                <dt className="font-semibold text-navy">{s.title}</dt>
                <dd className="text-slate">{s.copy}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <ContactBand
        title="Have cargo that needs to move?"
        text="Share the origin, destination, cargo details and timeline, and we will come back with options and a quote."
        cta="Request a shipping quote"
      />
    </>
  );
}
