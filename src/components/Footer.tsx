import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Phone, Mail, MapPin, ArrowUp } from "lucide-react";

const SERVICE_LINKS = [
  { href: "/services/supply", label: "Supply" },
  { href: "/services/shipping", label: "Shipping & Logistics" },
  { href: "/services/inspection", label: "Inspection Services" },
  { href: "/services", label: "All Services" },
];

const INDUSTRY_LINKS = [
  { href: "/industries", label: "Maritime" },
  { href: "/industries", label: "Oil & Gas" },
  { href: "/industries", label: "Mining" },
  { href: "/industries", label: "All Industries" },
];

const COMPANY_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/team", label: "Leadership" },
  { href: "/csr", label: "Wonɔ / CSR" },
  { href: "/why-tsk", label: "Why TSK" },
  { href: "/faq", label: "FAQ" },
];

function FooterLinkList({
  links,
}: {
  links: { href: string; label: string }[];
}) {
  return (
    <ul className="space-y-2.5">
      {links.map((l) => (
        <li key={l.label}>
          <Link
            href={l.href}
            className="group flex items-center gap-1.5 text-white/70 hover:text-orange text-sm transition-colors"
          >
            <ChevronRight
              size={14}
              className="text-orange/70 group-hover:translate-x-0.5 transition-transform shrink-0"
            />
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="relative">
      {/* Pre-footer CTA strip */}
      <div className="bg-mist border-t border-navy/10">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10 py-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <p className="font-display font-extrabold uppercase text-xl sm:text-2xl text-navy">
            Need supply, shipping or inspection sorted? Let&apos;s talk.
          </p>
          <Link
            href="/contact"
            className="clip-chevron shrink-0 inline-flex items-center gap-2 bg-navy text-white font-display font-bold uppercase tracking-wide px-7 py-3.5 hover:bg-navy-deep transition-colors"
          >
            Get In Touch <ChevronRight size={18} />
          </Link>
        </div>
      </div>

      <div className="bg-navy text-white">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10 py-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          {/* Brand + HQ */}
          <div>
            <Image
              src="/images/logo-white.png"
              alt="TSK Services Limited"
              width={180}
              height={48}
              className="h-10 w-auto mb-4"
            />
            <p className="font-display uppercase tracking-wider text-orange text-sm font-semibold mb-4">
              From Sea to Site, One Partner.
            </p>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-orange shrink-0 mt-0.5" />
                <span>6th Floor, B Wing, TDC Towers, Tema Community 2, Ghana</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone size={16} className="text-orange shrink-0 mt-0.5" />
                <span>
                  +233 24 748 7438
                  <br />
                  +233 59 614 3779
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={16} className="text-orange shrink-0 mt-0.5" />
                <a href="mailto:info@tskservices.org.gh" className="hover:text-orange transition-colors">
                  info@tskservices.org.gh
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display uppercase tracking-wide font-bold text-sm mb-4 text-white/90">
              <Link href="/services" className="hover:text-orange transition-colors">
                Services
              </Link>
            </h3>
            <FooterLinkList links={SERVICE_LINKS} />
          </div>

          <div>
            <h3 className="font-display uppercase tracking-wide font-bold text-sm mb-4 text-white/90">
              <Link href="/industries" className="hover:text-orange transition-colors">
                Industries
              </Link>
            </h3>
            <FooterLinkList links={INDUSTRY_LINKS} />
          </div>

          <div>
            <h3 className="font-display uppercase tracking-wide font-bold text-sm mb-4 text-white/90">
              Company
            </h3>
            <FooterLinkList links={COMPANY_LINKS} />
          </div>
        </div>

        <div className="border-t border-white/15">
          <div className="mx-auto max-w-[1600px] px-6 xl:px-10 py-6 flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-white/50">
              <p>&copy; 2026 TSK Services Limited. All rights reserved.</p>
              <span className="hidden sm:inline">/</span>
              <Link href="/disclaimer" className="hover:text-orange transition-colors">
                Disclaimer
              </Link>
              <span>/</span>
              <Link href="/privacy" className="hover:text-orange transition-colors">
                Privacy Policy
              </Link>
              <span>/</span>
              <Link href="/cookies" className="hover:text-orange transition-colors">
                Cookie Policy
              </Link>
            </div>
            <p className="text-orange text-xs font-display uppercase tracking-wider font-semibold whitespace-nowrap">
              Open 24 hours a day, 365 days a year
            </p>
          </div>
        </div>
      </div>

      {/* Back to top */}
      <a
        href="#top"
        aria-label="Back to top"
        className="clip-flag-left hidden md:flex fixed right-0 bottom-24 z-40 items-center justify-center bg-navy text-white pl-4 pr-3 py-3 hover:bg-orange hover:text-navy transition-colors"
      >
        <ArrowUp size={18} />
      </a>
    </footer>
  );
}
