import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Award, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "TSK Services Limited is a one-stop integrated supply, shipping and inspection services company based in Ghana, serving the maritime, oil and gas, mining and industrial sectors.",
};

const LEADERSHIP = [
  {
    name: "Lawrence Dogli",
    title: "Managing Director",
  },
  {
    name: "Enoch Olua Kabutey",
    title: "CEO",
  },
  {
    name: "Jonas Agyemang Larbi",
    title: "Operations Co-ordinator, Inspections",
  },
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

export default function AboutPage() {
  return (
    <>
      {/* PAGE HEADER */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10 py-16 sm:py-20">
          <p className="font-display uppercase tracking-[0.2em] text-orange font-semibold text-sm mb-3">
            About Us
          </p>
          <h1 className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-tight">
            One partner, from sea to site
          </h1>
        </div>
      </section>

      {/* STORY */}
      <section className="py-20 bg-paper">
        <Reveal className="mx-auto max-w-[1600px] px-6 xl:px-10 grid lg:grid-cols-[1fr_1.4fr] gap-12">
          <h2 className="font-display font-extrabold uppercase text-4xl text-navy leading-[1.05]">
            About TSK Services Limited
          </h2>
          <div className="space-y-5 text-ink/80 leading-relaxed text-lg">
            <p>
              TSK Services Limited is your one-stop integrated supply,
              shipping and inspection services company based in Ghana. We
              help our clients to meet their operational demands, all through
              a single provider.
            </p>
            <p>
              Our success comes from the breadth of our service range, our
              focus on meeting our customers&apos; complex needs, and the
              experience and expertise of our team in serving the maritime,
              oil and gas, mining and industrial sectors.
            </p>
            <p>
              Our goal is to provide dependable, tailored solutions that meet
              our clients&apos; specific needs, wherever and whenever they
              need them.
            </p>
            <p className="text-orange-ink font-display font-bold uppercase tracking-wide text-base">
              We are open 24 hours a day, 365 days a year.
            </p>
          </div>
        </Reveal>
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

      {/* VALUE PROPOSITION */}
      <section className="py-20 bg-paper">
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
      <section className="relative py-20 bg-navy text-white overflow-hidden">
        <div
          className="chevron-field absolute -right-20 top-0 bottom-0 w-72 text-white/[0.04] pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1600px] px-6 xl:px-10">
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
