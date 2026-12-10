import type { Metadata } from "next";
import { Container, PageHeader, ContactBand, SectionHeading, BulletList } from "@/components/ui";

export const metadata: Metadata = {
  title: "Sustainability",
  description:
    "The Wonɔ Initiative — TSK Services Limited's flagship ocean literacy programme for coastal communities in Ghana, including Ocean Day, Maritime Career Mini-Classes and Maritime Clubs.",
};

const WHAT_STUDENTS_GAIN = [
  "Understanding of how the ocean works",
  "Confidence to make responsible choices",
  "Awareness of ocean careers",
  "Learning materials for their schools",
];

const PROGRAMMES = [
  { title: "Ocean Day", copy: "Games, experiments and industry exhibits." },
  { title: "Career mini-classes", copy: "Marine science, seamanship and ship visits." },
  { title: "Maritime clubs", copy: "Boat-building, sailing and team challenges." },
];

export default function CsrPage() {
  return (
    <>
      <PageHeader
        title="Sustainability and the Wonɔ initiative"
        intro="Ocean literacy for coastal schools across Ghana."
        crumbs={[{ label: "Sustainability" }]}
        image="/images/csr-handover.jpg"
        imageAlt="TSK staff handing over learning materials to a coastal school through the Wonɔ initiative"
      />

      <section className="py-20 lg:py-24">
        <Container>
          <SectionHeading
            kicker="Programmes"
            title="How Wonɔ reaches students"
            intro="Helping young people become informed, engaged ocean stewards."
          />
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {PROGRAMMES.map(({ title, copy }, i) => (
              <div key={title} className="border-t-2 border-navy pt-6">
                <p className="text-sm font-semibold text-orange-ink mb-2">0{i + 1}</p>
                <h3 className="text-xl font-semibold text-navy mb-2">{title}</h3>
                <p className="text-slate">{copy}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-24 bg-mist">
        <Container className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <SectionHeading kicker="Outcomes" title="What students gain" />
          <BulletList items={WHAT_STUDENTS_GAIN} className="text-lg" />
        </Container>
      </section>

      <ContactBand
        title="Partner with us"
        text="Help build sustainable futures in coastal communities."
        cta="Get in touch"
      />
    </>
  );
}
