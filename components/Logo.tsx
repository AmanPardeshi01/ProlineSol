import Link from "next/link";

export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  // Bold blue "P" with a green industrial gear inside the bowl.
  const teeth = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Proline logo">
      <path d="M9 4h18a13 13 0 0 1 0 26H20v14H9V4z" fill="#123C68" />
      <g transform="translate(26 17)">
        <g className="logo-gear">
          {teeth.map((deg) => (
            <rect
              key={deg}
              x="-1.6"
              y="-8"
              width="3.2"
              height="4"
              rx="0.6"
              fill="#64AA35"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle r="5.6" fill="#64AA35" />
          <circle r="2.4" fill="#123C68" />
        </g>
      </g>
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5"
      aria-label="Proline Industrial Solutions – Home"
    >
      <span className={light ? "rounded-2xl bg-white p-1.5" : ""}>
        <LogoMark className="h-9 w-9" />
      </span>
      <span className="leading-none">
        <span
          className={`block font-display text-lg font-extrabold tracking-wide ${
            light ? "text-white" : "text-navy"
          }`}
        >
          PROLINE
        </span>
        <span
          className={`block text-[10px] font-semibold tracking-[0.18em] ${
            light ? "text-leaf" : "text-leaf-dark"
          }`}
        >
          INDUSTRIAL SOLUTIONS
        </span>
      </span>
    </Link>
  );
}
