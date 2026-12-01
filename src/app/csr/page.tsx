import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Corporate Social Responsibility",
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
    n: "01",
    title: "Ocean Day",
    copy: "An interactive day for students, families and anyone curious about the ocean. Through hands-on games, experiments, creative projects and industry exhibits, students explore ocean careers, the ocean economy and sustainable ways to protect marine resources.",
  },
  {
    n: "02",
    title: "Maritime Career Mini-Classes",
    copy: "Short, practical classes in marine biology and conservation, oceanography, seamanship and fisheries management. Students also visit organisations, facilities and ships, and meet industry professionals.",
  },
  {
    n: "03",
    title: "Maritime Clubs",
    copy: "A space for students to build skills, leadership and friendships through model boat-building and sailing, maritime history research, marine science experiments, nautical arts and crafts, and team challenges.",
  },
];

export default function CsrPage() {
  return (
    <>
      <section className="relative min-h-[460px] text-white overflow-hidden flex items-end">
        <Image
          src="/images/csr-handover.jpg"
          alt="TSK Services team delivering learning materials to a coastal school community"
          fill
          priority
          className="object-cover duotone-photo"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-navy/20" />
        <div className="absolute left-6 xl:left-10 bottom-0 hidden sm:flex flex-col gap-2 z-10 opacity-90">
          <span className="clip-chevron w-16 h-6 bg-orange" />
          <span className="clip-chevron w-16 h-6 bg-white/30" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1600px] w-full px-6 xl:px-10 py-16">
          <p className="font-display uppercase tracking-[0.25em] text-orange font-semibold text-sm mb-4">
            Corporate Social Responsibility
          </p>
          <h1 className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-tight">
            The Wonɔ Initiative: Uplifting Communities
          </h1>
        </div>
      </section>

      <section className="py-20 bg-paper">
        <Reveal className="mx-auto max-w-4xl px-6 xl:px-10 text-center">
          <p className="text-ink/70 text-lg sm:text-xl leading-relaxed">
            Our commitment to service and reliability at sea extends ashore
            to the people and communities that make our work possible.
            Through sustained investment in education, healthcare and
            economic empowerment, we are working to improve livelihoods in
            coastal communities, with measurable, lasting impact.
          </p>
          <p className="text-ink/70 text-lg sm:text-xl leading-relaxed mt-6">
            <strong className="text-navy">Wonɔ</strong> is our flagship ocean
            literacy programme for basic and second-cycle school students. It
            equips young people with the knowledge and tools to become
            informed and engaged ocean stewards, and supports quality
            teaching and learning in coastal communities across Ghana.
          </p>
        </Reveal>
      </section>

      <section className="py-20 bg-mist border-y border-navy/10">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10">
          <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-navy mb-10 text-center">
            What Students Gain
          </h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {WHAT_STUDENTS_GAIN.map((item, i) => (
              <Reveal key={item} delay={i * 70} className="h-full">
                <li className="relative bg-paper border border-navy/10 p-6 pt-10 h-full overflow-hidden">
                  <span className="clip-chevron absolute -top-2 -left-2 w-14 h-10 bg-orange text-navy font-display font-extrabold text-sm flex items-end justify-end pr-2 pb-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm text-ink/70 leading-relaxed">{item}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 bg-paper">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10">
          <Reveal>
            <p className="font-display uppercase tracking-[0.25em] text-orange-ink font-semibold text-sm mb-3">
              Our Programmes
            </p>
            <h2 className="font-display font-extrabold uppercase text-4xl text-navy mb-14 leading-tight">
              How Wonɔ reaches students
            </h2>
          </Reveal>
          <div className="border-t border-navy/15">
            {PROGRAMMES.map(({ n, title, copy }, i) => (
              <Reveal key={n} delay={i * 90}>
                <div className="grid sm:grid-cols-[90px_1fr] gap-6 sm:gap-10 py-10 border-b border-navy/15 items-start">
                  <span className="clip-chevron bg-navy text-white font-display font-extrabold text-2xl flex items-center justify-center w-20 h-16">
                    {n}
                  </span>
                  <div className="grid lg:grid-cols-[320px_1fr] gap-3 lg:gap-10">
                    <h3 className="font-display font-bold uppercase text-2xl text-navy">
                      {title}
                    </h3>
                    <p className="text-ink/70 leading-relaxed max-w-2xl">
                      {copy}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy text-white">
        <Reveal className="mx-auto max-w-[1600px] px-6 xl:px-10 py-16 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div>
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl max-w-xl leading-tight mb-3">
              Partner With Us
            </h2>
            <p className="text-white/70 max-w-xl">
              We welcome organisations that want to help build sustainable
              futures in vulnerable communities.
            </p>
          </div>
          <Link
            href="/contact"
            className="clip-chevron inline-flex items-center gap-2 bg-orange text-navy font-display font-bold uppercase tracking-wide px-8 py-4 hover:bg-white transition-colors whitespace-nowrap"
          >
            Get In Touch <ArrowRight size={18} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
