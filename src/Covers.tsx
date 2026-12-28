import { Star } from './FeatureArt';
import { moreIllustrations } from './MoreCovers';
import { mobileIllustrations } from './MobileCovers';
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
function CoffeeAd() {
  return (
    <g>
      <g transform="translate(277 166) rotate(-5)">
        <rect x="-81" y="-127" width="158" height="34" rx="13" fill={white} />
        <rect x="-104" y="-102" width="224" height="224" rx="24" fill="#138b88" />
        <rect x="-115" y="-104" width="213" height="220" rx="24" fill="#5de1cc" />
        <path d="M-83-42H67V95H-83Z" fill="#214953" />
        <path d="M-60-32H9V-9Q9 4-5 4H-45Q-60 4-60-9Z" fill="#ced9f0" />
        <path d="M6-24H90" strokeWidth={17} />
        <rect x="68" y="-39" width="91" height="31" rx="15" fill="#41405c" />
        <path d="M-102-34V3L-129 29V53" strokeWidth={17} />
        <path d="M-102-34V3L-129 29V53" stroke="#dce9f9" strokeWidth={5} />
        <rect x="-119" y="-109" width="222" height="86" rx="30" fill="#5de1cc" />
        <path d="M-103-75Q-101-93-82-93H-62" stroke="#c8fff1" strokeWidth={7} />
        <circle cx="-8" cy="-65" r="34" fill={white} strokeWidth={6} />
        <path d="M-7-61 5-80M-21-51H6" strokeWidth={6} />
        <circle cx="-8" cy="-63" r="5" fill={ink} stroke="none" />
        <circle cx="-74" cy="-61" r="14" fill={gold} strokeWidth={6} />
        <circle cx="62" cy="-64" r="13" fill="#b9fa76" strokeWidth={6} />
        <g transform="translate(-18 0)" strokeWidth={6}>
          <path d="M-7 9V44" stroke="#ed9c58" />
          <path d="M27 46Q58 32 50 56Q45 69 22 71" fill={white} />
          <path d="M-51 43H34Q31 87-8 87Q-47 87-51 43Z" fill={white} />
        </g>
        <rect x="-124" y="88" width="238" height="35" rx="14" fill="#5de1cc" />
        <path d="M-95 103H-42" stroke={white} strokeWidth={6} />
      </g>
      <g transform="translate(399 210) rotate(10) scale(.9)">
        <path d="M-86 0-56-44H58Q77-44 77-25V27Q77 44 58 44H-56Z" fill={gold} />
        <circle cx="-58" r="6" fill={ink} stroke="none" />
        <text x="10" y="18" fill={ink} stroke="none" fontSize="53" fontWeight="900" textAnchor="middle">
          $49
        </text>
      </g>
    </g>
  );
}

// Real Stories
function Dollar() {
  return <path d="M12-14C5-22-13-19-13-9C-13 3 13-3 13 9C13 20-6 22-14 14M0-25V25" strokeWidth={6.5} />;
}

function BoatInvoice() {
  return (
    <g>
      <g transform="translate(356 130) rotate(12)">
        <path d="M-75-92H35L75-52V90L48 75 25 90 0 75-25 90-48 75-75 90Z" fill={white} />
        <path d="M35-92V-52H75" fill={purple} />
        <circle cx="-26" cy="-43" r="33" fill={gold} strokeWidth={5} />
        <g transform="translate(-26 -43) scale(.82)">
          <Dollar />
        </g>
        <path d="M-46 10H47M-46 34H21" strokeWidth={7} />
      </g>
      <g transform="translate(292 199) rotate(-7)">
        <path d="M-62-76V-145" />
        <path d="M-62-142Q-83-157-104-145L-130-125Q-104-135-91-121Q-77-114-62-123Z" fill={orange} />
        <path d="M-105 7-85-65H19L68 7Z" fill="#8bd5ff" />
        <path d="M-67-43-74-21M-46-48-55-15" stroke={white} strokeWidth={8} />
        <path d="M-15-62V2" />
        <rect x="-110" y="-81" width="151" height="22" rx="11" fill={white} />
        <path d="M-147-6Q22 8 155-18L145 5Q120 62 59 73H-115Z" fill="#4677cc" />
        <path d="M-147-6Q22 8 155-18L142 9Q47 38-135 24Z" fill={white} />
        <path d="M-113 41H-16" stroke={gold} strokeWidth={7} />
        <path d="M55 45h3m23-6h3" strokeWidth={11} stroke={ink} />
        <circle cx="-83" cy="-2" r="29" fill={white} strokeWidth={6} />
        <path d="M-83-23v42m-21-21h42" stroke={orange} strokeWidth={13} />
        <circle cx="-83" cy="-2" r="13" fill="#387094" strokeWidth={5} />
      </g>
      <path
        d="M149 262q30 25 60 0 30 25 60 0 30 25 60 0 30 25 60 0 30 25 60 0V283Q294 315 149 283Z"
        fill="#5bded8"
        stroke="none"
      />
      <path d="M149 262q30 25 60 0 30 25 60 0 30 25 60 0 30 25 60 0 30 25 60 0" strokeWidth={9} />
      <path d="M192 283h38m40 6h20m45-8h47" stroke={white} strokeWidth={6} />
    </g>
  );
}

