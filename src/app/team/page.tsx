import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { Container, PageHeader, ContactBand } from "@/components/ui";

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
    title: "Chief Executive Officer",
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
      <PageHeader
        title="Leadership"
        intro="The people responsible for TSK's operations, client relationships and service quality."
        crumbs={[{ label: "About us", href: "/about" }, { label: "Leadership" }]}
      />

      <section className="py-20 lg:py-24">
        <Container>
          <ul className="grid gap-6 md:grid-cols-3">
            {LEADERSHIP.map((p) => (
              <li key={p.name} className="border border-line flex flex-col">
                <div className="p-8 flex-1">
                  <h2 className="text-2xl font-semibold text-navy">{p.name}</h2>
                  <p className="mt-1 text-slate">{p.title}</p>
                </div>
                <div className="border-t border-line p-8 space-y-2.5 text-[15px]">
                  <a
                    href={`tel:${p.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-3 text-ink hover:text-navy hover:underline underline-offset-4"
                  >
                    <Phone size={16} className="text-slate shrink-0" aria-hidden="true" />
                    {p.phone}
                  </a>
                  <a
                    href={`mailto:${p.email}`}
                    className="flex items-center gap-3 text-ink hover:text-navy hover:underline underline-offset-4 break-all"
                  >
                    <Mail size={16} className="text-slate shrink-0" aria-hidden="true" />
                    {p.email}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ContactBand
        title="Prefer to speak to our general desk?"
        text="Our operations desk is staffed around the clock and will put you in touch with the right person."
        cta="Contact us"
      />
    </>
  );
}
