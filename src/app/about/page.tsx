import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Container, PageHeader, SectionHeading, TextLink, ContactBand, PhotoBand } from "@/components/ui";
import { PHOTOS } from "@/data/photos";
import LeaderPhoto from "@/components/LeaderPhoto";
import { LEADERSHIP } from "@/data/leadership";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "TSK Services Limited is a one-stop integrated supply, shipping and inspection services company based in Ghana, serving the maritime, oil and gas, mining and industrial sectors.",
};

const COMPANY_FACTS = [
  { label: "Headquarters", value: "TDC Towers, Tema Community 2, Ghana" },
  { label: "Registration", value: "Companies Act, 2019 (Act 992)" },
  { label: "Operations", value: "24 hours a day, 365 days a year" },
  { label: "Coverage", value: "Ghana and West Africa" },
  { label: "Memberships", value: "Ghana Chamber of Shipping; Ghana Ship Suppliers Association" },
];

const SERVICES = [
  {
    title: "Marine & industrial supply",
    href: "/services/supply",
    image: PHOTOS.ghanaFuelTanker.src,
    alt: PHOTOS.ghanaFuelTanker.alt,
  },
  {
    title: "Shipping & logistics",
    href: "/services/shipping",
    image: PHOTOS.ghanaCargoTruck.src,
    alt: PHOTOS.ghanaCargoTruck.alt,
  },
  {
    title: "Cargo & ship inspection",
    href: "/services/inspection",
    image: "/images/inspection-dock.jpg",
    alt: "Inspector examining a vessel's hull at the dock",
  },
];

const APPROACH = ["Innovation", "Transparent finances", "Responsible operations", "Local sourcing"];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About TSK Services"
        intro="Supply, shipping and inspection from Tema, Ghana."
        crumbs={[{ label: "About us" }]}
        image={PHOTOS.lomePort.src}
        imageAlt={PHOTOS.lomePort.alt}
        credit={PHOTOS.lomePort.credit}
      />

      {/* OVERVIEW */}
      <section className="py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-20">
          <SectionHeading
            kicker="Company overview"
            title="A trusted partner for supply, logistics and inspection"
            intro="Local knowledge and strict quality standards, so complex jobs stay simple for our clients."
          />
          <dl className="border-t border-line self-start">
            {COMPANY_FACTS.map((f) => (
              <div key={f.label} className="grid grid-cols-[130px_1fr] gap-4 py-4 border-b border-line">
                <dt className="text-sm font-semibold text-slate">{f.label}</dt>
                <dd className="text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* SERVICES */}
      <section className="py-20 lg:py-28 bg-mist">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <SectionHeading kicker="What we do" title="Three service lines" />
            <TextLink href="/services">View all services</TextLink>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {SERVICES.map((s) => (
              <Link key={s.href} href={s.href} className="group relative block aspect-[4/3] overflow-hidden bg-navy-deep">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/20 to-transparent" />
                <h3 className="absolute bottom-0 left-0 right-0 p-6 text-xl font-semibold text-white group-hover:underline underline-offset-4">
                  {s.title}
                </h3>
              </Link>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate text-right">
            Photos: JulianGrayscales and SAgbley, CC BY-SA 4.0, via Wikimedia Commons
          </p>
        </Container>
      </section>

      {/* APPROACH */}
      <PhotoBand
        photo={PHOTOS.takoradiHarbourAerial}
        kicker="Our approach"
        title="Lower risk for clients, real value for communities"
      >
        <ul className="mt-6 flex flex-wrap gap-2">
          {APPROACH.map((a) => (
            <li key={a} className="border border-white/40 px-3 py-1.5 text-sm">
              {a}
            </li>
          ))}
        </ul>
      </PhotoBand>

      {/* LEADERSHIP */}
      <section className="py-20 lg:py-28 bg-mist">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <SectionHeading kicker="Leadership" title="Our management team" />
            <TextLink href="/team">Leadership and contacts</TextLink>
          </div>
          <ul className="grid gap-6 md:grid-cols-3">
            {LEADERSHIP.map((p) => (
              <li key={p.name} className="bg-paper border border-line">
                <LeaderPhoto leader={p} sizes="(min-width: 768px) 33vw, 100vw" />
                <div className="p-8">
                  <p className="text-xl font-semibold text-navy">{p.name}</p>
                  <p className="mt-1 text-slate">{p.title}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* SUSTAINABILITY */}
      <section className="py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          <div className="relative aspect-[4/3]">
            <Image
              src="/images/csr-handover.jpg"
              alt="TSK staff handing over learning materials to a coastal school through the Wonɔ initiative"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div>
            <SectionHeading
              kicker="Sustainability"
              title="The Wonɔ initiative"
              intro="Ocean literacy for young people in Ghana's coastal communities."
            />
            <TextLink href="/csr" className="mt-7">
              Read about Wonɔ
            </TextLink>
          </div>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
