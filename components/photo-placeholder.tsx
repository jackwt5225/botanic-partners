import { cn } from "@/lib/utils";

/**
 * A clearly labelled stand-in for a photograph we do not have yet.
 * Replace with a real photo of an NI place or person we have rights to.
 */
export function PhotoPlaceholder({
  description,
  className,
}: {
  /** What the real photo should show, for example "Owner in their workshop, Ballymena" */
  description: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${description}`}
      className={cn(
        "relative flex items-end overflow-hidden rounded-bp border border-border bg-surface-alt",
        "bg-[repeating-linear-gradient(135deg,transparent_0_14px,color-mix(in_srgb,var(--bp-ink)_7%,transparent)_14px_15px)]",
        className,
      )}
    >
      <p className="m-3 rounded-bp text-left bg-surface px-3 py-2 text-sm leading-snug text-ink shadow-sm">
        <span className="block text-xs font-semibold tracking-wide text-muted uppercase">Photo placeholder</span>
        {description}
      </p>
    </div>
  );
}
