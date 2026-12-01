import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Award, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import MarqueeTicker from "@/components/MarqueeTicker";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "TSK Services Limited is a one-stop integrated supply, shipping and inspection services company based in Ghana, serving the maritime, oil and gas, mining and industrial sectors.",
};

const LEADERSHIP = [
  { name: "Lawrence Dogli", title: "Managing Director" },
  { name: "Enoch Olua Kabutey", title: "CEO" },
  { name: "Jonas Agyemang Larbi", title: "Operations Co-ordinator, Inspections" },
];

const VALUE_PILLARS = [
  {
    n: "01",
    title: "Innovation Approach",
    points: [
      "Investment in sustainable supply and logistics infrastructure.",
      "Sustainability built into the way we operate.",
    ],
  },
  {
    n: "02",
    title: "Financial Management",
    points: [
      "Flexible supply and payment arrangements to support client projects.",
      "Strict, transparent financial management with clear attributable costs.",
      "Funds reviewed, tracked and allocated accurately and on time.",
    ],
  },
  {
    n: "03",
    title: "Operational Sustainability",
    points: [
      "Needs assessment to find the most cost-effective, fit-for-purpose solution.",
      "Adherence to client, industry and regulatory policies.",
      "Engagement with and empowerment of local communities, including local sourcing wherever possible.",
    ],
  },
];

