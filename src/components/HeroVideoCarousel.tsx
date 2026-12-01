"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const VIDEOS = [
  { src: "/videos/hero-cargo-ship.mp4", poster: "/images/hero-ship.jpg" },
  { src: "/videos/hero-port-aerial.mp4", poster: "/images/hero-ship.jpg" },
];

const SWITCH_INTERVAL_MS = 9000;

export default function HeroVideoCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((a) => (a + 1) % VIDEOS.length);
    }, SWITCH_INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="hidden motion-safe:block absolute inset-0">
      {VIDEOS.map((v, i) => (
        <video
          key={v.src}
          autoPlay
          muted
          loop
          playsInline
          poster={v.poster}
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1500ms] ease-in-out ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src={v.src} type="video/mp4" />
        </video>
      ))}
    </div>
  );
}

export function HeroStaticFallback() {
  return (
    <Image
      src="/images/hero-ship.jpg"
      alt="Container ship being loaded at port"
      fill
      priority
      className="object-cover motion-safe:hidden"
      sizes="100vw"
    />
  );
}
