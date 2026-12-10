import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Container, PageHeader, SectionHeading, TextLink, ContactBand, BulletList } from "@/components/ui";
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
    copy: "Marine fuels, lubricants, provisions, PPE, tools and spare parts, delivered to vessels, rigs and sites.",
    href: "/services/supply",
  },
  {
    title: "Shipping & logistics",
    copy: "Freight by sea, land and air, with customs support, cargo handling and tracking to final destination.",
    href: "/services/shipping",
  },
  {
    title: "Cargo & ship inspection",
    copy: "Independent cargo and ship inspection with clear, qualified written reports.",
    href: "/services/inspection",
  },
];

const APPROACH = [
  {
    title: "Innovation",
    points: [
      "Investment in sustainable supply and logistics infrastructure.",
      "Sustainability built into the way we operate.",
    ],
  },
  {
    title: "Financial management",
    points: [
      "Flexible supply and payment arrangements to support client projects.",
      "Strict, transparent financial management with clearly attributable costs.",
      "Funds reviewed, tracked and allocated accurately and on time.",
    ],
  },
  {
    title: "Operational sustainability",
    points: [
      "Needs assessment to find the most cost-effective, fit-for-purpose solution.",
      "Adherence to client, industry and regulatory policies.",
      "Engagement with local communities, including local sourcing wherever possible.",
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About TSK Services"
        intro="An integrated supply, shipping and inspection company serving the maritime, oil and gas, mining and industrial sectors from Tema, Ghana."
        crumbs={[{ label: "About us" }]}
        image={PHOTOS.lomePort.src}
        imageAlt={PHOTOS.lomePort.alt}
        credit={PHOTOS.lomePort.credit}
      />

      {/* OVERVIEW */}
      <section className="py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-20">
          <div>
            <SectionHeading
              kicker="Company overview"
              title="A trusted partner for end-to-end supply, logistics and inspection"
            />
            <div className="mt-6 text-lg text-slate leading-relaxed space-y-5">
              <p>
                TSK Services Limited is a one-stop integrated supply, shipping and
                inspection services company based in Tema, Ghana, serving clients
                across West Africa.
              </p>
              <p>
                We combine industry expertise, a strong local network and rigorous
                quality standards to simplify complex supply, shipping and
                inspection requirements. Our aim is to provide dependable, tailored
                solutions wherever and whenever our clients need them.
              </p>
            </div>
          </div>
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
            <SectionHeading kicker="What we do" title="Integrated service lines" />
            <TextLink href="/services">View all services</TextLink>
          </div>
          <div className="grid gap-px bg-line border border-line md:grid-cols-3">
            {SERVICES.map((s) => (
              <Link key={s.href} href={s.href} className="group bg-paper p-8 hover:bg-blue-light/40 transition-colors">
                <h3 className="text-xl font-semibold text-navy mb-3 group-hover:underline underline-offset-4">
                  {s.title}
                </h3>
                <p className="text-slate leading-relaxed">{s.copy}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* APPROACH */}
      <section className="py-20 lg:py-28">
        <Container>
          <SectionHeading
            kicker="Our approach"
            title="Reducing risk and supporting sustainable operations"
            intro="We aim to create a positive impact for our clients and for the communities, region and country we work in."
          />
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {APPROACH.map((a) => (
              <div key={a.title} className="border-t-2 border-navy pt-6">
                <h3 className="text-xl font-semibold text-navy mb-5">{a.title}</h3>
                <BulletList items={a.points} />
              </div>
            ))}
          </div>
        </Container>
      </section>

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
              intro="Our commitment to service at sea extends ashore. Wonɔ is our flagship ocean literacy programme, giving young people in Ghana's coastal communities the knowledge to look after the ocean their livelihoods depend on."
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