function FootyTickets() {
  return (
    <g>
      {['translate(287 119) rotate(10)', 'translate(306 207) rotate(-12)'].map((pose, i) => (
        <g key={pose} transform={pose}>
          <path
            d="M-134-67H134Q145-67 145-55V-23A23 23 0 0 0 145 23V55Q145 67 134 67H-134Q-145 67-145 55V23A23 23 0 0 0-145-23V-55Q-145-67-134-67Z"
            fill={i ? gold : purple}
          />
          <g transform={i ? undefined : 'scale(-1 1)'}>
            <path d="M64-61V61" strokeWidth={6} strokeDasharray="10 12" />
            <rect x="82" y="-48" width="29" height="96" rx="3" fill={white} stroke="none" />
            <path
              d="M86-40h21m-21 13h21m-21 8h21m-21 14h21m-21 14h21m-21 8h21m-21 9h21m-21 13h21"
              strokeWidth={5}
            />
            <g transform="translate(-36 0) rotate(-13)">
              <ellipse rx="76" ry="44" fill="#fb5946" strokeWidth={7} />
              <path d="M-74 1Q0-18 74 1" strokeWidth={5} />
              <path d="M-54-19q20-15 48-14" stroke="#ffac78" strokeWidth={6} />
              {[-23, -8, 7, 22].map((x) => (
                <path key={x} d={`M${x}-18v19`} stroke={white} strokeWidth={6} />
              ))}
            </g>
          </g>
        </g>
      ))}
    </g>
  );
}

function SimSwap() {
  return (
    <g>
      <g transform="translate(253 165) rotate(-12)">
        <rect x="-87" y="-129" width="176" height="265" rx="31" fill="#bf4b3c" />
        <rect x="-91" y="-135" width="173" height="264" rx="29" fill={orange} />
        <rect x="-75" y="-119" width="141" height="228" rx="17" fill="#483183" strokeWidth={6} />
        <path d="M-30-119H21" strokeWidth={15} />
        <path d="M-45 80H37" strokeWidth={8} stroke={white} />
        <g transform="translate(-4 -19)">
          <path d="M-43 34V23M-14 34v-37M15 34v-60M44 34v-82" stroke={white} strokeWidth={16} />
          <path d="M-50-52 50 48" stroke={ink} strokeWidth={23} />
          <path d="M-50-52 50 48" stroke="#ff765c" strokeWidth={11} />
        </g>
      </g>
      <g transform="translate(379 198) rotate(10)">
        <path d="M-53-87H24L67-44V73Q67 87 53 87H-53Q-67 87-67 73V-73Q-67-87-53-87Z" fill={gold} />
        <path d="M-47-64H-17" stroke="#fff0aa" strokeWidth={8} />
        <g strokeWidth={5} transform="translate(0 10)">
          <rect x="-44" y="-43" width="88" height="94" rx="16" fill="#fff0a6" />
          <path d="M-14-43v23l-7 8v33l10 8v22M14-43v23l7 8v33l-10 8v22M-44-10h23m42 0h23M-44 20h23m42 0h23M-14-20h28M-11 29h22" />
        </g>
      </g>
    </g>
  );
}