const SERVICE_TILES = [
  {
    n: "01",
    title: "Supply",
    href: "/services/supply",
    image: "/images/supply-warehouse.jpg",
    alt: "Warehouse worker operating a forklift among stacked supplies",
  },
  {
    n: "02",
    title: "Shipping",
    href: "/services/shipping",
    copy: "Customised freight solutions by sea, land and air, with customs support, cargo handling and tracking from supplier to final destination.",
    expanded: true,
  },
  {
    n: "03",
    title: "Inspection",
    href: "/services/inspection",
    image: "/images/inspection-dock.jpg",
    alt: "Dock worker inspecting a cargo ship hull at sunset",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-[70vh] min-h-[480px] text-white overflow-hidden">
        <Image
          src="/images/supply-warehouse.jpg"
          alt="Warehouse worker operating a forklift among stacked supplies"
          fill
          priority
          className="object-cover duotone-photo"
          sizes="100vw"
        />
        <div className="relative z-10 h-full flex flex-col justify-center">
          <div className="mx-auto max-w-[1600px] w-full px-6 xl:px-10">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-orange" />
              <p className="font-display uppercase tracking-[0.25em] text-white/80 text-xs sm:text-sm text-shadow-hero">
                About TSK Services Limited
              </p>
            </div>
            <h1 className="font-display font-extrabold uppercase leading-[0.96] text-4xl sm:text-6xl lg:text-7xl max-w-3xl text-balance text-shadow-hero">
              One partner, from sea to site
            </h1>
            <div className="mt-9 flex flex-wrap items-center gap-7">
              <Link
                href="/contact"
                className="clip-chevron inline-flex items-center gap-2 bg-orange text-navy font-display font-bold uppercase tracking-wide px-8 py-3.5 hover:bg-white transition-colors"
              >
                Get A Quote
              </Link>
              <Link
                href="/team"
                className="inline-flex items-center gap-2 text-white font-display font-semibold uppercase tracking-wide text-sm hover:text-orange transition-colors text-shadow-hero"
              >
                Meet The Team <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <MarqueeTicker />

      {/* OUR STORY — asymmetric split photo */}
      <section className="py-20 bg-paper">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10">
          <Reveal className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-10 bg-orange" />
              <p className="font-display uppercase tracking-[0.25em] text-orange-ink font-semibold text-sm">
                Our Story
              </p>
            </div>
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-5xl text-navy leading-tight max-w-3xl">
              At TSK, We Are A Trusted Logistics Partner Providing End-To-End
              Solutions
            </h2>
          </Reveal>

          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-6 items-stretch">
            <Reveal className="h-full">
              <div className="relative h-full min-h-[320px]">
                <Image
                  src="/images/hero-ship.jpg"
                  alt="Container ship being loaded at port"
                  fill
                  className="object-cover duotone-photo"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>
            </Reveal>
            <Reveal delay={100} className="h-full">
              <div className="grid grid-rows-[auto_1fr] h-full gap-6">
                <div className="relative h-40 sm:h-48">
                  <Image
                    src="/images/inspection-dock.jpg"
                    alt="Dock worker inspecting a cargo ship hull at sunset"
                    fill
                    className="object-cover duotone-photo"
                    sizes="(min-width: 1024px) 33vw, 100vw"
                  />
                </div>
                <div className="bg-mist p-6 sm:p-8 flex flex-col justify-between">
                  <p className="text-ink/70 leading-relaxed">
                    We combine industry expertise, a strong local network and
                    rigorous quality standards to simplify complex supply,
                    shipping and inspection needs &mdash; efficiency,
                    reliability and seamless coordination at every step.
                  </p>
                  <Link
                    href="/why-tsk"
                    className="clip-chevron mt-6 inline-flex items-center justify-center gap-2 bg-navy text-white font-display font-bold uppercase tracking-wide text-sm px-6 py-3 hover:bg-navy-deep transition-colors self-start"
                  >
                    Why TSK <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={150} className="mt-10 max-w-3xl">
            <p className="text-ink/70 leading-relaxed">
              TSK Services Limited is your one-stop integrated supply,
              shipping and inspection services company based in Ghana. Our
              goal is to provide dependable, tailored solutions wherever and
              whenever our clients need them.{" "}
              <strong className="text-navy">
                We are open 24 hours a day, 365 days a year.
              </strong>
            </p>
          </Reveal>
        </div>
      </section>

      {/* CERTIFICATIONS STRIP */}
      <section className="bg-mist border-y border-navy/10">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10 py-10 flex flex-wrap items-center gap-x-12 gap-y-6">
          <div className="flex items-center gap-3">
            <Award size={28} className="text-orange-ink" />
            <span className="font-display uppercase font-semibold text-navy tracking-wide">
              Registered member, Ghana Chamber of Shipping
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Award size={28} className="text-orange-ink" />
            <span className="font-display uppercase font-semibold text-navy tracking-wide">
              Registered member, Ghana Ship Suppliers Association
            </span>
          </div>
        </div>
      </section>

      {/* OUR SERVICES — numbered image tiles, one expanded */}
      <section className="py-20 bg-paper">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10">
          <Reveal className="flex items-end justify-between flex-wrap gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-10 bg-orange" />
                <p className="font-display uppercase tracking-[0.25em] text-orange-ink font-semibold text-sm">
                  Our Services
                </p>
              </div>
              <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-navy leading-tight">
                Flexible Solutions Tailored To Your Needs
              </h2>
            </div>
            <p className="text-ink/60 max-w-xs text-sm">
              From global sourcing and freight to independent cargo and ship
              inspection.
            </p>
          </Reveal>

          <Reveal className="flex flex-col sm:flex-row gap-1.5 sm:h-[440px]">
            {SERVICE_TILES.map(({ n, title, href, image, alt, copy, expanded }) => (
              <Link
                key={n}
                href={href}
                className={`group relative overflow-hidden transition-all ${
                  expanded
                    ? "sm:basis-[46%] bg-orange text-navy flex flex-col justify-between p-7 sm:p-9 h-[260px] sm:h-auto"
                    : "sm:basis-[27%] h-[220px] sm:h-auto"
                }`}
              >
                {!expanded && image && (
                  <>
                    <Image
                      src={image}
                      alt={alt ?? ""}
                      fill
                      className="object-cover duotone-photo transition-transform duration-500 group-hover:scale-105"
                      sizes="(min-width: 640px) 27vw, 100vw"
                    />
                    <div className="absolute inset-0 bg-navy/35 group-hover:bg-navy/20 transition-colors" />
                  </>
                )}
                <span
                  className={`relative font-display font-extrabold text-2xl ${
                    expanded ? "text-navy/50" : "text-white"
                  }`}
                >
                  {n}
                </span>
                <div className="relative">
                  <h3
                    className={`font-display font-extrabold uppercase text-2xl mb-2 ${
                      expanded ? "text-navy" : "text-white"
                    }`}
                  >
                    {title}
                  </h3>
                  {expanded && copy && (
                    <p className="text-navy/80 text-sm leading-relaxed max-w-xs">
                      {copy}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* VALUE PROPOSITION */}
      <section className="py-20 bg-mist border-t border-navy/10">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10">
          <Reveal className="max-w-2xl mb-14">
            <p className="font-display uppercase tracking-[0.2em] text-orange-ink font-semibold text-sm mb-3">
              Value Proposition
            </p>
            <h2 className="font-display font-extrabold uppercase text-4xl text-navy leading-tight mb-4">
              De-risking and maximising operational sustainability
            </h2>
            <p className="text-ink/70 text-lg leading-relaxed">
              Our mission is to create a positive impact on the local
              community, the region and the country.
            </p>
          </Reveal>
          <div className="border-t border-navy/15">
            {VALUE_PILLARS.map(({ n, title, points }, i) => (
              <Reveal key={title} delay={i * 90}>
                <div className="grid sm:grid-cols-[90px_1fr] gap-6 sm:gap-10 py-10 border-b border-navy/15 items-start">
                  <span className="clip-chevron bg-navy text-white font-display font-extrabold text-2xl flex items-center justify-center w-20 h-16">
                    {n}
                  </span>
                  <div className="grid lg:grid-cols-[280px_1fr] gap-3 lg:gap-10">
                    <h3 className="font-display font-bold uppercase text-2xl text-navy">
                      {title}
                    </h3>
                    <ul className="space-y-3 max-w-2xl">
                      {points.map((p) => (
                        <li key={p} className="text-ink/70 leading-relaxed">
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP — teaser */}
      <section className="py-20 bg-navy text-white">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10">
          <Reveal className="flex items-end justify-between flex-wrap gap-4 mb-14">
            <div>
              <p className="font-display uppercase tracking-[0.2em] text-orange font-semibold text-sm mb-3">
                Leadership
              </p>
              <h2 className="font-display font-extrabold uppercase text-4xl">
                The people behind TSK
              </h2>
            </div>
            <Link
              href="/team"
              className="hidden sm:inline-flex items-center gap-2 font-display font-bold uppercase text-sm text-white border-b-2 border-orange pb-1"
            >
              Meet The Team <ArrowRight size={16} />
            </Link>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-6">
            {LEADERSHIP.map((p, i) => (
              <Reveal key={p.name} delay={i * 90}>
                <Link
                  href="/team"
                  className="group block border border-white/15 p-8 hover:border-orange transition-colors h-full"
                >
                  <span className="clip-chevron bg-orange text-navy font-display font-extrabold text-xl flex items-center justify-center w-14 h-14 mb-6 group-hover:bg-white transition-colors">
                    {p.name
                      .split(" ")
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <h3 className="font-display font-bold text-2xl mb-1">
                    {p.name}
                  </h3>
                  <p className="text-orange font-display uppercase text-sm font-semibold tracking-wide">
                    {p.title}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
          <Link
            href="/team"
            className="sm:hidden mt-8 inline-flex items-center gap-2 font-display font-bold uppercase text-sm text-white border-b-2 border-orange pb-1"
          >
            Meet The Team <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* CSR - WONƆ INITIATIVE — teaser */}
      <section className="py-20 bg-paper">
        <Reveal className="mx-auto max-w-[1600px] px-6 xl:px-10 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="font-display uppercase tracking-[0.2em] text-orange-ink font-semibold text-sm mb-3">
              Corporate Social Responsibility
            </p>
            <h2 className="font-display font-extrabold uppercase text-4xl text-navy mb-6 leading-tight">
              The Wonɔ Initiative: Uplifting Communities
            </h2>
            <p className="text-ink/80 leading-relaxed mb-8">
              Our commitment to service and reliability at sea extends
              ashore. Wonɔ is our flagship ocean literacy programme,
              equipping young people in coastal communities across Ghana
              with the knowledge to become informed, engaged ocean
              stewards.
            </p>
            <Link
              href="/csr"
              className="clip-chevron inline-flex items-center gap-2 bg-navy text-white font-display font-bold uppercase tracking-wide px-7 py-3.5 hover:bg-navy-deep transition-colors"
            >
              Learn More <ArrowRight size={18} />
            </Link>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 border-2 border-orange -z-10 hidden sm:block" />
            <Image
              src="/images/csr-handover.jpg"
              alt="TSK Services team delivering learning materials to a coastal school community"
              width={900}
              height={700}
              className="w-full h-auto object-cover duotone-photo"
            />
          </div>
        </Reveal>
      </section>
    </>
  );
}
