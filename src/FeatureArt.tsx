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

// Sam at his laptop in the opening episode.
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
      <image href="./art/sam-laptop.svg" x="80" y="64" width="820" height="485" />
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
        <g transform="translate(-87 4)">
          <path d="M-24-11v-19a24 24 0 0 1 48 0v19" strokeWidth="13" />
          <rect x="-38" y="-15" width="76" height="63" rx="12" fill="#ffcf4b" />
          <circle cy="11" r="10" stroke="none" fill="#16151f" />
          <path d="M0 12v16" strokeWidth="10" />
        </g>
        {[-8, 33, 74, 115].map((x) => (
          <path
            key={x}
            transform={`translate(${x} 2)`}
            d="M0-14v28M-12-7 12 7M-12 7 12-7"
            strokeWidth="8"
          />
        ))}
      </g>
      <path d="M846 111l39-20m-34 57 49 4m-65-79 11-28" strokeWidth="9" />
      <Star x={85} y={203} size={1.08} color="#ffda53" />
      <Star x={864} y={404} size={1.28} color="#ffda53" />
      <Star x={893} y={345} size={0.62} />
      <Star x={149} y={99} size={0.63} />
      <path d="M97 299l-41-15m36 53-24 6" strokeWidth={8} />
    </svg>
  );
}
