import { cn } from "@/lib/utils";
import { wordmarks, type WordmarkRole } from "./wordmark-data";

const fills: Record<WordmarkRole, string> = {
  ink: "var(--bp-wm-ink)",
  accent: "var(--bp-wm-accent)",
  muted: "var(--bp-wm-muted)",
};

export type WordmarkName = keyof typeof wordmarks;

/**
 * Inline SVG wordmark. Colours come from the surrounding theme, so the same
 * component gives the full-colour version on light sections and the reversed
 * version inside .bp-inverse.
 */
export function Wordmark({
  name,
  className,
  label = "Botanic Partners",
  decorative = false,
}: {
  name: WordmarkName;
  className?: string;
  label?: string;
  /** Hide from assistive technology when the name is already given nearby. */
  decorative?: boolean;
}) {
  const data = wordmarks[name];
  const evenodd = "evenodd" in data && data.evenodd;
  return (
    <svg
      viewBox={data.viewBox.join(" ")}
      className={cn("block h-auto", className)}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? true : undefined}
      focusable="false"
    >
      {data.layers.map(([role, d], i) => (
        <path key={i} d={d} fill={fills[role]} fillRule={evenodd && i === 0 ? "evenodd" : undefined} />
      ))}
    </svg>
  );
}
