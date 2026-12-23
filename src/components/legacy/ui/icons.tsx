/**
 * Inline SVG icons, ported from the source sprite (../assets/icons.svg).
 * Geometry and stroke settings match the sprite; colour inherits from
 * `currentColor`, size from the className. Replacing the source's CSS-mask
 * spans with real SVGs keeps these usable in React without data URIs.
 */

interface IconProps {
  className?: string;
}

function Base({
  className,
  viewBox = "0 0 24 24",
  strokeWidth = 2,
  children,
}: IconProps & {
  viewBox?: string;
  strokeWidth?: number;
  children: React.ReactNode;
}) {
  return (
    <svg
      className={className}
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/** The arrow that slides on parent hover (see .arrow-icon in globals.css). */
export function ArrowIcon({ className = "arrow-icon h-4 w-4" }: IconProps) {
  return (
    <Base className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Base>
  );
}

export function CheckIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <Base className={className} strokeWidth={2.25}>
      <polyline points="20 6 9 17 4 12" />
    </Base>
  );
}

export function CloseIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <Base className={className}>
      <path d="M18 6 6 18M6 6l12 12" />
    </Base>
  );
}

export function MenuIcon({ className = "h-[22px] w-[22px]" }: IconProps) {
  return (
    <Base className={className} strokeWidth={1.75}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Base>
  );
}

export function PlusIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <Base className={className}>
      <path d="M12 5v14M5 12h14" />
    </Base>
  );
}

export function ChevronDownIcon({ className = "h-3 w-3" }: IconProps) {
  return (
    <Base className={className} viewBox="0 0 14 14" strokeWidth={1.5}>
      <path d="M3.5 5.25L7 8.75l3.5-3.5" />
    </Base>
  );
}
