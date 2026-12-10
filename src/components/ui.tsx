import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Phone, Mail } from "lucide-react";
import Breadcrumbs, { type Crumb } from "@/components/Breadcrumbs";
import type { Photo } from "@/data/photos";

/** Attribution line required by a photo's Creative Commons licence. */
export function PhotoCredit({ credit, className = "" }: { credit: Photo["credit"]; className?: string }) {
  return (
    <p className={`text-xs ${className}`}>
      Photo:{" "}
      <a href={credit.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
        {credit.author}
      </a>
      ,{" "}
      <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
        {credit.license}
      </a>
    </p>
  );
}

/** Standard page width and side padding, shared by every section. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1280px] px-6 ${className}`}>{children}</div>;
}

/**
 * Top-of-page banner for inner pages. Plain light band by default; pass an
 * image for a photo banner with a dark gradient for legibility.
 */
export function PageHeader({
  title,
  intro,
  crumbs,
  image,
  imageAlt = "",
  meta,
  credit,
}: {
  title: string;
  intro?: ReactNode;
  crumbs?: Crumb[];
  image?: string;
  imageAlt?: string;
  meta?: ReactNode;
  credit?: Photo["credit"];
}) {
  if (image) {
    return (
      <section className="relative text-white bg-navy-deep overflow-hidden">
        <Image src={image} alt={imageAlt} fill priority className="object-cover" sizes="100vw" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-deep/90 via-navy-deep/65 to-navy-deep/20"
        />
        <Container className="relative py-16 sm:py-24">
          {crumbs && <Breadcrumbs trail={crumbs} tone="dark" />}
          <h1 className="mt-6 text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] max-w-3xl text-balance">
            {title}
          </h1>
          {intro && <div className="mt-5 text-lg text-white/85 max-w-2xl leading-relaxed">{intro}</div>}
          {meta}
        </Container>
        {credit && (
          <PhotoCredit credit={credit} className="absolute bottom-2 right-3 text-white/70 [&_a:hover]:text-white" />
        )}
      </section>
    );
  }

  return (
    <section className="bg-mist border-b border-line">
      <Container className="py-12 sm:py-16">
        {crumbs && <Breadcrumbs trail={crumbs} />}
        <h1 className="mt-6 text-4xl sm:text-5xl font-semibold text-navy tracking-tight leading-[1.1] max-w-3xl text-balance">
          {title}
        </h1>
        {intro && <div className="mt-5 text-lg text-slate max-w-2xl leading-relaxed">{intro}</div>}
        {meta}
      </Container>
    </section>
  );
}

export function SectionHeading({
  kicker,
  title,
  intro,
  tone = "light",
}: {
  kicker?: string;
  title: string;
  intro?: ReactNode;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div>
      {kicker && (
        <p className={`text-sm font-semibold mb-3 ${dark ? "text-orange" : "text-orange-ink"}`}>{kicker}</p>
      )}
      <h2
        className={`text-3xl sm:text-[2.5rem] font-semibold leading-tight tracking-tight text-balance ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <div className={`mt-5 text-lg leading-relaxed max-w-2xl ${dark ? "text-white/80" : "text-slate"}`}>
          {intro}
        </div>
      )}
    </div>
  );
}

/** Understated text link with an arrow, used for "Learn more" style actions. */
export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 text-navy font-medium hover:underline underline-offset-4 ${className}`}
    >
      {children} <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}

/** Closing contact band, the same on every page. */
export function ContactBand({
  title = "Speak to our operations team",
  text = "Tell us what you need supplied, moved or inspected.",
  cta = "Request a quote",
}: {
  title?: string;
  text?: string;
  cta?: string;
}) {
  return (
    <section className="bg-navy text-white">
      <Container className="py-16 lg:py-20 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">{title}</h2>
          <p className="mt-4 text-lg text-white/80 max-w-2xl">{text}</p>
        </div>
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2 text-white/90">
            <a href="tel:+233247487438" className="flex items-center gap-3 hover:text-white">
              <Phone size={18} aria-hidden="true" /> +233 24 748 7438
            </a>
            <a href="mailto:info@tskservices.org.gh" className="flex items-center gap-3 hover:text-white">
              <Mail size={18} aria-hidden="true" /> info@tskservices.org.gh
            </a>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-white text-navy font-medium px-6 py-3 rounded-sm hover:bg-mist transition-colors"
          >
            {cta}
          </Link>
        </div>
      </Container>
    </section>
  );
}

/**
 * Full-width photo with a short headline over a dark gradient. Breaks up
 * text-heavy pages; keep the copy to a line or two.
 */
export function PhotoBand({
  photo,
  kicker,
  title,
  text,
  children,
  align = "left",
}: {
  photo: Photo | { src: string; alt: string; credit?: undefined };
  kicker?: string;
  title: string;
  text?: string;
  children?: ReactNode;
  align?: "left" | "right";
}) {
  const right = align === "right";
  return (
    <section className="relative text-white bg-navy-deep overflow-hidden">
      <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes="100vw" />
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${
          right
            ? "bg-gradient-to-l from-navy-deep/90 via-navy-deep/55 to-navy-deep/10"
            : "bg-gradient-to-r from-navy-deep/90 via-navy-deep/55 to-navy-deep/10"
        }`}
      />
      <Container className={`relative py-24 sm:py-32 lg:py-40 flex ${right ? "justify-end" : ""}`}>
        <div className="max-w-xl">
          {kicker && <p className="text-sm font-semibold text-orange mb-3">{kicker}</p>}
          <h2 className="text-3xl sm:text-[2.5rem] font-semibold leading-tight tracking-tight text-balance">{title}</h2>
          {text && <p className="mt-4 text-lg text-white/85 leading-relaxed">{text}</p>}
          {children}
        </div>
      </Container>
      {photo.credit && (
        <PhotoCredit credit={photo.credit} className="absolute bottom-2 right-3 text-white/70 [&_a:hover]:text-white" />
      )}
    </section>
  );
}

/** A plain bulleted list with small navy square markers. */
export function BulletList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-ink/85 leading-relaxed">
          <span aria-hidden="true" className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 bg-navy" />
          {item}
        </li>
      ))}
    </ul>
  );
}
