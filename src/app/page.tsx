import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import HeroVideoCarousel, { HeroStaticFallback } from "@/components/HeroVideoCarousel";

const QUICK_LINKS = [
  { href: "/contact", label: "Get A Quote" },
  { href: "/services", label: "Our Services" },
  { href: "/industries", label: "Industries We Serve" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Visit Us" },
];

const FOCAL_AREAS = [
  {
    n: "01",
    title: "Supply",
    copy: "Quality-assured marine, offshore and industrial supplies, delivered to vessels, rigs and sites — from marine fuels and lubricants to PPE, tools and spare parts.",
    href: "/services/supply",
  },
  {
    n: "02",
    title: "Shipping",
    copy: "Customised freight solutions by sea, land and air, with customs support, cargo handling and tracking from supplier to final destination.",
    href: "/services/shipping",
  },
  {
    n: "03",
    title: "Inspection",
    copy: "Cargo and ship inspection for shipowners, charterers, traders and agents — with clear, qualified reports every party can rely on.",
    href: "/services/inspection",
  },
];

const INDUSTRIES = [
  "Maritime",
  "Oil & Gas",
  "Mining",
  "Construction",
  "Manufacturing",
  "Hospitality",
  "Education",
  "Healthcare",
  "Government & Public Sector",
];

export default function Home() {
  return (
    <>
      {/* HERO — full-bleed, bottom-anchored, two-video crossfade */}
      <section className="relative h-[86vh] min-h-[560px] text-white overflow-hidden">
        <HeroVideoCarousel />
        <HeroStaticFallback />

        {/* Brand chevrons, echoing the logo mark, stacked bottom-right of the hero */}
        <div className="absolute right-6 xl:right-10 bottom-0 hidden sm:flex flex-col gap-2 z-10 opacity-90">
          <span className="clip-chevron w-20 h-7 bg-orange" />
          <span className="clip-chevron w-20 h-7 bg-white/40" />
          <span className="clip-chevron w-20 h-7 bg-orange" />
        </div>

        <div className="relative z-10 h-full flex flex-col justify-end">
          <div className="mx-auto max-w-[1600px] w-full px-6 xl:px-10 pb-16">
            <p className="font-display uppercase tracking-[0.25em] text-orange font-semibold text-sm mb-4 text-shadow-hero">
              Ghana &middot; West Africa
            </p>
            <h1 className="font-display font-extrabold uppercase leading-[0.96] text-5xl sm:text-6xl lg:text-7xl max-w-3xl text-balance text-shadow-hero">
              Your one-stop partner from sea to site
            </h1>
            <p className="mt-6 text-white text-lg max-w-xl leading-relaxed text-shadow-hero">
              Supply. Shipping. Inspection. Integrated services for the
              maritime, oil &amp; gas, mining and industrial sectors &mdash;
              delivered by a single, dependable provider.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="clip-chevron inline-flex items-center gap-2 bg-orange text-navy font-display font-bold uppercase tracking-wide px-8 py-3.5 hover:bg-white transition-colors"
              >
                Get A Quote <ArrowRight size={18} />
              </Link>
              <Link
                href="/services"
                className="clip-chevron inline-flex items-center gap-2 border-2 border-white/60 text-white font-display font-bold uppercase tracking-wide px-8 py-3.5 hover:bg-white/10 transition-colors"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK LINKS BAR */}
      <section className="border-b border-navy/10 bg-paper overflow-x-auto">
        <nav
          aria-label="Quick links"
          className="mx-auto max-w-[1600px] px-6 xl:px-10 flex items-stretch divide-x divide-navy/10 min-w-max lg:min-w-0"
        >
          {QUICK_LINKS.map((l, i) => (
            <Link
              key={`${l.label}-${i}`}
              href={l.href}
              className="group flex items-center gap-2 py-5 pr-8 first:pl-0 lg:flex-1 lg:justify-center whitespace-nowrap"
            >
              <span className="font-display uppercase text-sm font-semibold tracking-wide text-navy group-hover:text-orange-ink transition-colors">
                {l.label}
              </span>
              <ArrowUpRight size={15} className="text-orange-ink opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          ))}
        </nav>
      </section>

      {/* MISSION / PHILOSOPHY — editorial prose */}
      <section className="relative py-24 bg-paper overflow-hidden">
        <div
          className="chevron-field absolute -right-24 top-0 bottom-0 w-80 text-navy/[0.04] pointer-events-none"
          aria-hidden="true"
        />
        <Reveal className="relative mx-auto max-w-4xl px-6 xl:px-10 text-center">
          <p className="font-display uppercase tracking-[0.25em] text-orange-ink font-semibold text-sm mb-6">
            Who We Are
          </p>
          <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-navy mb-8 leading-tight">
            Uncomplicating supply, shipping and inspection, every day
          </h2>
          <p className="text-ink/70 text-lg sm:text-xl leading-relaxed">
            TSK Services Limited is your one-stop integrated supply, shipping
            and inspection services company based in Ghana. We help our
            clients meet their operational demands, all through a single
            provider &mdash; backed by the experience and expertise of our
            team in serving the maritime, oil and gas, mining and industrial
            sectors.
          </p>
          <p className="text-ink/70 text-lg sm:text-xl leading-relaxed mt-6">
            Our goal is to provide dependable, tailored solutions wherever
            and whenever our clients need them. We are open 24 hours a day,
            365 days a year.
          </p>
        </Reveal>
      </section>

      {/* CERTIFIED STRIP */}
      <section className="py-10 border-y border-navy/10 bg-mist">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10 flex flex-wrap items-center justify-center gap-x-16 gap-y-6">
          <div className="flex items-center gap-3 grayscale opacity-70">
            <Image
              src="/images/ghana-chamber-logo.png"
              alt="Ghana Chamber of Shipping"
              width={56}
              height={56}
              className="h-12 w-12 object-contain"
            />
            <span className="font-display uppercase text-sm font-semibold tracking-wide text-navy">
              Ghana Chamber of Shipping
            </span>
          </div>
          <div className="h-10 w-px bg-navy/15 hidden sm:block" />
          <span className="font-display uppercase text-sm font-semibold tracking-wide text-navy opacity-70">
            Registered Member, Ghana Ship Suppliers Association
          </span>
        </div>
      </section>

      {/* FOCAL AREAS — editorial numbered list, not cards */}
      <section className="py-24 bg-paper">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10">
          <Reveal className="flex items-end justify-between flex-wrap gap-4 mb-14">
            <h2 className="font-display font-extrabold uppercase text-4xl sm:text-5xl text-navy leading-tight">
              What we do
            </h2>
            <Link
              href="/services"
              className="hidden sm:inline-flex items-center gap-2 font-display font-bold uppercase text-sm text-navy border-b-2 border-orange pb-1"
            >
              All Services <ArrowRight size={16} />
            </Link>
          </Reveal>
          <div className="border-t border-navy/15">
            {FOCAL_AREAS.map(({ n, title, copy, href }, i) => (
              <Reveal key={n} delay={i * 90}>
                <Link
                  href={href}
                  className="group grid sm:grid-cols-[100px_1fr_auto] items-center gap-6 sm:gap-10 py-10 border-b border-navy/15 hover:bg-mist transition-colors px-2 -mx-2"
                >
                  <span className="relative inline-flex items-center justify-center">
                    <span className="clip-chevron absolute inset-0 bg-navy/5 group-hover:bg-orange/15 transition-colors" />
                    <span className="relative font-display text-4xl font-extrabold text-navy py-3">
                      {n}
                    </span>
                  </span>
                  <div>
                    <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-navy mb-2">
                      {title}
                    </h3>
                    <p className="text-ink/65 leading-relaxed max-w-2xl">
                      {copy}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={28}
                    className="hidden sm:block text-navy/30 group-hover:text-orange-ink group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED STORY — Wonɔ CSR */}
      <section className="relative min-h-[560px] text-white overflow-hidden flex items-end">
        <Image
          src="/images/csr-handover.jpg"
          alt="TSK Services team delivering learning materials to a coastal school community through the Wonɔ initiative"
          fill
          className="object-cover duotone-photo"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-navy/10" />
        <Reveal className="relative z-10 mx-auto max-w-[1600px] w-full px-6 xl:px-10 py-16">
          <p className="font-display uppercase tracking-[0.25em] text-orange font-semibold text-sm mb-4">
            Corporate Social Responsibility
          </p>
          <h2 className="font-display font-extrabold uppercase text-3xl sm:text-5xl max-w-2xl leading-tight mb-5">
            The Wonɔ Initiative: Uplifting Coastal Communities
          </h2>
          <p className="text-white/80 max-w-xl leading-relaxed mb-7">
            Our commitment to service and reliability at sea extends ashore.
            Wonɔ is our flagship ocean literacy programme, equipping young
            people in coastal communities with the knowledge to become
            informed, engaged ocean stewards.
          </p>
          <Link
            href="/csr"
            className="clip-chevron inline-flex items-center gap-2 bg-orange text-navy font-display font-bold uppercase tracking-wide px-8 py-3.5 hover:bg-white transition-colors"
          >
            Learn More <ArrowRight size={18} />
          </Link>
        </Reveal>
      </section>

      {/* STATS — dark, restrained */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div
          className="chevron-field absolute -left-20 top-0 bottom-0 w-72 text-white/[0.04] pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1600px] px-6 xl:px-10 py-14 grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
          {[
            ["5+", "Years in operation"],
            ["West Africa", "Regional footprint"],
            ["24/7", "365 days a year"],
            ["2", "Industry associations"],
          ].map(([stat, label]) => (
            <div key={label} className="text-center px-4">
              <p className="font-display font-extrabold text-3xl sm:text-4xl text-orange">
                {stat}
              </p>
              <p className="text-white/70 text-sm mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INDUSTRIES — text-forward tag list */}
      <section className="py-24 bg-paper">
        <Reveal className="mx-auto max-w-[1600px] px-6 xl:px-10">
          <p className="font-display uppercase tracking-[0.25em] text-orange-ink font-semibold text-sm mb-4 text-center">
            Industries We Serve
          </p>
          <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-navy mb-12 text-center">
            Built for complex, demanding operations
          </h2>
          <div className="flex flex-wrap justify-center gap-x-3 gap-y-4 max-w-5xl mx-auto">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind}
                href="/industries"
                className="clip-chevron font-display uppercase text-base sm:text-lg font-semibold text-navy border-2 border-navy/20 px-6 py-2.5 hover:bg-navy hover:text-white hover:border-navy transition-colors"
              >
                {ind}
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* CTA BAND */}
      <section className="bg-mist border-t border-navy/10">
        <Reveal className="mx-auto max-w-[1600px] px-6 xl:px-10 py-20 text-center">
          <h2 className="font-display font-extrabold uppercase text-3xl sm:text-5xl text-navy max-w-3xl mx-auto leading-tight mb-8">
            Ready to move your cargo, source your supplies, or get an
            inspection done right?
          </h2>
          <Link
            href="/contact"
            className="clip-chevron inline-flex items-center gap-2 bg-navy text-white font-display font-bold uppercase tracking-wide px-10 py-4 hover:bg-navy-deep transition-colors"
          >
            Talk To Us <ArrowRight size={18} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
