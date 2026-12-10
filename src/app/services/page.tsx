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
    copy: "Delivered to vessels, rigs and sites.",
    highlights: ["Marine fuels and lubricants", "Provisions and stores", "PPE, tools and spares"],
    href: "/services/supply",
    image: PHOTOS.ghanaFuelTanker.src,
    alt: PHOTOS.ghanaFuelTanker.alt,
    credit: PHOTOS.ghanaFuelTanker.credit,
  },
  {
    title: "Shipping & logistics",
    copy: "From supplier to final destination.",
    highlights: ["Sea, air and land freight", "Port-to-site haulage", "Customs support and tracking"],
    href: "/services/shipping",
    image: PHOTOS.ghanaCargoTruck.src,
    alt: PHOTOS.ghanaCargoTruck.alt,
    credit: PHOTOS.ghanaCargoTruck.credit,
  },
  {
    title: "Cargo & ship inspection",
    copy: "Independent, with clear written reports.",
    highlights: ["Draft and bulk cargo surveys", "On-hire and off-hire surveys", "Bunker quantity surveys"],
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
        intro="Sourcing, freight and inspection from one accountable team."
        image={PHOTOS.lomePort.src}
        imageAlt={PHOTOS.lomePort.alt}
        credit={PHOTOS.lomePort.credit}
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
