import Image from "next/image";
import Link from "next/link";

const COLUMNS = [
  {
    title: "Services",
    links: [
      { href: "/services/supply", label: "Marine & industrial supply" },
      { href: "/services/shipping", label: "Shipping & logistics" },
      { href: "/services/inspection", label: "Cargo & ship inspection" },
      { href: "/services", label: "All services" },
    ],
  },
  {
    title: "Industries",
    links: [
      { href: "/industries", label: "Maritime" },
      { href: "/industries", label: "Oil & gas" },
      { href: "/industries", label: "Mining" },
      { href: "/industries", label: "All industries" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/team", label: "Leadership" },
      { href: "/csr", label: "Sustainability & Wonɔ" },
      { href: "/why-tsk", label: "Why TSK" },
      { href: "/faq", label: "FAQ" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white/75 text-sm">
      <div className="mx-auto max-w-[1280px] px-6 pt-16 pb-12 grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Image
            src="/images/logo-white.png"
            alt="TSK Services Limited"
            width={765}
            height={260}
            className="h-10 w-auto mb-6"
          />
          <address className="not-italic leading-relaxed">
            TSK Services Limited
            <br />
            6th Floor, B Wing, TDC Towers
            <br />
            Tema Community 2, Ghana
          </address>
          <dl className="mt-5 space-y-1.5">
            <div className="flex gap-3">
              <dt className="text-white/50 w-12">Tel</dt>
              <dd className="flex flex-col">
                <a href="tel:+233247487438" className="hover:text-white">+233 24 748 7438</a>
                <a href="tel:+233596143779" className="hover:text-white">+233 59 614 3779</a>
              </dd>
            </div>
            <div className="flex gap-3">
              <dt className="text-white/50 w-12">Email</dt>
              <dd>
                <a href="mailto:info@tskservices.org.gh" className="hover:text-white">
                  info@tskservices.org.gh
                </a>
              </dd>
            </div>
          </dl>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h2 className="text-white font-semibold mb-4">{col.title}</h2>
            <ul className="space-y-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="hover:text-white hover:underline underline-offset-4">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1280px] px-6 py-6 flex flex-col md:flex-row md:items-center justify-between gap-3 text-[13px] text-white/50">
          <p>
            &copy; 2026 TSK Services Limited. Registered member of
            the Ghana Ship Suppliers Association.
          </p>
          <nav aria-label="Legal" className="flex gap-5">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/cookies" className="hover:text-white">Cookies</Link>
            <Link href="/disclaimer" className="hover:text-white">Disclaimer</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
