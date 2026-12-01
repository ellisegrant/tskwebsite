import type { Metadata } from "next";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How TSK Services Limited collects, uses and protects personal information shared through tskservices.org.gh.",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10 py-16 sm:py-20">
          <p className="font-display uppercase tracking-[0.2em] text-orange font-semibold text-sm mb-3">
            Legal
          </p>
          <h1 className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-tight">
            Privacy Policy
          </h1>
          <p className="mt-4 text-white/60 text-sm">Last updated: 25 November 2026</p>
        </div>
      </section>

      <section className="py-20 bg-paper">
        <Reveal className="mx-auto max-w-3xl px-6 xl:px-10 space-y-10 text-ink/80 leading-relaxed">
          <div>
            <h2 className="font-display font-bold uppercase text-2xl text-navy mb-3">
              1. Who we are
            </h2>
            <p>
              This Privacy Policy applies to tskservices.org.gh (the
              &quot;Site&quot;), operated by TSK Services Limited
              (&quot;TSK&quot;, &quot;we&quot;, &quot;us&quot;), 6th Floor, B
              Wing, TDC Towers, Tema Community 2, Ghana. It explains what
              personal information we collect through the Site, how we use
              it, and the choices you have.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold uppercase text-2xl text-navy mb-3">
              2. Information we collect
            </h2>
            <p className="mb-3">
              The Site does not require you to create an account and does not
              process payments. We collect personal information only when
              you choose to provide it, specifically:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-navy">Contact form:</strong> our
                Contact page form opens a pre-filled message in your own
                email application. We do not receive or store anything you
                type into that form unless you actually send the resulting
                email &mdash; at which point it is handled as ordinary
                business email, described below.
              </li>
              <li>
                <strong className="text-navy">Direct contact:</strong> if you
                email, call, or otherwise contact us directly, we keep that
                correspondence (name, contact details, and the content of
                your message) in order to respond and, where relevant, to
                provide the services you have requested.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display font-bold uppercase text-2xl text-navy mb-3">
              3. How we use your information
            </h2>
            <p>
              We use the information you send us to respond to enquiries,
              prepare quotations, arrange and deliver supply, shipping or
              inspection services, and meet our legal and accounting
              obligations. We do not sell your personal information, and we
              do not use it for unrelated marketing without your consent.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold uppercase text-2xl text-navy mb-3">
              4. Third-party services
            </h2>
            <p>
              Our Contact page embeds a Google Map to show our office
              location. Loading that map may allow Google to process
              technical data (such as your IP address) under Google&apos;s
              own privacy policy, independent of us. The Site is hosted on
              Vercel&apos;s infrastructure, which processes standard technical
              request data (such as IP address and browser type) to serve the
              Site reliably and securely.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold uppercase text-2xl text-navy mb-3">
              5. Data retention
            </h2>
            <p>
              We keep business correspondence and records for as long as
              reasonably necessary to deliver the services discussed, meet
              legal and tax obligations, and resolve any disputes, after
              which it is deleted or anonymised.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold uppercase text-2xl text-navy mb-3">
              6. Your rights
            </h2>
            <p>
              Under Ghana&apos;s Data Protection Act, 2012 (Act 843), you may
              ask us what personal information we hold about you, request a
              copy of it, ask us to correct or delete it, or object to how we
              use it. To make a request, email{" "}
              <a
                href="mailto:info@tskservices.org.gh"
                className="text-orange-ink font-semibold hover:text-navy"
              >
                info@tskservices.org.gh
              </a>
              . We will respond within a reasonable time.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold uppercase text-2xl text-navy mb-3">
              7. Changes to this policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time to reflect
              changes to the Site or our practices. The &quot;Last
              updated&quot; date above shows when it was last revised.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold uppercase text-2xl text-navy mb-3">
              8. Contact us
            </h2>
            <p>
              Questions about this policy can be sent to{" "}
              <a
                href="mailto:info@tskservices.org.gh"
                className="text-orange-ink font-semibold hover:text-navy"
              >
                info@tskservices.org.gh
              </a>{" "}
              or +233 24 748 7438.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
