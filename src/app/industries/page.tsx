import type { Metadata } from "next";
import Image from "next/image";
import { Container, PageHeader, ContactBand, PhotoCredit } from "@/components/ui";
import { PHOTOS, type Photo } from "@/data/photos";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "TSK Services Limited supports the maritime, oil & gas, mining, construction, manufacturing, hospitality, education, healthcare and government sectors across Ghana and West Africa.",
};

type Industry = { title: string; copy: string; photo?: Photo };

const INDUSTRIES: Industry[] = [
  {
    title: "Maritime",
    copy: "Vessel supply, bunkering, spares and port logistics.",
    photo: PHOTOS.takoradiTugCargoShips,
  },
  {
    title: "Oil and gas",
    copy: "Offshore equipment, PPE and rig supplies, plus inspection.",
    photo: PHOTOS.takoradiHarbourAerial,
  },
  {
    title: "Mining",
    copy: "Consumables, tools and machinery to mine sites.",
  },
  {
    title: "Construction",
    copy: "Materials and site equipment, port to site.",
  },
  {
    title: "Manufacturing",
    copy: "Materials and consumables to keep lines running.",
  },
  {
    title: "Hospitality",
    copy: "Provisions and supplies for hotels and catering.",
  },
  {
    title: "Education",
    copy: "Supplies for institutions, and our Wonɔ programme.",
  },
  {
    title: "Healthcare",
    copy: "Supplies and equipment for healthcare facilities.",
  },
  {
    title: "Government and public sector",
    copy: "Procurement, logistics and inspection for public projects.",
  },
];

/** Anchor id used by the header's Industries menu, e.g. #oil-and-gas. */
const anchor = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function IndustriesPage() {
  const featured = INDUSTRIES.filter((i) => i.photo);
  const others = INDUSTRIES.filter((i) => !i.photo);

  return (
    <>
      <PageHeader
        title="Industries we serve"
        intro="Working to each sector’s safety and regulatory standards."
        crumbs={[{ label: "Industries" }]}
        image={PHOTOS.takoradiContainerShip.src}
        imageAlt={PHOTOS.takoradiContainerShip.alt}
        credit={PHOTOS.takoradiContainerShip.credit}
      />

      <section className="py-20 lg:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {featured.map(({ title, copy, photo }) => (
              <article key={title} id={anchor(title)} className="scroll-mt-40 border border-line bg-paper">
                <figure>
                  <div className="relative aspect-[16/9] bg-mist">
                    <Image
                      src={photo!.src}
                      alt={photo!.alt}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
                    />
                  </div>
                  <figcaption>
                    <PhotoCredit credit={photo!.credit} className="px-8 pt-2 text-slate text-right" />
                  </figcaption>
                </figure>
                <div className="px-8 pb-8 pt-3">
                  <h2 className="text-2xl font-semibold text-navy mb-3">{title}</h2>
                  <p className="text-slate leading-relaxed">{copy}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 grid gap-px bg-line border border-line sm:grid-cols-2 lg:grid-cols-3">
            {others.map(({ title, copy }) => (
              <div key={title} id={anchor(title)} className="bg-paper p-8 scroll-mt-40">
                <h2 className="text-xl font-semibold text-navy mb-3">{title}</h2>
                <p className="text-slate leading-relaxed">{copy}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ContactBand
        title="Working in a sector not listed here?"
        text="Our supply, freight and inspection capabilities apply across many industries. Tell us about your requirements."
        cta="Contact us"
      />
    </>
  );
}
