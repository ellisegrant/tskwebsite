import Link from "next/link";
import { ChevronRight } from "lucide-react";

export type Crumb = { label: string; href?: string };

export default function Breadcrumbs({
  trail,
  tone = "light",
}: {
  trail: Crumb[];
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-2 text-sm ${dark ? "text-white/70" : "text-slate"}`}>
        <li>
          <Link href="/" className={`hover:underline underline-offset-4 ${dark ? "hover:text-white" : "hover:text-navy"}`}>
            Home
          </Link>
        </li>
        {trail.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <ChevronRight size={14} aria-hidden="true" />
            {item.href ? (
              <Link
                href={item.href}
                className={`hover:underline underline-offset-4 ${dark ? "hover:text-white" : "hover:text-navy"}`}
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={dark ? "text-white" : "text-ink"}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
