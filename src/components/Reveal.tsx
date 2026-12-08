import type { ReactNode } from "react";

/**
 * Previously faded content in on scroll. Scroll animation was dropped
 * in the corporate redesign, so this is now a plain wrapper; it stays
 * so pages that still use it keep working.
 */
export default function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