function MattressSale() {
  return (
    <g>
      <path d="M160 166v58h23v-50m84 54v57h23v-52m124-67v47h23v-56" fill="#884a41" />
      <path d="M145 152V92Q145 75 161 69L288 22Q311 14 311 36V102Z" fill={purple} />
      <path d="M162 104V94Q162 87 177 82L229 63" stroke={white} strokeWidth={6} />
      <path
        d="M145 142 315 87 452 145V175Q452 185 440 190L293 254Q278 261 263 253L157 197Q145 191 145 183Z"
        fill="#856ad8"
      />
      <path
        d="M145 125V154Q145 164 159 171L262 226Q277 234 293 227L439 164Q452 159 452 149V115L311 68Z"
        fill="#e2ddf7"
      />
      <path
        d="M155 110 297 58Q311 53 324 59L442 106Q464 116 440 126L292 190Q277 196 262 189L155 135Q135 123 155 110Z"
        fill={white}
      />
      <path
        d="M217 141 366 86M259 166 408 105M218 113 330 166M272 98 379 145"
        stroke="#d0cadd"
        strokeWidth={5}
      />
      <path d="M267 122h1m51-19h1m-9 41h1m50-20h1" strokeWidth={9} />
      <path
        d="M172 106 270 69Q286 63 300 70L323 82Q336 90 318 97L222 134Q209 139 194 131L173 121Q158 114 172 106Z"
        fill="#bcf4eb"
        strokeWidth={6}
      />
      <path d="M278 195v59" strokeWidth={6} />
      <g transform="translate(380 226) rotate(-19)">
        <path d="M-50-25-24-66H25L50-25V49Q50 63 35 63H-35Q-50 63-50 49Z" fill={orange} />
        <circle cy="-43" r="8" fill={white} strokeWidth={5} />
        <path d="M-1-46Q10-89-35-90Q-61-89-61-52" strokeWidth={6} />
        <circle cy="12" r="32" fill={gold} strokeWidth={5} />
        <g transform="translate(0 12) scale(.85)">
          <Dollar />
        </g>
      </g>
    </g>
  );
}

function LouiseAlbum() {
  return (
    <g>
      <g transform="translate(284 167) rotate(-9)">
        <rect x="-121" y="-108" width="243" height="233" rx="19" fill="#6b52b5" />
        <rect x="-121" y="-120" width="242" height="231" rx="18" fill={purple} />
        <path d="M-86-119V108" strokeWidth={6} />
        {[-74, -17, 40, 87].map((y) => (
          <rect key={y} x="-134" y={y - 8} width="37" height="16" rx="8" fill={white} strokeWidth={5} />
        ))}
        <rect x="-64" y="-92" width="162" height="155" rx="6" fill={white} strokeWidth={5} />
        <g transform="translate(17 -26)" strokeWidth={5}>
          <rect x="-66" y="-49" width="132" height="99" fill="#ffaf87" />
          <circle cx="9" cy="-4" r="26" fill={gold} />
          <path d="M-66 5-43-10-10 15 34 6 66-10V50H-66Z" fill="#5f83b8" />
          <path d="M-66 14H66V50H-66Z" fill={mint} />
          <path d="M-27 26H4m-45 11h23" stroke={white} />
          <path d="M-42-30q8-1 12 6 5-8 13-8" strokeWidth={4} />
        </g>
      </g>
      <g transform="translate(378 213) rotate(7)">
        <path
          d="M-63-60H62Q87-60 87-36V30Q87 54 63 54H-7L-51 85V54H-63Q-88 54-88 30V-36Q-88-60-63-60Z"
          fill="#2c63c1"
        />
        {[-40, 0, 40].map((x) => (
          <circle key={x} cx={x} cy="-3" r="11" fill={white} stroke="none" />
        ))}
        <circle cx="59" cy="-57" r="29" fill={orange} strokeWidth={6} />
        <path d="M59-71v15m0 12v.5" strokeWidth={7} />
      </g>
    </g>
  );
}

function CryptoAtm() {
  return (
    <g transform="translate(301 155) rotate(-5)">
      <path
        d="M82-125Q100-125 108-114L132-90Q139-84 139-69V104Q139 119 124 124L89 133H-85L-106 109Z"
        fill="#6e55bd"
      />
      <rect x="-112" y="-125" width="222" height="257" rx="20" fill="#bfaaff" />
      <path d="M-98-78V-97Q-98-111-83-111H22" stroke="#f3efff" strokeWidth={7} />
      <rect x="-85" y="-94" width="169" height="122" rx="12" fill="#77d6ef" />
      <path d="M-75-38-32-84H-73Z" fill="#c3f6ff" stroke="none" />
      <circle cy="-33" r="48" fill={gold} strokeWidth={6} />
      <path d="M0-65 24-33 0-2-24-33Z" fill="#ff912d" strokeWidth={5} />
      <path d="M0-62v59M-24-33h48" strokeWidth={4} />
      <rect x="-88" y="49" width="176" height="34" rx="9" fill={ink} />
      <path d="M-76 66H76" stroke={mint} strokeWidth={6} />
      <g transform="translate(-1 67) skewX(-23)" strokeWidth={6}>
        <path d="M-66 0H66V86Q34 79 0 87T-66 86Z" fill="#7ee09c" />
        <path d="M-51 5H51V69H-51Z" stroke="#188261" strokeWidth={4} />
        <circle cy="37" r="28" fill="#cdffc0" strokeWidth={5} />
        <g transform="translate(0 37) scale(.77)">
          <Dollar />
        </g>
      </g>
      <path d="M-74 65H74" />
    </g>
  );
}

