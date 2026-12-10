import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeroVideoCarousel, { HeroStaticFallback } from "@/components/HeroVideoCarousel";
import { SectionHeading, ContactBand, PhotoCredit, PhotoBand } from "@/components/ui";
import { PHOTOS, type Photo } from "@/data/photos";

const SERVICES = [
  {
    title: "Marine & industrial supply",
    copy: "Fuels, provisions, PPE and spares delivered to vessels, rigs and sites.",
    href: "/services/supply",
    image: PHOTOS.ghanaFuelTanker.src,
    alt: PHOTOS.ghanaFuelTanker.alt,
    credit: PHOTOS.ghanaFuelTanker.credit,
  },
  {
    title: "Shipping & logistics",
    copy: "Sea, air and land freight, with customs support.",
    href: "/services/shipping",
    image: PHOTOS.lomePort.src,
    alt: PHOTOS.lomePort.alt,
    credit: PHOTOS.lomePort.credit,
  },
  {
    title: "Cargo & ship inspection",
    copy: "Independent surveys with clear written reports.",
    href: "/services/inspection",
    image: "/images/inspection-dock.jpg",
    alt: "Inspector examining a vessel's hull at the dock",
    credit: undefined as Photo["credit"] | undefined,
  },
];

const PROCESS = [
  { title: "Understand", copy: "What, where and by when." },
  { title: "Source and plan", copy: "Trusted suppliers, freight and paperwork." },
  { title: "Deliver", copy: "To the vessel, rig or site, with updates." },
  { title: "Verify", copy: "Inspection and a written report." },
];

const INDUSTRIES = [
  "Maritime",
  "Oil & gas",
  "Mining",
  "Construction",
  "Manufacturing",
  "Government",
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-[78vh] min-h-[520px] max-h-[760px] text-white overflow-hidden bg-navy-deep">
        <HeroVideoCarousel />
        <HeroStaticFallback />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-deep/90 via-navy-deep/60 to-navy-deep/10"
        />
        <div className="relative z-10 h-full mx-auto max-w-[1280px] px-6 flex flex-col justify-center">
          <p className="text-sm sm:text-base font-medium text-white/80 mb-5">
            Supply &middot; Shipping &middot; Inspection
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.1] tracking-tight max-w-3xl text-balance">
            One accountable partner for maritime and industrial operations in West Africa
          </h1>
          <p className="mt-6 text-lg text-white/85 max-w-2xl leading-relaxed">
            Supply, freight and inspection from Tema, Ghana.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center bg-white text-navy font-medium px-6 py-3 rounded-sm hover:bg-mist transition-colors"
            >
              Request a quote
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border border-white/60 text-white font-medium px-6 py-3 rounded-sm hover:bg-white/10 transition-colors"
            >
              Explore our services <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6 grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <figure>
            <div className="relative aspect-[4/3]">
              <Image
                src={PHOTOS.temaContainerTerminal.src}
                alt={PHOTOS.temaContainerTerminal.alt}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
            <figcaption>
              <PhotoCredit credit={PHOTOS.temaContainerTerminal.credit} className="mt-2 text-slate text-right" />
            </figcaption>
          </figure>
          <div>
            <SectionHeading
              kicker="Who we are"
              title="One provider for supply, logistics and inspection"
              intro="Based in Tema, serving West Africa. One contact, one standard, one team accountable."
            />
            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 text-navy font-medium hover:underline underline-offset-4"
            >
              About TSK <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 lg:py-28 bg-mist">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <SectionHeading kicker="Our services" title="What we do" />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-navy font-medium hover:underline underline-offset-4"
            >
              View all services <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {SERVICES.map((s) => (
              <article key={s.href} className="group bg-paper border border-line flex flex-col">
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                </div>
                {s.credit ? (
                  <PhotoCredit credit={s.credit} className="relative z-10 px-7 pt-2 -mb-4 text-slate text-right" />
                ) : (
                  // Same height as a credit line, so card titles stay aligned.
                  <p aria-hidden="true" className="pt-2 -mb-4 text-xs">&nbsp;</p>
                )}
                <div className="p-7 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold text-navy mb-3">
                    <Link href={s.href} className="after:absolute after:inset-0 relative">
                      {s.title}
                    </Link>
                  </h3>
                  <p className="text-slate leading-relaxed flex-1">{s.copy}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-navy font-medium group-hover:underline underline-offset-4">
                    Learn more <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <SectionHeading kicker="How we work" title="One team from request to report" />
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p, i) => (
              <li key={p.title} className="border-t-2 border-navy pt-6">
                <p className="text-sm font-semibold text-orange-ink mb-2">0{i + 1}</p>
                <h3 className="text-lg font-semibold text-navy mb-2">{p.title}</h3>
                <p className="text-slate">{p.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* INDUSTRIES */}
      <PhotoBand photo={PHOTOS.takoradiTugCargoShips} kicker="Industries" title="Sectors we support">
        <ul className="mt-6 flex flex-wrap gap-2">
          {INDUSTRIES.map((ind) => (
            <li key={ind} className="border border-white/40 px-3 py-1.5 text-sm">
              {ind}
            </li>
          ))}
        </ul>
        <Link
          href="/industries"
          className="mt-8 inline-flex items-center gap-2 bg-white text-navy font-medium px-5 py-2.5 rounded-sm hover:bg-mist transition-colors"
        >
          All industries <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </PhotoBand>

      {/* SUSTAINABILITY */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1280px] grid lg:grid-cols-2">
          <div className="relative min-h-[320px] lg:min-h-[520px]">
            <Image
              src="/images/csr-handover.jpg"
              alt="TSK staff handing over learning materials to a coastal school through the Wonɔ initiative"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="px-6 py-16 lg:px-16 lg:py-20 flex flex-col justify-center">
            <SectionHeading
              kicker="Sustainability"
              title="Wonɔ: ocean literacy for coastal schools"
              intro="Teaching young people in Ghana's coastal communities to care for the ocean."
            />
            <Link
              href="/csr"
              className="mt-7 inline-flex items-center gap-2 text-navy font-medium hover:underline underline-offset-4"
            >
              Read about Wonɔ <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* MEMBERSHIPS */}
      <section aria-label="Memberships" className="bg-mist">
        <div className="mx-auto max-w-[1280px] px-6 py-10 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-12">
          <p className="text-sm font-semibold text-slate shrink-0">Memberships</p>
          <div className="flex items-center gap-4">
            <Image
              src="/images/ghana-chamber-logo.png"
              alt=""
              width={570}
              height={480}
              className="h-12 w-auto"
            />
            <span className="text-ink font-medium">Ghana Chamber of Shipping</span>
          </div>
          <span className="hidden sm:block h-8 w-px bg-line" aria-hidden="true" />
          <span className="text-ink font-medium">Ghana Ship Suppliers Association, registered member</span>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
