"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/why-tsk", label: "Why TSK" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-navy/75 backdrop-blur-xl border-b border-white/10 supports-[backdrop-filter]:bg-navy/60">
      <div className="mx-auto max-w-[1600px] px-6 xl:px-10">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 shrink-0" onClick={() => setOpen(false)}>
            <Image
              src="/images/logo-white.png"
              alt="TSK Services Limited"
              width={150}
              height={40}
              className="h-8 w-auto sm:h-9"
              priority
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href + "/"));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-sm font-semibold uppercase tracking-wide transition-colors ${
                    active ? "text-orange" : "text-white/85 hover:text-white active:text-orange"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="clip-chevron inline-flex items-center gap-2 bg-orange text-navy font-display font-bold uppercase tracking-wide text-sm px-7 py-2.5 hover:bg-white transition-colors"
            >
              Get A Quote
            </Link>
          </div>

          <button
            className="lg:hidden p-2 text-white active:text-orange"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Kept mounted (not conditionally rendered) so aria-controls always
          resolves to a real element, per the WAI-ARIA disclosure pattern. */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="lg:hidden border-t border-white/10 bg-navy/95 backdrop-blur-xl"
      >
          <nav className="flex flex-col px-6 py-4">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="py-3 font-display text-base font-bold uppercase tracking-wide border-b border-white/10 text-white"
            >
              Home
            </Link>
            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href + "/"));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`py-3 font-display text-base font-bold uppercase tracking-wide border-b border-white/10 last:border-0 ${
                    active ? "text-orange" : "text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-2 text-sm text-white/70">
              <a href="tel:+233247487438" className="flex items-center gap-2">
                <Phone size={14} /> +233 24 748 7438
              </a>
              <a href="mailto:info@tskservices.org.gh" className="flex items-center gap-2">
                <Mail size={14} /> info@tskservices.org.gh
              </a>
            </div>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="clip-chevron mt-4 inline-flex items-center justify-center bg-orange text-navy font-display font-bold uppercase tracking-wide text-sm px-6 py-3"
            >
              Get A Quote
            </Link>
          </nav>
      </div>
    </header>
  );
}
