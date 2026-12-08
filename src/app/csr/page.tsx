import type { Metadata } from "next";
import Image from "next/image";
import { Container, PageHeader, ContactBand, SectionHeading, BulletList } from "@/components/ui";

export const metadata: Metadata = {
  title: "Sustainability",
  description:
    "The Wonɔ Initiative — TSK Services Limited's flagship ocean literacy programme for coastal communities in Ghana, including Ocean Day, Maritime Career Mini-Classes and Maritime Clubs.",
};

const WHAT_STUDENTS_GAIN = [
  "A solid understanding of how the ocean works and why it matters.",
  "The ability to speak clearly about ocean-related topics.",
  "The confidence to make informed, responsible decisions about the ocean and its resources.",
  "Awareness of career opportunities in ocean-related fields.",
  "Teaching and learning materials to support quality education.",
];

const PROGRAMMES = [
  {
    title: "Ocean Day",
    copy: "An interactive day for students, families and anyone curious about the ocean. Through hands-on games, experiments, creative projects and industry exhibits, students explore ocean careers, the ocean economy and sustainable ways to protect marine resources.",
  },
  {
    title: "Maritime career mini-classes",
    copy: "Short, practical classes in marine biology and conservation, oceanography, seamanship and fisheries management. Students also visit organisations, facilities and ships, and meet industry professionals.",
  },
  {
    title: "Maritime clubs",
    copy: "A space for students to build skills, leadership and friendships through model boat-building and sailing, maritime history research, marine science experiments, nautical arts and crafts, and team challenges.",
  },
];

export default function CsrPage() {
  return (
    <>
      <PageHeader
        title="Sustainability and the Wonɔ initiative"
        intro="Our commitment to service at sea extends ashore, to the people and coastal communities that make our work possible."
        crumbs={[{ label: "Sustainability" }]}
      />

      <section className="py-20 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          <div>
            <SectionHeading kicker="About Wonɔ" title="Ocean literacy for coastal schools" />
            <div className="mt-6 text-lg text-slate leading-relaxed space-y-5">
              <p>
                Through investment in education, healthcare and economic
                empowerment, we work to improve livelihoods in coastal communities
                with measurable, lasting impact.
              </p>
              <p>
                Wonɔ is our flagship ocean literacy programme for basic and
                second-cycle school students. It equips young people to become
                informed, engaged ocean stewards and supports quality teaching and
                learning in coastal communities across Ghana.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3]">
            <Image
              src="/images/csr-handover.jpg"
              alt="TSK staff handing over learning materials to a coastal school through the Wonɔ initiative"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-24 bg-mist">
        <Container>
          <SectionHeading kicker="Programmes" title="How Wonɔ reaches students" />
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {PROGRAMMES.map(({ title, copy }) => (
              <div key={title} className="border-t-2 border-navy pt-6">
                <h3 className="text-xl font-semibold text-navy mb-3">{title}</h3>
                <p className="text-slate leading-relaxed">{copy}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <SectionHeading kicker="Outcomes" title="What students gain" />
          <BulletList items={WHAT_STUDENTS_GAIN} className="text-lg" />
        </Container>
      </section>

      <ContactBand
        title="Partner with us"
        text="We welcome organisations that want to help build sustainable futures in coastal communities."
        cta="Get in touch"
      />
    </>
  );
}
