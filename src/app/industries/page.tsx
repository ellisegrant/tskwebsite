import type { Metadata } from "next";
import { Container, PageHeader, ContactBand } from "@/components/ui";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "TSK Services Limited supports the maritime, oil & gas, mining, construction, manufacturing, hospitality, education, healthcare and government sectors across Ghana and West Africa.",
};

const INDUSTRIES = [
  {
    title: "Maritime",
    copy: "Vessel supply, bunkering, marine spares and port logistics for shipowners, charterers and agents operating along the West African coast.",
  },
  {
    title: "Oil and gas",
    copy: "Sourcing and delivery of offshore equipment, PPE and rig supplies, backed by cargo and ship inspection.",
  },
  {
    title: "Mining",
    copy: "Industrial consumables, tools and machinery delivered to mine sites, supported by a dependable land freight network.",
  },
  {
    title: "Construction",
    copy: "Port-to-site haulage and sourcing of materials, fasteners and site equipment, matched to your project timeline.",
  },
  {
    title: "Manufacturing",
    copy: "Supply of raw materials, components and industrial consumables to keep production lines running.",
  },
  {
    title: "Hospitality",
    copy: "Provisions, dry stores and consumable supplies sourced and delivered for hotels and catering operations.",
  },
  {
    title: "Education",
    copy: "Supply and logistics support for institutions, alongside our Wonɔ ocean literacy programme for schools.",
  },
  {
    title: "Healthcare",
    copy: "Sourcing and delivery of supplies and equipment to keep healthcare facilities stocked and operational.",
  },
  {
    title: "Government and public sector",
    copy: "Procurement, logistics and inspection support for public sector projects and programmes.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        title="Industries we serve"
        intro="We work to the operational, safety and regulatory requirements of each sector, from offshore operations to public sector programmes."
        crumbs={[{ label: "Industries" }]}
      />

      <section className="py-20 lg:py-24">
        <Container>
          <div className="grid gap-px bg-line border border-line sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map(({ title, copy }) => (
              <div
                key={title}
                id={title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                className="bg-paper p-8 scroll-mt-40"
              >
                <h2 className="text-xl font-semibold text-navy mb-3">{title}</h2>
                <p className="text-slate leading-relaxed">{copy}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ContactBand
        title="Working in a sector not listed here?"
        text="Our supply, freight and inspection capabilities apply across many industries. Tell us about your requirements."
        cta="Contact us"
      />
    </>
  );
}