function RomanceCall() {
  return (
    <g>
      <g transform="translate(277 165) rotate(-7)">
        <rect x="-120" y="-116" width="247" height="252" rx="30" fill="#614cae" />
        <rect x="-126" y="-123" width="245" height="250" rx="26" fill={ink} />
        <rect x="-113" y="-110" width="219" height="172" rx="14" fill="#ffe2aa" stroke="none" />
        <g transform="translate(-10 -21)" strokeWidth={6}>
          <path d="M-79 85Q-78 54-35 47H35Q77 54 79 85" fill="#63b8f4" />
          <path d="M-22 50 0 76 22 50Z" fill={white} />
          <path d="M-55-22Q-54-74 0-74Q54-74 55-14V9Q52 61 0 61Q-53 61-55 10Z" fill="#ffbe91" />
          <path
            d="M-52-21Q-72-24-61-67Q-45-62-25-73Q13-94 33-71Q64-69 54-11Q36-23 30-47Q15-27-52-21Z"
            fill="#94a4bf"
          />
          <path d="M-45-49Q-27-46-12-57T17-62" stroke="#e7efff" strokeWidth={6} />
          <path d="M-53 0Q-33 19-15 15Q0 8 15 15Q32 18 53 0Q52 61 0 61Q-52 61-53 0Z" fill="#94a4bf" />
          <path d="M-20-7V-2M20-7V-2" strokeWidth={10} />
          <path d="M-13 29Q0 40 13 29" strokeWidth={5} />
        </g>
        <path d="M-112 66H98" />
        <rect x="-34" y="73" width="67" height="40" rx="20" fill="#fb5b58" stroke="none" />
        <path d="M-16 98v-6q16-10 32 0v6" stroke={white} strokeWidth={6} />
        <path d="M-95 91v6m11-14v21m11-27v31m11-21v11" stroke={mint} strokeWidth={6} />
        <rect x="57" y="82" width="25" height="21" rx="4" stroke={white} strokeWidth={4} />
        <path d="M84 92 96 84V102Z" fill={white} stroke="none" />
      </g>
      <g transform="translate(391 109) rotate(10) scale(.85)">
        <path d="M-68-34Q-68-62-40-62H43Q70-62 70-35V27Q70 51 45 51H-5L-44 80V51Q-68 51-68 28Z" fill={white} />
        <path d="M0 31C-71-11-25-61 0-32C28-60 69-9 0 31Z" fill="#ff6477" strokeWidth={6} />
        <path d="M0-31-8-8 6-4-4 16" strokeWidth={5} />
      </g>
    </g>
  );
}

function PrizeOffer() {
  return (
    <g>
      <g transform="translate(266 169) rotate(-9)">
        <rect x="-95" y="-16" width="190" height="127" rx="15" fill={gold} />
        <path d="M-90 18H90" stroke="#ed9931" strokeWidth="16" />
        <path d="M-19-14H19V111H-19Z" fill={orange} />
        <path d="M0-43C-98-25-84-146-34-99Q-11-78 0-43Z" fill={orange} />
        <path d="M0-43C99-25 84-146 34-99Q11-78 0-43Z" fill={orange} />
        <path d="M-45-85Q-55-87-53-71" stroke="#ffb999" strokeWidth="6" />
        <rect x="-108" y="-45" width="216" height="53" rx="12" fill={gold} />
        <path d="M-20-44H20V8H-20Z" fill={orange} />
        <path d="M-89-27h31" stroke="#fff4b8" />
      </g>
      <g transform="translate(391 84) rotate(12)">
        <circle cx="5" cy="8" r="58" fill="#ed9931" />
        <circle r="58" fill={gold} />
        <path d="M-42-8Q-36-37-8-42" stroke="#fff4b8" strokeWidth="7" />
        <path d="M0-33 11-11 35-8 18 9 21 33 0 22-21 33-18 9-35-8-11-11Z" fill={white} strokeWidth="6" />
      </g>
      <g transform="translate(391 232) rotate(7)">
        <path d="M-15-57Q0-82 15-57L71 38Q83 61 56 61H-56Q-83 61-71 38Z" fill={orange} />
        <path d="M0-21V10" strokeWidth="14" />
        <circle cy="34" r="8" fill={ink} stroke="none" />
      </g>
    </g>
  );
}

