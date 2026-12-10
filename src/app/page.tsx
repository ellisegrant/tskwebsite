import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeroVideoCarousel, { HeroStaticFallback } from "@/components/HeroVideoCarousel";
import { SectionHeading, ContactBand, PhotoCredit } from "@/components/ui";
import { PHOTOS, type Photo } from "@/data/photos";

const SERVICES = [
  {
    title: "Marine & industrial supply",
    copy: "Quality-assured supplies delivered to vessels, rigs and sites: marine fuels and lubricants, PPE, tools, provisions and spare parts.",
    href: "/services/supply",
    image: PHOTOS.ghanaFuelTanker.src,
    alt: PHOTOS.ghanaFuelTanker.alt,
    credit: PHOTOS.ghanaFuelTanker.credit,
  },
  {
    title: "Shipping & logistics",
    copy: "Freight by sea, land and air, with customs clearance, cargo handling and tracking from supplier to final destination.",
    href: "/services/shipping",
    image: PHOTOS.lomePort.src,
    alt: PHOTOS.lomePort.alt,
    credit: PHOTOS.lomePort.credit,
  },
  {
    title: "Cargo & ship inspection",
    copy: "Independent inspection for shipowners, charterers, traders and agents, with clear, qualified reports every party can rely on.",
    href: "/services/inspection",
    image: "/images/inspection-dock.jpg",
    alt: "Inspector examining a vessel's hull at the dock",
    credit: undefined as Photo["credit"] | undefined,
  },
];

const PROCESS = [
  {
    title: "Understand the requirement",
    copy: "We confirm what is needed, where and by when, and recommend a cost-effective, fit-for-purpose solution.",
  },
  {
    title: "Source and plan",
    copy: "We source from trusted manufacturers and plan the freight, documentation and customs steps.",
  },
  {
    title: "Deliver and coordinate",
    copy: "We coordinate delivery to the vessel, rig or site and keep you updated throughout.",
  },
  {
    title: "Verify and report",
    copy: "Where required, independent inspection confirms quantity and condition, with a clear written report.",
  },
];

const INDUSTRIES = [
  "Maritime",
  "Oil & gas",
  "Mining",
  "Construction",
  "Manufacturing",
  "Hospitality",
  "Education",
  "Healthcare",
  "Government & public sector",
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
            From vessel supply to freight and independent inspection, TSK Services
            supports shipowners, operators and project sites from our base in Tema, Ghana.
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
        <div className="mx-auto max-w-[1280px] px-6 grid gap-10 lg:grid-cols-[5fr_6fr] lg:gap-20">
          <SectionHeading
            kicker="Who we are"
            title="A single provider for supply, logistics and inspection"
          />
          <div className="text-lg text-slate leading-relaxed space-y-5">
            <p>
              TSK Services Limited is an integrated supply, shipping and inspection
              company based in Tema, Ghana, serving clients across West Africa. We
              work with the maritime, oil and gas, mining and industrial sectors.
            </p>
            <p>
              Working with one provider means one point of contact, one set of
              standards and clear accountability, from the first request through to
              delivery or final report.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-navy font-medium hover:underline underline-offset-4"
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
          <SectionHeading
            kicker="How we work"
            title="One team from request to report"
            intro="Every engagement is handled by a single team, so responsibility stays clear at each stage."
          />
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p) => (
              <li key={p.title} className="border-t-2 border-navy pt-6">
                <h3 className="text-lg font-semibold text-navy mb-3">{p.title}</h3>
                <p className="text-slate leading-relaxed">{p.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="py-20 lg:py-28 bg-mist">
        <div className="mx-auto max-w-[1280px] px-6 grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <SectionHeading kicker="Industries" title="Sectors we support" />
            <p className="mt-5 text-lg text-slate leading-relaxed">
              Our teams work to the operational, safety and regulatory requirements
              of each sector we serve.
            </p>
            <Link
              href="/industries"
              className="mt-6 inline-flex items-center gap-2 text-navy font-medium hover:underline underline-offset-4"
            >
              Industries overview <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-line">
            {INDUSTRIES.map((ind) => (
              <li key={ind} className="border-b border-line py-4 pr-4 text-ink font-medium">
                {ind}
              </li>
            ))}
          </ul>
        </div>
      </section>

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
              title="The Wonɔ initiative: ocean literacy for coastal communities"
            />
            <p className="mt-5 text-lg text-slate leading-relaxed">
              Wonɔ is our flagship community programme. It gives young people in
              Ghana&apos;s coastal communities the knowledge to understand and look
              after the ocean their livelihoods depend on.
            </p>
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
