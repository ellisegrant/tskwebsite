import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatDate, type Post } from "@/data/posts";

/** Grid of article cards for the News and Insights pages. */
export default function PostList({ posts, base, empty }: { posts: Post[]; base: string; empty: React.ReactNode }) {
  if (posts.length === 0) {
    return <div className="border border-line bg-mist p-10 text-lg text-slate">{empty}</div>;
  }

  return (
    <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((p) => (
        <li key={p.slug} className="group relative bg-paper border border-line flex flex-col">
          <div className="relative aspect-[3/2] overflow-hidden bg-mist">
            <Image
              src={p.image.src}
              alt={p.image.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            />
            {p.draft && (
              <span className="absolute top-3 left-3 bg-orange text-ink text-xs font-semibold px-2 py-1">
                Draft: hidden on the live site
              </span>
            )}
          </div>
          <div className="p-7 flex flex-col flex-1">
            <p className="text-sm text-slate">
              <time dateTime={p.date}>{formatDate(p.date)}</time>
            </p>
            <h2 className="mt-2 text-xl font-semibold text-navy leading-snug">
              <Link href={`${base}/${p.slug}`} className="after:absolute after:inset-0 group-hover:underline underline-offset-4">
                {p.title}
              </Link>
            </h2>
            <p className="mt-3 text-slate flex-1">{p.excerpt}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-navy font-medium">
              Read more <ArrowRight size={16} aria-hidden="true" />
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