function GameChat() {
  const pad = 'M-92-78H92Q140-78 151-26L171 71Q179 120 133 114Q115 112 98 87L69 47H-69L-98 87Q-115 112-133 114Q-179 120-171 71L-151-26Q-140-78-92-78Z';
  return (
    <g>
      <g transform="translate(296 178) rotate(-8) scale(.92)">
        <rect x="-118" y="-90" width="61" height="31" rx="10" fill={purple} />
        <rect x="57" y="-90" width="61" height="31" rx="10" fill={purple} />
        <path d={pad} transform="translate(2 12)" fill="#8571c3" />
        <path d={pad} fill={white} />
        <path d="M-84-54V-32H-62V-10H-84V12H-106V-10H-128V-32H-106V-54Z" fill={ink} strokeWidth="5" />
        <path d="M-21-38h10m22 0h10" />
        {[-44, 44].map((x) => (
          <g key={x} transform={`translate(${x} 25)`}>
            <circle r="23" fill={purple} />
            <path d="M-10-2q1-7 9-9" stroke={white} strokeWidth="5" />
          </g>
        ))}
        <g strokeWidth="5">
          <circle cx="95" cy="-47" r="12" fill={gold} />
          <circle cx="95" cy="5" r="12" fill={mint} />
          <circle cx="69" cy="-21" r="12" fill={purple} />
          <circle cx="121" cy="-21" r="12" fill={orange} />
        </g>
      </g>
      <g transform="translate(246 79) rotate(9) scale(.91)">
        <path d="M-48-54H48Q70-54 70-32V27Q70 49 48 49H25V79L-13 49H-48Q-70 49-70 27V-32Q-70-54-48-54Z" fill={mint} />
        <path d="M-17-5v-11a17 17 0 0 1 34 0v11" strokeWidth="7" />
        <rect x="-27" y="-8" width="54" height="39" rx="8" fill={gold} strokeWidth="7" />
        <path d="M0 8v8" />
      </g>
    </g>
  );
}

function ChatSupport() {
  return (
    <g>
      <g transform="translate(287 121) rotate(-7)">
        <path d="M-94-76H94Q136-76 136-34V29Q136 71 94 71H-28L-85 111V71H-94Q-136 71-136 29V-34Q-136-76-94-76Z" fill={purple} />
        <circle cx="-71" cy="-5" r="39" fill={white} strokeWidth="7" />
        <path d="M-80-22-54-5-80 12Z" fill={ink} strokeWidth="5" />
        {[8, 16, 24, 12, 20, 10, 17, 7].map((height, i) => (
          <path key={i} d={`M${-6 + i * 16} ${-height - 17}v${height * 2}`} strokeWidth="9" />
        ))}
      </g>
      <g transform="translate(366 208) rotate(8)">
        <path d="M-54-65H54Q93-65 93-26V21Q93 60 54 60H48V93L0 60H-54Q-93 60-93 21V-26Q-93-65-54-65Z" fill={white} />
        <path d="M0 38C-98-18-34-68 0-32C34-68 98-18 0 38Z" fill="#ff687b" strokeWidth="7" />
        <path d="M-35-17q1-9 10-10" stroke="#ffced7" strokeWidth="6" />
      </g>
    </g>
  );
}

const illustrations = {
  ...moreIllustrations,
  ...mobileIllustrations,
  'youth-robux': <PrizeOffer />,
  'youth-gaming': <GameChat />,
  'youth-group-chat': <ChatSupport />,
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
  'social-safety': <CoffeeAd />,
  'boat-invoice': <BoatInvoice />,
  'footy-tickets': <FootyTickets />,
  'sim-swap': <SimSwap />,
  'mattress-sale': <MattressSale />,
  'louise-facebook': <LouiseAlbum />,
  'adelaide-atm': <CryptoAtm />,
  'maggie-romance': <RomanceCall />,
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
