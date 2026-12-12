/**
 * Procedurally drawn gear. Colour comes from `currentColor`, so set it with a
 * text-* class. Rotate it with the animate-gear / animate-gear-rev classes.
 */
function gearPath(teeth: number, outer: number, inner: number, hole: number) {
  const step = (Math.PI * 2) / teeth;
  const pt = (r: number, a: number) =>
    `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;

  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    d += `${i === 0 ? "M" : "L"}${pt(inner, a)} `;
    d += `L${pt(outer, a + step * 0.16)} `;
    d += `L${pt(outer, a + step * 0.44)} `;
    d += `L${pt(inner, a + step * 0.6)} `;
  }
  d += "Z ";
  // centre hole (evenodd cut-out)
  d += `M${hole} 0 A${hole} ${hole} 0 1 0 ${-hole} 0 A${hole} ${hole} 0 1 0 ${hole} 0 Z`;
  return d;
}

export function Gear({
  teeth = 16,
  className = "",
}: {
  teeth?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="-50 -50 100 100"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={gearPath(teeth, 46, 37, 13)}
        fill="currentColor"
        fillRule="evenodd"
      />
      <circle r="24" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
    </svg>
  );
}
