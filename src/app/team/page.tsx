import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "Meet the leadership team at TSK Services Limited — Lawrence Dogli (Managing Director), Enoch Olua Kabutey (CEO) and Jonas Agyemang Larbi (Operations Co-ordinator, Inspections).",
};

const LEADERSHIP = [
  {
    name: "Lawrence Dogli",
    title: "Managing Director",
    phone: "+233 596 143 779",
    email: "lawrence@tskservices.org.gh",
  },
  {
    name: "Enoch Olua Kabutey",
    title: "CEO",
    phone: "+233 247 487 438",
    email: "kabutey@tskservices.org.gh",
  },
  {
    name: "Jonas Agyemang Larbi",
    title: "Operations Co-ordinator, Inspections",
    phone: "+233 540 721 283",
    email: "jonas.larbi@tskservices.org.gh",
  },
];

export default function TeamPage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10 py-16 sm:py-20">
          <p className="font-display uppercase tracking-[0.25em] text-orange font-semibold text-sm mb-3">
            Leadership
          </p>
          <h1 className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-tight">
            The people behind TSK
          </h1>
        </div>
      </section>

      <section className="py-20 bg-paper">
        <div className="mx-auto max-w-5xl px-6 xl:px-10 space-y-8">
          {LEADERSHIP.map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <div
                className={`flex flex-col sm:flex-row items-stretch gap-0 ${
                  i % 2 === 1 ? "sm:flex-row-reverse" : ""
                }`}
              >
                <div className="clip-chevron bg-navy text-white flex items-center justify-center w-full sm:w-56 py-10 sm:py-0 shrink-0">
                  <span className="font-display font-extrabold text-5xl">
                    {p.name
                      .split(" ")
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                </div>
                <div className="flex-1 border border-navy/15 p-8 sm:p-10 -mt-3 sm:mt-0 sm:-ml-10 sm:pl-16 bg-paper">
                  <h2 className="font-display font-bold text-3xl text-navy mb-1">
                    {p.name}
                  </h2>
                  <p className="text-orange-ink font-display uppercase text-sm font-semibold tracking-wide mb-5">
                    {p.title}
                  </p>
                  <div className="flex flex-wrap gap-x-8 gap-y-2">
                    <a
                      href={`tel:${p.phone.replace(/\s/g, "")}`}
                      className="flex items-center gap-2.5 text-ink/70 hover:text-navy transition-colors"
                    >
                      <Phone size={16} className="text-orange-ink shrink-0" />
                      {p.phone}
                    </a>
                    <a
                      href={`mailto:${p.email}`}
                      className="flex items-center gap-2.5 text-ink/70 hover:text-navy transition-colors"
                    >
                      <Mail size={16} className="text-orange-ink shrink-0" />
                      {p.email}
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-mist border-t border-navy/10">
        <Reveal className="mx-auto max-w-[1600px] px-6 xl:px-10 py-16 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-navy max-w-xl leading-tight">
            Want to speak with someone on our team directly?
          </h2>
          <Link
            href="/contact"
            className="clip-chevron inline-flex items-center gap-2 bg-navy text-white font-display font-bold uppercase tracking-wide px-8 py-4 hover:bg-navy-deep transition-colors whitespace-nowrap"
          >
            Contact Us <ArrowRight size={18} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
