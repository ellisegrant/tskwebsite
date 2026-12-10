import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Container, ContactBand, PhotoCredit, BulletList } from "@/components/ui";
import { formatDate, type Post } from "@/data/posts";

const SECTION = {
  news: { label: "News", href: "/news" },
  insights: { label: "Insights", href: "/insights" },
};

/** A single News or Insights article. */
export default function PostArticle({ post, more }: { post: Post; more: Post[] }) {
  const section = SECTION[post.kind];

  return (
    <>
      <article>
        <header className="bg-mist border-b border-line">
          <Container className="py-12 sm:py-16">
            <div className="max-w-[832px] mx-auto">
            <Breadcrumbs trail={[section, { label: post.title }]} />
            <p className="mt-6 text-sm text-slate">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.draft && <span className="ml-3 bg-orange text-ink text-xs font-semibold px-2 py-1">Draft</span>}
            </p>
            <h1 className="mt-3 text-4xl sm:text-5xl font-semibold text-navy tracking-tight leading-[1.1] text-balance">
              {post.title}
            </h1>
            <p className="mt-5 text-lg text-slate">{post.excerpt}</p>
            </div>
          </Container>
        </header>

        <Container className="py-12 lg:py-16">
          <div className="max-w-[832px] mx-auto">
          <figure>
            <div className="relative aspect-[16/9] bg-mist">
              <Image
                src={post.image.src}
                alt={post.image.alt}
                fill
                priority
                className="object-cover"
                sizes="(min-width: 880px) 832px, 100vw"
              />
            </div>
            {post.image.credit && (
              <figcaption>
                <PhotoCredit credit={post.image.credit} className="mt-2 text-slate text-right" />
              </figcaption>
            )}
          </figure>

          <div className="mt-10 space-y-6 text-lg text-ink/85 leading-relaxed">
            {post.body.map((block, i) =>
              Array.isArray(block) ? <BulletList key={i} items={block} /> : <p key={i}>{block}</p>,
            )}
          </div>

          <Link
            href={section.href}
            className="mt-12 inline-flex items-center gap-2 text-navy font-medium hover:underline underline-offset-4"
          >
            <ArrowLeft size={16} aria-hidden="true" /> All {section.label.toLowerCase()}
          </Link>
          </div>
        </Container>
      </article>

      {more.length > 0 && (
        <section className="bg-mist py-16 lg:py-20">
          <Container>
            <h2 className="text-2xl font-semibold text-navy">More {section.label.toLowerCase()}</h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {more.map((p) => (
                <li key={p.slug} className="bg-paper border border-line p-7">
                  <p className="text-sm text-slate">
                    <time dateTime={p.date}>{formatDate(p.date)}</time>
                  </p>
                  <Link
                    href={`${section.href}/${p.slug}`}
                    className="mt-2 block text-lg font-semibold text-navy hover:underline underline-offset-4"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <ContactBand />
    </>
  );
}

/** Placeholder shown for a moment while an article loads. */
export function PostArticleSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="bg-mist border-b border-line">
        <Container className="py-12 sm:py-16">
          <div className="max-w-[832px] mx-auto space-y-4">
            <div className="h-4 w-40 bg-line" />
            <div className="h-12 w-3/4 bg-line" />
            <div className="h-5 w-1/2 bg-line" />
          </div>
        </Container>
      </div>
      <Container className="py-12 lg:py-16">
        <div className="max-w-[832px] mx-auto aspect-[16/9] bg-mist" />
      </Container>
    </div>
  );
}
