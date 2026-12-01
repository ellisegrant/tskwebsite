import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Breadcrumbs({
  trail,
}: {
  trail: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-white/70">
        <li>
          <Link href="/" className="hover:text-orange transition-colors">
            Home
          </Link>
        </li>
        {trail.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <ChevronRight size={14} aria-hidden="true" />
            {item.href ? (
              <Link href={item.href} className="hover:text-orange transition-colors">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-orange font-semibold">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
