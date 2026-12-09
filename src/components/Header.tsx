"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Menu, X, Phone, Mail, Clock, ChevronDown } from "lucide-react";

const SERVICE_LINKS = [
  {
    href: "/services/supply",
    label: "Marine & industrial supply",
    desc: "Fuels, provisions, PPE, tools and spares to vessels, rigs and sites",
  },
  {
    href: "/services/shipping",
    label: "Shipping & logistics",
    desc: "Sea, air and land freight with customs support",
  },
  {
    href: "/services/inspection",
    label: "Cargo & ship inspection",
    desc: "Independent surveys with clear written reports",
  },
];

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
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const openedByHover = useRef(false);

  // Close the Services menu on an outside click or on navigation.
  useEffect(() => {
    if (!servicesOpen) return;
    function onDown(e: PointerEvent) {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOpen(false);
    }
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [servicesOpen]);

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setServicesOpen(false);
  }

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
              const linkClass = `flex items-center text-[15px] font-medium border-b-2 -mb-px transition-colors ${
                active
                  ? "text-navy border-orange"
                  : "text-ink/80 border-transparent hover:text-navy hover:border-navy/30"
              }`;

              if (link.href !== "/services") {
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={linkClass}
                  >
                    {link.label}
                  </Link>
                );
              }

              return (
                <div
                  key={link.href}
                  ref={servicesRef}
                  className="relative flex items-stretch"
                  onMouseEnter={() => {
                    openedByHover.current = true;
                    setServicesOpen(true);
                  }}
                  onMouseLeave={() => {
                    openedByHover.current = false;
                    setServicesOpen(false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape" && servicesOpen) {
                      setServicesOpen(false);
                      servicesRef.current?.querySelector("button")?.focus();
                    }
                  }}
                >
                  <Link href={link.href} aria-current={active ? "page" : undefined} className={linkClass}>
                    {link.label}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls="services-menu"
                    aria-label="Show services"
                    onClick={() => {
                      // A mouse click arrives just after hover has opened the
                      // menu; keep it open instead of toggling it shut.
                      if (openedByHover.current) {
                        openedByHover.current = false;
                        setServicesOpen(true);
                      } else {
                        setServicesOpen((v) => !v);
                      }
                    }}
                    className="flex items-center pl-1 text-ink/60 hover:text-navy"
                  >
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    id="services-menu"
                    data-open={servicesOpen}
                    className="curtain absolute left-[-1.5rem] top-full w-[380px] bg-paper border border-line border-t-2 border-t-navy shadow-[0_12px_32px_rgba(10,15,31,0.12)] py-3"
                  >
                    <ul>
                      {SERVICE_LINKS.map((s, i) => (
                        <li key={s.href} className="curtain-item" style={{ "--i": i } as CSSProperties}>
                          <Link
                            href={s.href}
                            aria-current={pathname === s.href ? "page" : undefined}
                            className="block px-6 py-3 hover:bg-mist"
                          >
                            <span className="block font-medium text-navy">{s.label}</span>
                            <span className="block mt-0.5 text-sm text-slate">{s.desc}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div
                      className="curtain-item mx-6 mt-2 pt-3 border-t border-line"
                      style={{ "--i": SERVICE_LINKS.length } as CSSProperties}
                    >
                      <Link href="/services" className="text-sm font-medium text-navy hover:underline underline-offset-4">
                        All services overview
                      </Link>
                    </div>
                  </div>
                </div>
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
      <div id="mobile-nav" data-open={open} className="curtain-flow lg:hidden">
        <div>
        <nav
          className="flex flex-col px-6 py-2 border-b border-line bg-paper max-h-[calc(100dvh-76px)] overflow-y-auto"
          aria-label="Mobile"
        >
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="curtain-item py-3.5 text-base font-medium border-b border-line text-ink"
          >
            Home
          </Link>
          {NAV_LINKS.map((link, i) => {
            const active = isActive(pathname, link.href);
            const isServices = link.href === "/services";
            return (
              <div
                key={link.href}
                className="curtain-item border-b border-line"
                style={{ "--i": i + 1 } as CSSProperties}
              >
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={`block py-3.5 text-base font-medium ${active ? "text-navy" : "text-ink"}`}
                >
                  {link.label}
                </Link>
                {isServices && (
                  <ul className="pb-3 pl-4 border-l-2 border-line ml-1 mb-3 space-y-1">
                    {SERVICE_LINKS.map((s) => (
                      <li key={s.href}>
                        <Link
                          href={s.href}
                          onClick={() => setOpen(false)}
                          aria-current={pathname === s.href ? "page" : undefined}
                          className={`block py-1.5 text-[15px] ${pathname === s.href ? "text-navy font-medium" : "text-slate"}`}
                        >
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
          <div
            className="curtain-item py-4 flex flex-col gap-2.5 text-sm text-slate"
            style={{ "--i": NAV_LINKS.length + 1 } as CSSProperties}
          >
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
            className="curtain-item mb-4 inline-flex items-center justify-center bg-navy text-white font-medium px-6 py-3 rounded-sm"
            style={{ "--i": NAV_LINKS.length + 2 } as CSSProperties}
          >
            Request a quote
          </Link>
        </nav>
        </div>
      </div>
    </header>
  );
}
