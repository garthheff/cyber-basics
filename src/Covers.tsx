import { Star } from './FeatureArt';
import type { Slug } from './videos';

const ink = '#181621',
  white = '#fffdf5',
  purple = '#b199fa',
  orange = '#ff815d',
  gold = '#ffcf53',
  mint = '#70debc';

function Lock() {
  return (
    <g transform="translate(291 162) scale(.92) rotate(-9)">
      <path d="M-76-2v-61a76 76 0 1 1 152 0V4H40v-64a40 40 0 1 0-80 0V1Z" fill="#dedcec" />
      <path d="M-61-75q6-31 39-42" stroke="white" strokeWidth="9" />
      <rect x="-114" y="-39" width="228" height="166" rx="25" fill="#eb9430" />
      <rect x="-114" y="-49" width="228" height="156" rx="25" fill={gold} />
      <path d="M-96-12q0-20 21-20h22" stroke="#fff2a6" strokeWidth="9" />
      <path d="M-12 28a23 23 0 1 1 24 0l6 36h-36Z" fill={ink} strokeWidth={3} />
      <g transform="translate(39 99) rotate(13)">
        <rect x="-141" y="-29" width="282" height="65" rx="19" fill={ink} />
        <rect x="-141" y="-36" width="282" height="65" rx="19" fill={white} />
        {[-96, -57, -19, 19, 57, 96].map((x) => (
          <path
            key={x}
            transform={`translate(${x} -4)`}
            d="M0-12v24M-11-6 11 6M-11 6 11-6"
            strokeWidth={6}
          />
        ))}
      </g>
    </g>
  );
}
function Mail() {
  return (
    <g>
      <g transform="translate(309 207) rotate(-12)">
        <path
          d="M-137-39  -16-125Q0-135 17-124L137-39V75Q137 90 120 90H-120Q-137 90-137 75Z"
          fill="#e45038"
        />
        <path d="M-108 23V-95Q-108-109-92-109H96Q108-109 108-95V33L0 76Z" fill={white} />
        <circle cy="-54" r="36" fill={orange} strokeWidth={6} />
        <path d="M0-74v21" strokeWidth="9" />
        <circle cy="-38" r="5" fill={ink} stroke="none" />
        <path d="M-137-39 0 37 137-39V72Q137 90 120 90H-120Q-137 90-137 72Z" fill={orange} />
        <path d="M-130 84-15 10Q0-1 15 10L130 84" fill="#ff9b76" />
        <path d="M-109 79 0 8 107 79" fill="#ff9b76" stroke="none" />
      </g>
      <path d="M413-9C414 13 404 22 403 42" />
      <g transform="rotate(15 405 65)">
        <path d="M405 62V110Q405 151 370 151Q335 151 335 113V87" strokeWidth="19" />
        <path d="M405 62V110Q405 151 370 151Q335 151 335 113V87" stroke="#fafafa" strokeWidth="7" />
        <path d="M320 121 335 85 354 116 334 109Z" fill={ink} strokeWidth="4" />
        <circle cx="405" cy="55" r="14" fill={white} />
        <circle cx="405" cy="55" r="5" fill={ink} stroke="none" />
      </g>
      <path d="m260 57-13-22m-8 39-28-9" />
    </g>
  );
}
function Phone() {
  return (
    <g>
      <g transform="translate(294 168) rotate(-13)">
        <rect x="-78" y="-130" width="167" height="274" rx="32" fill="#426d78" />
        <rect x="-81" y="-133" width="162" height="270" rx="30" fill={ink} />
        <rect x="-69" y="-119" width="138" height="242" rx="20" fill="#99dfdb" stroke="none" />
        <path d="M-27-117H27" strokeWidth="16" />
        <circle cy="-34" r="40" fill={white} strokeWidth="5" />
        <path d="M-11-44q0-12 12-12t12 12q0 6-8 10L1-28" strokeWidth={7} />
        <circle cy="-17" r="4" fill={ink} stroke="none" />
        <path d="M-28 26h56" strokeWidth={8} />
        <circle cx="-32" cy="77" r="23" fill={orange} strokeWidth={5} />
        <circle cx="32" cy="77" r="23" fill="#a2e874" strokeWidth={5} />
        <path
          d="M-43 79q10-9 22 0m-20-3v6m18-6v6M24 69q-1 12 15 16m-17-16h6m10 12v5"
          strokeWidth={5}
        />
      </g>
      <path d="M168 117q-15 24-3 52M142 101q-25 36-8 78M382 67q23 14 24 47m-10-69q35 20 37 72" />
      <g transform="translate(410 176) rotate(8)">
        <path
          d="M-35 32H-46Q-62 32-62 17V-32Q-62-48-47-48H47Q62-48 62-32V17Q62 32 45 32H-6L-35 57Z"
          fill={white}
        />
        <path d="M0-28V-6" strokeWidth={10} />
        <circle cy="12" r={5} stroke="none" fill={ink} />
      </g>
    </g>
  );
}
function Shield() {
  return (
    <g transform="translate(295 161) rotate(-7)">
      <path d="M0-132Q-40-103-110-95V-18Q-110 79 0 135Q110 79 110-18V-95Q40-103 0-132Z" fill={mint} />
      <path
        d="M0-108Q-36-82-88-77V-18Q-88 68 0 110Q88 68 88-18V-77Q36-82 0-108Z"
        fill="#ddffe2"
        strokeWidth={6}
      />
      <path d="M-40-10-10 22 43-38" strokeWidth={19} />
      <g transform="translate(60 79) rotate(12)">
        <rect x="-110" y="-33" width="220" height="69" rx="18" fill={white} />
        <text
          x="0"
          y="17"
          textAnchor="middle"
          stroke="none"
          fill={ink}
          fontSize="46"
          fontWeight="850"
        >
          381 049
        </text>
      </g>
    </g>
  );
}
function Vault() {
  return (
    <g transform="translate(300 166) rotate(-5)">
      <rect x="-135" y="-114" width="286" height="240" rx="34" fill="#7a73a7" />
      <rect x="-144" y="-120" width="276" height="234" rx="33" fill="#d3d7e7" />
      <rect x="-116" y="-94" width="220" height="182" rx="22" fill={white} />
      {[-56, 30].map((y) => (
        <rect key={y} x="-133" y={y} width="34" height="45" rx="9" fill={gold} />
      ))}
      <circle cy="-4" r="56" fill={purple} />
      <circle cy="-4" r="21" fill={gold} />
      {[0, 90, 180, 270].map((n) => (
        <path transform={`rotate(${n} 0 -4)`} key={n} d="M0-26v-45" strokeWidth="13" />
      ))}
      <path d="M79-16v29" strokeWidth="11" />
    </g>
  );
}
function Cookie() {
  return (
    <g transform="translate(285 160) rotate(-6)">
      <rect x="-145" y="-106" width="281" height="201" rx="20" fill={white} />
      <path d="M-145-52h281" />
      {[-114, -88, -62].map((x, i) => (
        <circle key={x} cx={x} cy={-79} r={8} fill={[orange, gold, mint][i]} strokeWidth={4} />
      ))}
      <path d="M-111-15H24m-135 35H-9m-102 36h77" strokeWidth={11} />
      <g transform="translate(88 48)">
        <path d="M-1-86A87 87 0 1 0 87 2Q50 4 48-24 15-23 17-57-7-62-1-86Z" fill="#f6b35c" />
        {[
          [7, 58],
          [-28, 27],
          [-52, -13],
          [-18, -39],
          [22, 0],
          [48, 33],
          [46, -64],
          [85, -42],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="10" fill="#754335" strokeWidth={5} />
        ))}
      </g>
    </g>
  );
}
function Leak() {
  return (
    <g transform="translate(291 163) rotate(-6)">
      <path d="M-132-84Q-132-99-118-99H-51L-24-69H121Q139-69 139-50V91H-132Z" fill="#de8a38" />
      <g transform="rotate(12)">
        <rect x="-91" y="-117" width="192" height="173" rx="16" fill={white} />
        <path d="M-61-83h81m-81 32H69" />
      </g>
      <path
        d="M-134 91-150-5Q-154-27-129-27H137Q158-27 156-8L136 88Q132 106 116 106H-114Q-130 106-134 91Z"
        fill={gold}
      />
      <path d="M63-28 29 17l33 20-54 68" strokeWidth="11" />
      <path d="M132 25Q80 94 99 118Q113 141 143 135Q193 117 132 25Z" fill="#82d6ff" />
    </g>
  );
}
function CaseLock() {
  return (
    <g strokeWidth={4}>
      <path d="M-10-1v-6a10 10 0 0 1 20 0v6" />
      <rect x="-15" y="-4" width="30" height="22" rx="5" fill={mint} />
      <path d="M0 5v5" />
    </g>
  );
}
function BreachResponse() {
  return (
    <g transform="translate(271 172) rotate(-7)">
      <rect x="-110" y="-117" width="230" height="251" rx="20" fill="#c38a42" />
      <rect x="-115" y="-124" width="230" height="251" rx="20" fill={gold} />
      <rect x="-99" y="-107" width="198" height="218" rx="10" fill={white} strokeWidth="5" />
      <path d="M-48-90v-24q0-8 9-8h21a18 18 0 0 1 36 0h21q9 0 9 8v24Z" fill={purple} />
      <path d="M0-123h.1" />
      <path d="M-73-51H7m-80 20h48m-48 40H9m-82 20h46m-46 39H7m-80 20h54" />
      <g transform="translate(64 81)" strokeWidth="5">
        <rect x="-21" y="-15" width="42" height="30" rx="5" fill={purple} />
        <path d="M-19-12 0 2l19-14" />
      </g>
      <g transform="translate(66 -35)">
        <CaseLock />
        <g transform="rotate(-37)">
          <path d="M0 67v44" strokeWidth="28" />
          <rect x="-21" y="92" width="42" height="85" rx="18" fill={orange} />
          <path d="M-8 112v43" stroke={white} strokeWidth="5" />
        </g>
        <circle r="83" fill={gold} />
        <circle r="66" fill="#eafffc" strokeWidth="6" />
        <g transform="scale(2.65)">
          <CaseLock />
        </g>
        <path d="M-53-14q5-22 26-33" stroke="white" strokeWidth="8" />
      </g>
    </g>
  );
}
function ScamHelp() {
  return (
    <g>
      <g transform="translate(250 162) rotate(-9)">
        <rect x="-100" y="-132" width="207" height="275" rx="32" fill="#655596" />
        <rect x="-103" y="-137" width="203" height="272" rx="30" fill={ink} />
        <path d="M-30-119h49m18 0h1" stroke={white} strokeWidth="7" />
        <rect x="-92" y="-99" width="181" height="176" fill={mint} stroke="none" />
        <svg x="-92" y="-99" width="181" height="176" viewBox="42 0 362 352" overflow="hidden">
          <image href="./art/margaret.svg" width="760" height="480" />
        </svg>
        <rect x="-45" y="89" width="90" height="35" rx="17" fill={mint} stroke="none" />
        <path d="M-17 111v-6q17-11 34 0v6" strokeWidth="7" />
      </g>
      <g transform="translate(381 196) rotate(14)">
        <rect x="-78" y="-78" width="156" height="156" rx="47" strokeWidth="9" />
        <circle r="59" strokeWidth="51" />
        <circle r="59" stroke={white} strokeWidth="36" />
        {[0, 90, 180, 270].map((angle) => (
          <path
            key={angle}
            transform={`rotate(${angle})`}
            d="M-26-73Q0-82 26-73L14-38Q0-43-14-38Z"
            fill="#ff644a"
            strokeWidth="6"
          />
        ))}
        <path d="M-16-63q14-4 26-1" stroke={white} strokeWidth="6" />
      </g>
      <path d="m373 89 13-29m13 46 27-16" />
    </g>
  );
}
function Robot() {
  return (
    <g transform="translate(293 170) rotate(-5)">
      <path d="M0-62v-47" />
      <circle cy="-116" r="18" fill={orange} />
      <rect x="-148" y="-32" width="296" height="92" rx="34" fill={gold} />
      <rect x="-121" y="-76" width="242" height="176" rx="50" fill={white} />
      <rect x="-96" y="-44" width="192" height="92" rx="38" fill={ink} />
      <path d="M-40-11V16M40-11V16" strokeWidth="17" stroke={mint} />
      <path d="M-17 70Q0 80 17 70" strokeWidth={6} />
      <g transform="translate(112 -81) rotate(12)">
        <path
          d="M-49 29Q-70 29-70 8V-32Q-70-53-48-53H47Q71-53 71-32V8Q71 29 47 29H-7L-37 54V29Z"
          fill={purple}
        />
        <path d="M-36-11v6m17-20V4M0-37v49m19-37V4m17-15v6" strokeWidth={7} />
      </g>
    </g>
  );
}
const illustrations = {
  'password-safety': <Lock />,
  phishing: <Mail />,
  caller: <Phone />,
  mfa: <Shield />,
  'password-vaults': <Vault />,
  'browser-safety': <Cookie />,
  'data-breach': <Leak />,
  ai: <Robot />,
  'how-ai-works': (
    <g transform="rotate(-6 300 165)">
      <rect x="178" y="65" width="231" height="188" rx="44" fill={white} />
      <rect x="195" y="101" width="197" height="79" rx="18" fill={purple} />
      <path d="M294 102v76M251 84h87" />
      <path d="M180 196h227v28q-4 29-39 29H219q-38 0-39-29Z" fill={gold} />
      <circle cx="223" cy="222" r="12" fill={white} />
      <circle cx="365" cy="222" r="12" fill={white} />
      <path d="M228 254l-39 32m169-32 39 32m-188-14h170" />
      <path d="M347 40h101q23 0 23 23v42q0 23-23 23h-47l-37 26v-26h-17q-23 0-23-23V63q0-23 23-23Z" fill={ink} />
      {[363,398,433].map(x => <circle key={x} cx={x} cy="84" r="9" fill={white} stroke="none" />)}
    </g>
  ),
  help: <image href="./art/margaret.svg" x="107" y="32" width="386" height="246" />,
  'scam-help': <ScamHelp />,
  'breach-response': <BreachResponse />,
};
export function Cover({ slug }: { slug: Slug }) {
  return (
    <svg
      className="cover-art"
      viewBox="0 0 600 338"
      aria-hidden="true"
      fill="none"
      stroke={ink}
      strokeWidth="8"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <ellipse
        cx="300"
        cy={slug === 'help' ? 270 : 295}
        rx="145"
        ry="14"
        fill={ink}
        opacity=".13"
        stroke="none"
      />
      <g strokeWidth="5.2">
        <Star x={89} y={128} size={0.82} />
        <Star x={510} y={189} size={0.95} color={white} />
        <Star x={483} y={233} size={0.48} />
      </g>
      <path d="m133 72-14-24m-4 42-30-7m382 15 12-27m6 42 29-10" strokeWidth={6.5} />
      {illustrations[slug]}
    </svg>
  );
}
