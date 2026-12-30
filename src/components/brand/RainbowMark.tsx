interface RainbowMarkProps {
  className?: string;
}

const BANDS = [
  { r: 14, stroke: "#ff54bb" },
  { r: 10.8, stroke: "#ff8a00" },
  { r: 7.6, stroke: "#ffd23e" },
  { r: 4.4, stroke: "#37d67a" },
];

/** Five-band rainbow arc used as the white-tile brand mark inside CTAs. */
export function RainbowMark({ className = "" }: RainbowMarkProps) {
  return (
    <svg viewBox="0 0 36 22" className={className} aria-hidden="true" focusable="false">
      {BANDS.map(({ r, stroke }) => (
        <path
          key={r}
          d={`M ${18 - r} 20 A ${r} ${r} 0 0 1 ${18 + r} 20`}
          fill="none"
          stroke={stroke}
          strokeWidth="2.8"
        />
      ))}
      <path
        d="M 15.8 20 A 2.2 2.2 0 0 1 20.2 20"
        fill="none"
        stroke="#4f7cff"
        strokeWidth="2.8"
      />
    </svg>
  );
}

/** White rounded tile carrying the rainbow — Rainbow's CTA companion. */
export function RainbowTile({ className = "" }: { className?: string }) {
  return (
    <span
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-white ${className}`}
      aria-hidden="true"
    >
      <RainbowMark className="h-4 w-5" />
    </span>
  );
}

export default RainbowMark;
