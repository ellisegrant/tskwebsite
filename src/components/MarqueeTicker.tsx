const DEFAULT_ITEMS = [
  "Supply",
  "Shipping",
  "Inspection",
  "Maritime",
  "Oil & Gas",
  "Mining",
  "Construction",
];

export default function MarqueeTicker({
  items = DEFAULT_ITEMS,
}: {
  items?: string[];
}) {
  return (
    <div className="group bg-orange overflow-hidden py-3.5 border-y-2 border-navy">
      <div
        className="flex items-center gap-10 whitespace-nowrap motion-safe:animate-marquee motion-reduce:flex-wrap motion-reduce:justify-center group-hover:[animation-play-state:paused]"
        aria-hidden="true"
      >
        {[...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-display font-bold uppercase tracking-wide text-navy text-sm sm:text-base"
          >
            {item}
            <span className="text-navy/50">&#10022;</span>
          </span>
        ))}
      </div>
    </div>
  );
}
