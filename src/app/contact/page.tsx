import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with TSK Services Limited — 6th Floor, B Wing, TDC Towers, Tema Community 2, Ghana. Open 24 hours a day, 365 days a year.",
};

const DETAILS = [
  {
    label: "Telephone",
    value: (
      <>
        <a href="tel:+233247487438" className="block hover:text-navy hover:underline underline-offset-4">
          +233 24 748 7438
        </a>
        <a href="tel:+233596143779" className="block hover:text-navy hover:underline underline-offset-4">
          +233 59 614 3779
        </a>
      </>
    ),
  },
  {
    label: "Email",
    value: (
      <a href="mailto:info@tskservices.org.gh" className="hover:text-navy hover:underline underline-offset-4">
        info@tskservices.org.gh
      </a>
    ),
  },
  {
    label: "Office",
    value: (
      <address className="not-italic">
        6th Floor, B Wing, TDC Towers
        <br />
        Tema Community 2, Ghana
      </address>
    ),
  },
  { label: "Hours", value: "Operations desk open 24 hours a day, 365 days a year" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact us"
        intro="For quotations, operational requests or general enquiries, contact our operations desk or send us a message."
        crumbs={[{ label: "Contact" }]}
      />

      <section className="py-20 lg:py-24">
        <Container className="grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <h2 className="text-2xl font-semibold text-navy mb-6">Contact details</h2>
            <dl className="border-t border-line">
              {DETAILS.map((d) => (
                <div key={d.label} className="grid grid-cols-[110px_1fr] gap-4 py-5 border-b border-line">
                  <dt className="text-sm font-semibold text-slate pt-0.5">{d.label}</dt>
                  <dd className="text-ink">{d.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 aspect-[4/3] w-full border border-line overflow-hidden">
              <iframe
                title="TSK Services Limited location — TDC Towers, Tema"
                src="https://www.google.com/maps?q=TDC+Towers+Tema+Community+2+Ghana&output=embed"
                className="w-full h-full"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="bg-mist border border-line p-8 sm:p-10 self-start">
            <h2 className="text-2xl font-semibold text-navy">Send us a message</h2>
            <p className="mt-2 mb-8 text-slate">
              Complete the form and it will open a pre-filled email to our team.
            </p>
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
