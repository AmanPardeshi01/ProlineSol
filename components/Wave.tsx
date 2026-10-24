const FILL = {
  white: "text-white",
  mist: "text-mist",
} as const;

/** Curved divider placed at the bottom of a dark section. `to` is the colour of the next section. */
export function Wave({ to = "white" }: { to?: keyof typeof FILL }) {
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`absolute inset-x-0 -bottom-px block h-[70px] w-full sm:h-[110px] ${FILL[to]}`}
    >
      <path
        d="M0 120V64C180 8 360 8 560 52s420 70 620 20c100-25 190-48 260-40v88z"
        fill="currentColor"
      />
    </svg>
  );
}
