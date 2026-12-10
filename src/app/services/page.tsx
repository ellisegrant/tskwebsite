import type { Metadata } from "next";
import Image from "next/image";
import { Container, PageHeader, ContactBand, TextLink, BulletList, PhotoCredit } from "@/components/ui";
import { PHOTOS, type Photo } from "@/data/photos";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Supply, shipping & logistics, and inspection services from TSK Services Limited — marine fuels, freight by sea/air/land, customs support and cargo & ship inspection.",
};

const SERVICES = [
  {
    title: "Marine & industrial supply",
    copy: "Quality-assured marine, offshore and industrial supplies, delivered to vessels, rigs and sites.",
    highlights: [
      "Marine fuels, bunkers and lubricants",
      "Provisions, dry stores and galley supplies",
      "PPE, tools, spares and industrial consumables",
      "Urgent, rapid-response delivery",
    ],
    href: "/services/supply",
    image: PHOTOS.ghanaFuelTanker.src,
    alt: PHOTOS.ghanaFuelTanker.alt,
    credit: PHOTOS.ghanaFuelTanker.credit,
  },
  {
    title: "Shipping & logistics",
    copy: "Freight solutions by sea, land and air, managed from supplier to final destination.",
    highlights: [
      "FCL, LCL, break-bulk and project cargo",
      "Air freight for time-critical shipments",
      "Port-to-site haulage across Ghana and the region",
      "Customs clearance support and tracking",
    ],
    href: "/services/shipping",
    image: PHOTOS.ghanaCargoTruck.src,
    alt: PHOTOS.ghanaCargoTruck.alt,
    credit: PHOTOS.ghanaCargoTruck.credit,
  },
  {
    title: "Cargo & ship inspection",
    copy: "Independent inspection for shipowners, charterers, traders and agents, with clear written reports.",
    highlights: [
      "Draft surveys and bulk cargo inspection",
      "On-hire and off-hire condition surveys",
      "Bunker quantity surveys",
      "Sampling, sealing and quality determination",
    ],
    href: "/services/inspection",
    image: "/images/inspection-dock.jpg",
    alt: "Inspector examining a vessel's hull at the dock",
    credit: undefined as Photo["credit"] | undefined,
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Our services"
        intro="Sourcing, freight and independent verification from one provider, so a single team is accountable from the first request to the final report."
        crumbs={[{ label: "Services" }]}
      />

      <section className="py-20 lg:py-24">
        <Container className="space-y-20 lg:space-y-28">
          {SERVICES.map((s, i) => (
            <article key={s.href} className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
              <figure className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="relative aspect-[3/2]">
                  <Image src={s.image} alt={s.alt} fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
                </div>
                {s.credit && (
                  <figcaption>
                    <PhotoCredit credit={s.credit} className="mt-2 text-slate text-right" />
                  </figcaption>
                )}
              </figure>
              <div>
                <h2 className="text-3xl font-semibold text-navy tracking-tight">{s.title}</h2>
                <p className="mt-4 text-lg text-slate leading-relaxed">{s.copy}</p>
                <BulletList items={s.highlights} className="mt-6" />
                <TextLink href={s.href} className="mt-8">
                  {s.title} in detail
                </TextLink>
              </div>
            </article>
          ))}
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
