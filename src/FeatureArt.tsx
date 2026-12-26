export function Star({
  x,
  y,
  size = 1,
  color = '#fffdf7',
}: {
  x: number;
  y: number;
  size?: number;
  color?: string;
}) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${size})`}
      fill={color}
      d="M0-24C3-7 7-4 21 0C6 3 3 8 0 24C-3 8-6 3-21 0C-6-4-3-7 0-24Z"
    />
  );
}

// The same Margaret, laptop and daisy sticker that appear in the film.
export function FeatureArt() {
  return (
    <svg
      className="feature-art"
      viewBox="0 0 980 610"
      aria-hidden="true"
      stroke="#16151f"
      strokeWidth="7"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="none"
    >
      <ellipse cx="491" cy="546" rx="417" ry="26" fill="#a18ae5" stroke="none" />
      <path
        d="M116 501Q18 338 166 193C250 109 404 87 536 125Q656 160 729 128C873 73 963 303 850 463Q815 507 782 520Z"
        fill="#b09af4"
        stroke="none"
      />
      <image href="./art/margaret.svg" x="101" y="68" width="760" height="480" />
      <g transform="translate(650 119) rotate(7)">
        <path
          d="M-129-81H129Q151-81 151-59V54Q151 78 127 78H34L-10 110L-7 78H-129Q-151 78-151 54V-59Q-151-81-129-81Z"
          fill="#16151f"
          transform="translate(7 9)"
        />
        <path
          d="M-129-81H129Q151-81 151-59V54Q151 78 127 78H34L-10 110L-7 78H-129Q-151 78-151 54V-59Q-151-81-129-81Z"
          fill="#fffdf4"
        />
        <path d="M-82-44Q-75-57-66-44L-19 35Q-13 48-28 48H-121Q-137 48-130 34Z" fill="#ffcf4b" />
        <path d="M-74-14v27" strokeWidth="11" />
        <circle cx="-74" cy="30" r="6" fill="#16151f" stroke="none" />
        <path d="M4-29h113M4-1h90M4 27h58" strokeWidth="11" />
      </g>
      <path d="M435 109l27-37m-7 70 31-9M846 111l39-20m-34 57 49 4m-65-79 11-28" strokeWidth="9" />
      <Star x={91} y={207} size={1.08} color="#ffda53" />
      <Star x={840} y={403} size={1.28} color="#ffda53" />
      <Star x={893} y={345} size={0.62} />
      <Star x={149} y={99} size={0.63} />
      <path d="M118 352l-41-15m36 53-24 6" strokeWidth={8} />
    </svg>
  );
}
