import type { Metadata } from "next";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Terms governing the use of information published on tskservices.org.gh by TSK Services Limited.",
};

export default function DisclaimerPage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10 py-16 sm:py-20">
          <p className="font-display uppercase tracking-[0.2em] text-orange font-semibold text-sm mb-3">
            Legal
          </p>
          <h1 className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-tight">
            Disclaimer
          </h1>
          <p className="mt-4 text-white/60 text-sm">Last updated: 25 November 2026</p>
        </div>
      </section>

      <section className="py-20 bg-paper">
        <Reveal className="mx-auto max-w-3xl px-6 xl:px-10 space-y-10 text-ink/80 leading-relaxed">
          <div>
            <h2 className="font-display font-bold uppercase text-2xl text-navy mb-3">
              1. General information only
            </h2>
            <p>
              The content on tskservices.org.gh is provided by TSK Services
              Limited for general information about our supply, shipping and
              inspection services. It is not a binding offer, quotation, or
              guarantee of availability, pricing, or delivery timelines.
              Specific terms for any job are agreed directly with you through
              our quotation and contracting process.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold uppercase text-2xl text-navy mb-3">
              2. Accuracy of information
            </h2>
            <p>
              We take reasonable care to keep the information on this Site
              accurate and up to date, but we make no warranty, express or
              implied, that it is complete, current, or error-free. Service
              descriptions, industries served, and certifications are
              presented in good faith and may change over time.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold uppercase text-2xl text-navy mb-3">
              3. No professional advice
            </h2>
            <p>
              Nothing on this Site constitutes legal, financial, or technical
              advice. Decisions about your specific supply, shipping, or
              inspection needs should be made in direct consultation with our
              team, who can account for your particular circumstances.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold uppercase text-2xl text-navy mb-3">
              4. External links
            </h2>
            <p>
              Where this Site links to or embeds third-party content (for
              example, the Google Map on our Contact page), we are not
              responsible for the content, accuracy, or privacy practices of
              those external services.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold uppercase text-2xl text-navy mb-3">
              5. Limitation of liability
            </h2>
            <p>
              To the fullest extent permitted by Ghanaian law, TSK Services
              Limited is not liable for any loss or damage arising from your
              use of, or reliance on, information published on this Site.
              This does not limit any liability we cannot lawfully exclude.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold uppercase text-2xl text-navy mb-3">
              6. Governing law
            </h2>
            <p>
              This Disclaimer is governed by the laws of the Republic of
              Ghana.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold uppercase text-2xl text-navy mb-3">
              7. Contact us
            </h2>
            <p>
              Questions about this Disclaimer can be sent to{" "}
              <a
                href="mailto:info@tskservices.org.gh"
                className="text-orange-ink font-semibold hover:text-navy"
              >
                info@tskservices.org.gh
              </a>
              .
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
