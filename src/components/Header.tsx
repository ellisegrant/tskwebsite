"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  FileText,
  Globe,
  CircleHelp,
  MessageSquare,
  UserRound,
} from "lucide-react";
import { MAIN_NAV, UTILITY_NAV, ACCOUNT_LINKS, type NavItem } from "@/data/navigation";

function matches(pathname: string, href: string) {
  const path = href.split("#")[0];
  return pathname === path || pathname.startsWith(path + "/");
}

function itemActive(pathname: string, item: NavItem) {
  if (item.href) return matches(pathname, item.href);
  return [...(item.children ?? []), ...(item.viewAll ? [item.viewAll] : [])].some((c) =>
    matches(pathname, c.href),
  );
}

const menuId = (label: string) => `menu-${label.toLowerCase().replace(/\W+/g, "-")}`;

export default function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const hoverOpened = useRef<string | null>(null);

  // Close desktop menus on an outside click.
  useEffect(() => {
    if (!openMenu) return;
    function onDown(e: PointerEvent) {
      if (!navRef.current?.contains(e.target as Node)) setOpenMenu(null);
    }
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [openMenu]);

  // Close everything after navigating to another page.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
  }

  function toggleFromClick(label: string) {
    // A mouse click arrives just after hover has opened the menu;
    // keep it open instead of toggling it shut.
    if (hoverOpened.current === label) {
      hoverOpened.current = null;
      setOpenMenu(label);
    } else {
      setOpenMenu((cur) => (cur === label ? null : label));
    }
  }

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-paper border-b border-line">
      {/* Row 1: logo + utility links */}
      <div className="mx-auto max-w-[1280px] px-6 h-[68px] flex items-center justify-between gap-6">
        <Link href="/" className="shrink-0" onClick={closeMobile}>
          <Image
            src="/images/logo-navy.png"
            alt="TSK Services Limited"
            width={765}
            height={260}
            className="h-10 w-auto"
            priority
          />
        </Link>

        <nav aria-label="Utility" className="hidden lg:flex items-center gap-7 text-[15px] text-ink">
          <Link
            href={UTILITY_NAV.quote.href}
            className="inline-flex items-center gap-2 border border-navy/70 text-navy rounded-sm px-3.5 py-1.5 hover:bg-mist transition-colors"
          >
            <FileText size={16} aria-hidden="true" />
            {UTILITY_NAV.quote.label}
          </Link>
          <span className="inline-flex items-center gap-2" title="Language: English">
            <Globe size={16} aria-hidden="true" className="text-slate" />
            EN
          </span>
          <Link href={UTILITY_NAV.support.href} className="inline-flex items-center gap-2 hover:text-navy hover:underline underline-offset-4">
            <CircleHelp size={16} aria-hidden="true" className="text-slate" />
            {UTILITY_NAV.support.label}
          </Link>
          <Link href={UTILITY_NAV.contact.href} className="inline-flex items-center gap-2 hover:text-navy hover:underline underline-offset-4">
            <MessageSquare size={16} aria-hidden="true" className="text-slate" />
            {UTILITY_NAV.contact.label}
          </Link>
        </nav>

        <button
          className="lg:hidden p-2 -mr-2 text-navy"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Row 2: main menu + account buttons (desktop) */}
      <div className="hidden lg:block">
        <div className="mx-auto max-w-[1280px] px-6 h-[54px] flex items-stretch justify-between gap-6">
          <nav
            ref={navRef}
            aria-label="Primary"
            className="flex items-stretch gap-7"
            onKeyDown={(e) => {
              if (e.key === "Escape" && openMenu) {
                const id = menuId(openMenu);
                setOpenMenu(null);
                document.querySelector<HTMLButtonElement>(`[aria-controls="${id}"]`)?.focus();
              }
            }}
          >
            {MAIN_NAV.map((item) => {
              const active = itemActive(pathname, item);
              const base = `flex items-center gap-1.5 text-[15px] border-b-2 -mb-px transition-colors ${
                active ? "text-navy font-medium border-orange" : "text-ink border-transparent hover:text-navy hover:border-navy/30"
              }`;

              if (!item.children) {
                return (
                  <Link
                    key={item.label}
                    href={item.href!}
                    aria-current={active ? "page" : undefined}
                    className={base}
                  >
                    {item.label}
                  </Link>
                );
              }

              const open = openMenu === item.label;
              const id = menuId(item.label);
              return (
                <div
                  key={item.label}
                  className="relative flex items-stretch"
                  onMouseEnter={() => {
                    hoverOpened.current = item.label;
                    setOpenMenu(item.label);
                  }}
                  onMouseLeave={() => {
                    hoverOpened.current = null;
                    setOpenMenu((cur) => (cur === item.label ? null : cur));
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={id}
                    onClick={() => toggleFromClick(item.label)}
                    className={base}
                  >
                    {item.label}
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={`text-slate transition-transform ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    id={id}
                    data-open={open}
                    className="curtain absolute left-[-1.25rem] top-full mt-px min-w-[320px] bg-paper border border-line border-t-2 border-t-navy shadow-[0_12px_32px_rgba(10,15,31,0.12)] py-3"
                  >
                    <ul>
                      {item.children.map((c, i) => (
                        <li key={c.href + c.label} className="curtain-item" style={{ "--i": i } as CSSProperties}>
                          <Link
                            href={c.href}
                            aria-current={pathname === c.href ? "page" : undefined}
                            className="block px-5 py-2.5 hover:bg-mist"
                          >
                            <span className="block text-[15px] font-medium text-navy">{c.label}</span>
                            {c.desc && <span className="block mt-0.5 text-sm text-slate">{c.desc}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    {item.viewAll && (
                      <div
                        className="curtain-item mx-5 mt-2 pt-3 border-t border-line"
                        style={{ "--i": item.children.length } as CSSProperties}
                      >
                        <Link
                          href={item.viewAll.href}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:underline underline-offset-4"
                        >
                          {item.viewAll.label} <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={ACCOUNT_LINKS.register.href}
              className="inline-flex items-center gap-2 border border-line text-ink text-[15px] px-4 py-2 rounded-sm hover:border-navy/50 hover:text-navy transition-colors"
            >
              <UserRound size={16} aria-hidden="true" />
              {ACCOUNT_LINKS.register.label}
            </Link>
            <Link
              href={ACCOUNT_LINKS.login.href}
              className="inline-flex items-center bg-navy text-white text-[15px] font-medium px-5 py-2 rounded-sm hover:bg-navy-deep transition-colors"
            >
              {ACCOUNT_LINKS.login.label}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile menu. Kept mounted so aria-controls always resolves. */}
      <div id="mobile-nav" data-open={mobileOpen} className="curtain-flow lg:hidden">
        <div>
          <nav
            aria-label="Mobile"
            className="border-t border-line bg-paper px-6 pb-6 max-h-[calc(100dvh-68px)] overflow-y-auto"
          >
            <ul>
              {MAIN_NAV.map((item, i) => {
                const style = { "--i": i } as CSSProperties;
                if (!item.children) {
                  return (
                    <li key={item.label} className="curtain-item border-b border-line" style={style}>
                      <Link href={item.href!} onClick={closeMobile} className="block py-3.5 text-base font-medium text-ink">
                        {item.label}
                      </Link>
                    </li>
                  );
                }
                const sectionOpen = mobileSection === item.label;
                const id = `m-${menuId(item.label)}`;
                return (
                  <li key={item.label} className="curtain-item border-b border-line" style={style}>
                    <button
                      type="button"
                      aria-expanded={sectionOpen}
                      aria-controls={id}
                      onClick={() => setMobileSection(sectionOpen ? null : item.label)}
                      className="w-full flex items-center justify-between py-3.5 text-base font-medium text-ink"
                    >
                      {item.label}
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className={`text-slate transition-transform ${sectionOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    <div id={id} data-open={sectionOpen} className="curtain-flow">
                      <div>
                        <ul className="pb-3 pl-4 ml-1 border-l-2 border-line">
                          {[...item.children, ...(item.viewAll ? [item.viewAll] : [])].map((c) => (
                            <li key={c.href + c.label}>
                              <Link
                                href={c.href}
                                onClick={closeMobile}
                                aria-current={pathname === c.href ? "page" : undefined}
                                className={`block py-2 text-[15px] ${pathname === c.href ? "text-navy font-medium" : "text-slate"}`}
                              >
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div
              className="curtain-item mt-5 grid grid-cols-2 gap-3"
              style={{ "--i": MAIN_NAV.length } as CSSProperties}
            >
              <Link
                href={ACCOUNT_LINKS.register.href}
                onClick={closeMobile}
                className="inline-flex items-center justify-center gap-2 border border-line text-ink py-2.5 rounded-sm"
              >
                <UserRound size={16} aria-hidden="true" />
                {ACCOUNT_LINKS.register.label}
              </Link>
              <Link
                href={ACCOUNT_LINKS.login.href}
                onClick={closeMobile}
                className="inline-flex items-center justify-center bg-navy text-white font-medium py-2.5 rounded-sm"
              >
                {ACCOUNT_LINKS.login.label}
              </Link>
            </div>

            <div
              className="curtain-item mt-5 flex flex-col gap-3 text-[15px] text-ink"
              style={{ "--i": MAIN_NAV.length + 1 } as CSSProperties}
            >
              <Link href={UTILITY_NAV.quote.href} onClick={closeMobile} className="inline-flex items-center gap-2.5">
                <FileText size={16} aria-hidden="true" className="text-slate" /> {UTILITY_NAV.quote.label}
              </Link>
              <Link href={UTILITY_NAV.support.href} onClick={closeMobile} className="inline-flex items-center gap-2.5">
                <CircleHelp size={16} aria-hidden="true" className="text-slate" /> {UTILITY_NAV.support.label}
              </Link>
              <Link href={UTILITY_NAV.contact.href} onClick={closeMobile} className="inline-flex items-center gap-2.5">
                <MessageSquare size={16} aria-hidden="true" className="text-slate" /> {UTILITY_NAV.contact.label}
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
