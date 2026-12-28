const ink = '#181621';
const cream = '#fffdf5';
const daffodil = '#ffcf53';
const lilac = '#bba4ff';
const coral = '#ff795e';
const mint = '#70debc';

function Verdict({ good }: { good: boolean }) {
  return (
    <g>
      <circle cx="2" cy="5" r="40" fill={ink} />
      <circle r="40" fill={good ? mint : coral} />
      <path d={good ? 'M-19-1-5 14 20-14' : 'M-14-14 14 14M-14 14 14-14'} strokeWidth="10" />
    </g>
  );
}

// The same two lookalike Sunny Snap listings that Margaret compares in the film.
function AppListing({ genuine }: { genuine: boolean }) {
  return (
    <g>
      <rect x="-146" y="-47" width="298" height="115" rx="23" fill={ink} />
      <rect x="-149" y="-56" width="298" height="115" rx="23" fill={cream} />
      <g transform="translate(-89 1)" strokeWidth="5">
        <rect x="-42" y="-42" width="84" height="84" rx="20" fill={genuine ? lilac : '#aaaafc'} />
        {Array.from({ length: 8 }, (_, n) => (
          <path key={n} transform={`rotate(${n * 45})`} d="M0-31V-26" />
        ))}
        <circle r="17" fill={daffodil} />
        <path d="M-9-4Q-7-10 0-10" stroke={cream} strokeWidth="4" />
        {!genuine && (
          <g transform="translate(33 30)">
            <circle r="18" fill={cream} />
            <path d="M0-8V8M-8 0H8" />
          </g>
        )}
      </g>
      <path d="M-22-16H61" strokeWidth="12" />
      <path d={genuine ? 'M-22 16H37' : 'M-22 16H53'} strokeWidth="9" stroke="#7c7791" />
      <g transform="translate(111 0) scale(.8)">
        <Verdict good={genuine} />
      </g>
    </g>
  );
}

function AppChoices() {
  return (
    <g transform="translate(296 163) rotate(-7) scale(.926)">
      <g transform="translate(0 -67)">
        <AppListing genuine={false} />
      </g>
      <g transform="translate(12 67)">
        <AppListing genuine />
      </g>
    </g>
  );
}

function SunHat({ older }: { older: boolean }) {
  const hat = older ? '#33c8bb' : coral;
  return (
    <g strokeWidth="5">
      {older && <path d="M-40-3Q-48 20-45 49H41L39-10Z" fill="#56372c" />}
      <path d="M-40 3Q-46 12-31 15Q-26 35 0 35T31 15Q46 12 40 3L35-22H-35Z"
        fill={older ? '#da9065' : '#ffbe89'} />
      {older ? <path d="M-19 5q5-9 10 0M9 5q5-9 10 0" /> : <path d="M-14 2v4M14 2v4" />}
      <path d="M-9 17Q0 27 9 17" />
      <path d="M-36-16L-30-42Q-28-52-18-52H18Q28-52 30-42L36-16Z" fill={hat} />
      <path d="M-31-30H31" stroke={cream} strokeWidth="6" />
      <rect x="-48" y="-24" width="96" height="14" rx="7" fill={hat} />
      <path d="M-38 52Q-34 37-16 33Q0 45 16 33Q34 37 38 52" fill={older ? daffodil : lilac} />
    </g>
  );
}

function SelectedPhoto() {
  return (
    <g transform="translate(13 11) scale(.938)">
      <g transform="translate(311 142) rotate(9)">
        <rect x="-141" y="-102" width="282" height="208" rx="19" fill={cream} />
        <rect x="-121" y="-82" width="242" height="160" rx="9" fill={lilac} strokeWidth="5" />
      </g>
      <g transform="translate(279 177) rotate(-8)">
        <rect x="-138" y="-97" width="284" height="212" rx="18" fill={ink} />
        <rect x="-142" y="-106" width="284" height="212" rx="18" fill={cream} />
        <svg x="-121" y="-85" width="242" height="162" viewBox="0 0 242 162" overflow="hidden">
          <g stroke="none">
            <path d="M0 0H242V162H0Z" fill="#8ad8ff" />
            <circle cx="199" cy="33" r="22" fill={daffodil} />
            <path d="M0 64H242V162H0Z" fill="#189dd3" />
            <path d="M0 86Q70 76 132 87T242 85V162H0Z" fill="#41ccc4" />
            <path d="M0 110Q75 96 167 113T242 101V162H0Z" fill="#ffdf91" stroke={cream} strokeWidth="5" />
          </g>
          <path d="M105 25Q113 23 119 31Q123 23 132 25" strokeWidth="4" />
          <g transform="translate(74 102) rotate(-6) scale(1.25)">
            <SunHat older />
          </g>
          <g transform="translate(170 115) rotate(7)">
            <SunHat older={false} />
          </g>
        </svg>
        <rect x="-121" y="-85" width="242" height="162" strokeWidth="6" />
      </g>
      <g transform="translate(405 229) rotate(6) scale(1.26)">
        <Verdict good />
      </g>
    </g>
  );
}

function LeftAtCafe() {
  return (
    <g transform="translate(9 10) scale(.936)">
      <g transform="translate(210 172) rotate(-4)">
        <ellipse cy="67" rx="99" ry="28" fill={cream} />
        <path d="M46-28C104-65 122 20 52 24L51 4Q91-2 58-10Z" fill={cream} />
        <path d="M-66-39Q-66 65-8 66H8Q67 65 66-39Z" fill={cream} />
        <ellipse cy="-39" rx="66" ry="21" fill="#895436" />
        <path d="M0-30Q-38-48-13-49Q-4-49 0-44Q15-55 23-48Q30-41 0-30Z" fill={cream} stroke="none" />
        <path d="M-46-2Q-43 19-28 29" stroke="#d8cbe7" />
        <path d="M-19-79c-30-20 21-37 0-58M16-80c-20-19 16-28 6-44" strokeWidth="7" />
      </g>
      <g transform="translate(367 164) rotate(14)">
        <rect x="-72" y="-121" width="157" height="261" rx="30" fill="#7262aa" />
        <rect x="-78" y="-130" width="156" height="261" rx="30" fill={ink} />
        <rect x="-66" y="-117" width="132" height="234" rx="20" fill={lilac} stroke="none" />
        <path d="M-22-114H22" strokeWidth="14" />
        <g transform="translate(0 -64)" strokeWidth="6">
          <path d="M-12-4v-6a12 12 0 0 1 24 0v6" />
          <rect x="-16" y="-5" width="32" height="24" rx="6" fill={cream} />
        </g>
        <g transform="translate(0 21)" strokeWidth="4.5">
          {Array.from({ length: 9 }, (_, n) => (
            <path key={n} transform={`rotate(${40 * n})`} d="M-7-11C-30-50-5-62 8-52Q23-42 7-11Z" fill={cream} />
          ))}
          <circle r="21" fill={daffodil} />
          <path d="M-11-4Q-8-11-1-11" stroke={cream} />
        </g>
        <path d="M-24 98H24" strokeWidth="7" />
      </g>
    </g>
  );
}

export const mobileIllustrations = {
  'app-permissions': <SelectedPhoto />,
  'safe-apps': <AppChoices />,
  'device-safety': <LeftAtCafe />,
};
