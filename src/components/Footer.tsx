import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FOOTER_COLUMNS, LEGAL_LINKS } from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="bg-paper border-t border-line text-ink">
      <div className="mx-auto max-w-[1280px] px-6 pt-16 pb-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {FOOTER_COLUMNS.map((column, ci) => (
          <div key={ci} className="space-y-10">
            {column.map((group) => (
              <div key={group.title}>
                <h2 className="text-lg font-semibold text-ink pb-3 mb-4 border-b border-line">{group.title}</h2>
                <ul className="space-y-2.5">
                  {group.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="text-[15px] hover:text-navy hover:underline underline-offset-4">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                {group.viewAll && (
                  <Link
                    href={group.viewAll.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-[15px] hover:text-navy hover:underline underline-offset-4"
                  >
                    {group.viewAll.label} <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="border-t border-line">
        <div className="mx-auto max-w-[1280px] px-6 py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <Image
              src="/images/logo-navy.png"
              alt="TSK Services Limited"
              width={765}
              height={260}
              className="h-8 w-auto"
            />
            <p className="text-sm text-slate">
              6th Floor, B Wing, TDC Towers, Tema Community 2, Ghana
              <span className="hidden sm:inline"> · </span>
              <br className="sm:hidden" />
              <a href="tel:+233247487438" className="hover:text-navy">+233 24 748 7438</a>
              {" · "}
              <a href="mailto:info@tskservices.org.gh" className="hover:text-navy">info@tskservices.org.gh</a>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-sm text-slate">
            <p>&copy; 2026 TSK Services Limited</p>
            <nav aria-label="Legal" className="flex gap-5">
              {LEGAL_LINKS.map((l) => (
                <Link key={l.href} href={l.href} className="hover:text-navy hover:underline underline-offset-4">
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
