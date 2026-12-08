"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Phone, Mail, Clock } from "lucide-react";

const NAV_LINKS = [
  { href: "/about", label: "About us" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/why-tsk", label: "Why TSK" },
  { href: "/csr", label: "Sustainability" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + "/");
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-paper">
      {/* Utility bar */}
      <div className="hidden md:block bg-navy-deep text-white/80 text-[13px]">
        <div className="mx-auto max-w-[1280px] px-6 h-9 flex items-center justify-between">
          <p className="flex items-center gap-2">
            <Clock size={13} aria-hidden="true" />
            Operations desk open 24 hours a day, 365 days a year
          </p>
          <div className="flex items-center gap-6">
            <a href="tel:+233247487438" className="flex items-center gap-2 hover:text-white">
              <Phone size={13} aria-hidden="true" /> +233 24 748 7438
            </a>
            <a href="mailto:info@tskservices.org.gh" className="flex items-center gap-2 hover:text-white">
              <Mail size={13} aria-hidden="true" /> info@tskservices.org.gh
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-line">
        <div className="mx-auto max-w-[1280px] px-6 h-[76px] flex items-center justify-between gap-8">
          <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
            <Image
              src="/images/logo-navy.png"
              alt="TSK Services Limited"
              width={765}
              height={260}
              className="h-10 w-auto"
              priority
            />
          </Link>

          <nav className="hidden lg:flex items-stretch h-full gap-8" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center text-[15px] font-medium border-b-2 -mb-px transition-colors ${
                    active
                      ? "text-navy border-orange"
                      : "text-ink/80 border-transparent hover:text-navy hover:border-navy/30"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/contact"
            className="hidden lg:inline-flex items-center bg-navy text-white text-[15px] font-medium px-5 py-2.5 rounded-sm hover:bg-navy-deep transition-colors"
          >
            Request a quote
          </Link>

          <button
            className="lg:hidden p-2 -mr-2 text-navy"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Kept mounted so aria-controls always resolves to a real element. */}
      <div id="mobile-nav" hidden={!open} className="lg:hidden border-b border-line bg-paper">
        <nav className="flex flex-col px-6 py-2" aria-label="Mobile">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="py-3.5 text-base font-medium border-b border-line text-ink"
          >
            Home
          </Link>
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`py-3.5 text-base font-medium border-b border-line ${
                  active ? "text-navy" : "text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="py-4 flex flex-col gap-2.5 text-sm text-slate">
            <a href="tel:+233247487438" className="flex items-center gap-2">
              <Phone size={14} aria-hidden="true" /> +233 24 748 7438
            </a>
            <a href="mailto:info@tskservices.org.gh" className="flex items-center gap-2">
              <Mail size={14} aria-hidden="true" /> info@tskservices.org.gh
            </a>
          </div>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mb-4 inline-flex items-center justify-center bg-navy text-white font-medium px-6 py-3 rounded-sm"
          >
            Request a quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
