import type { ReactNode } from 'react';

// Art is drawn around the centre of a 600 × 338 cover, at the same outline
// weight as the original series. Small details have to survive phone sizes.
const ink = '#181621';
const cream = '#fffdf4';
const coral = '#ff785e';
const red = '#ef5365';
const gold = '#ffcd54';
const mint = '#70debc';
const blue = '#85c9f9';
const lilac = '#b49bf9';
const navy = '#45416b';

function Type({ text, y = 0, size = 38, color = ink }: {
  text: string; y?: number; size?: number; color?: string;
}) {
  return <text y={y} textAnchor="middle" fill={color} fontFamily="Arial, sans-serif"
    fontSize={size} fontWeight="900" stroke="none">{text}</text>;
}

function Label({ text, bg = cream, width = 148 }: { text: string; bg?: string; width?: number }) {
  return (
    <g>
      <rect x={-width / 2 + 3} y="-27" width={width} height="69" rx="18" fill={ink} />
      <rect x={-width / 2} y="-35" width={width} height="68" rx="18" fill={bg} />
      <Type text={text} y={12} />
    </g>
  );
}

function Heart() {
  return <path d="M0 48C-100-9-34-85 0-42C35-85 100-9 0 48Z" fill={red} />;
}

function Coin() {
  return (
    <g>
      <circle cx="4" cy="6" r="48" fill="#e19436" />
      <circle r="48" fill={gold} />
      <path d="M-33-9Q-28-32-4-34" stroke="#fff5a9" strokeWidth="6" />
      <Type text="$" size={60} y={20} />
    </g>
  );
}

function Mobile({ children, screen = cream }: { children: ReactNode; screen?: string }) {
  return (
    <g>
      <rect x="-78" y="-127" width="168" height="265" rx="32" fill={navy} />
      <rect x="-85" y="-133" width="165" height="261" rx="31" fill={ink} />
      <rect x="-72" y="-120" width="139" height="234" rx="20" fill={screen} stroke="none" />
      <path d="M-27-118H24" strokeWidth="17" />
      {children}
      <path d="M-23 101H18" strokeWidth="6" />
    </g>
  );
}

function Window({ children }: { children: ReactNode }) {
  return (
    <g>
      <rect x="-129" y="-91" width="272" height="204" rx="23" fill={navy} />
      <rect x="-137" y="-100" width="273" height="203" rx="21" fill={cream} />
      <path d="M-137-55V-78Q-137-100-115-100H114Q136-100 136-78V-55Z" fill={lilac} />
      {[-109, -82, -55].map((x, i) => <circle key={x} cx={x} cy="-78" r="7" strokeWidth="4" fill={[coral, gold, mint][i]} />)}
      {children}
    </g>
  );
}

function Note({ children }: { children: ReactNode }) {
  return (
    <g>
      <path d="M-96-116H50L98-68V119H-96Z" fill={cream} />
      <path d="M50-115V-68H96" fill="#ddd8f6" />
      {children}
    </g>
  );
}

function House() {
  return (
    <g>
      <path d="M-85-10V82H85V-10L0-83Z" fill={cream} />
      <path d="M-110-13 0-104 110-13 92 7 0-67 -92 7Z" fill={coral} />
      <rect x="-59" y="7" width="45" height="75" rx="4" fill={gold} />
      <rect x="10" y="7" width="51" height="46" rx="3" fill={blue} />
      <path d="M35 8V51M12 30H60" strokeWidth="6" />
      <circle cx="-27" cy="46" r="4" fill={ink} stroke="none" />
    </g>
  );
}

function Bubble({ children, bg = cream }: { children: ReactNode; bg?: string }) {
  return (
    <g>
      <path d="M-70-51H70Q88-51 88-33V28Q88 46 70 46H-9L-48 78V46H-70Q-88 46-88 28V-33Q-88-51-70-51Z" fill={bg} />
      {children}
    </g>
  );
}

function Wallet() {
  return (
    <g transform="translate(300 161)">
      <g transform="translate(43 -8) rotate(13)">
        <rect x="-115" y="-76" width="230" height="152" rx="23" fill={gold} />
        <path d="M-111-43H111V-13H-111Z" fill={ink} stroke="none" />
        <path d="M81 40H20" strokeWidth="13" />
      </g>
      <g transform="translate(-56 6) rotate(-10)">
        <Mobile screen="#e2fcf5">
          <rect x="-61" y="-58" width="118" height="79" rx="14" fill={mint} strokeWidth="6" />
          <path d="M-43-32H-25M-44 1H-3M-20 62-6 75 20 44" strokeWidth="9" />
        </Mobile>
      </g>
      <g transform="translate(72 67) rotate(7)">
        <circle r="58" fill={cream} />
        <path d="M-25-10Q-19 0-25 10M-11-19Q1 0-11 19M4-26Q21 0 4 26M19-34Q41 0 19 34" strokeWidth="7" />
      </g>
    </g>
  );
}

function BootSearch() {
  return (
    <g transform="translate(287 166) rotate(-5)">
      <Window>
        <path d="M-94 49V-32H-28Q-24 0 12 15L46 22Q67 25 65 54Z" fill="#eda04a" />
        <rect x="-100" y="48" width="170" height="25" rx="10" fill={navy} />
        <path d="M-59-16-31-22M-53 3-19-6M-42 22-10 11" stroke={cream} strokeWidth="9" />
      </Window>
      <g transform="translate(95 18) rotate(-26)">
        <rect x="-15" y="32" width="30" height="103" rx="14" fill={coral} />
        <circle r="56" fill="#b6ecfa" />
        <path d="M-34-5Q-30-31-5-34" stroke="white" strokeWidth="8" />
        <Type text="?" size={68} y={25} />
      </g>
    </g>
  );
}

function Holiday() {
  return (
    <g transform="translate(302 166)">
      <circle cx="61" cy="-54" r="68" fill={gold} />
      <path d="M-158 78H152M-117 101H-59M20 105H125M-32 124H42" strokeWidth="9" />
      <path d="M69 9H113M89 9V80M114-21Q157-7 154 29H61Q61 0 106-17Z" fill={lilac} />
      <g transform="translate(-33 -11) scale(1.13)"><House /></g>
      <g transform="translate(100 -74) rotate(7) scale(.76)">
        <Bubble><path d="M-48-14H49M-48 12H12" strokeWidth="12" /></Bubble>
      </g>
    </g>
  );
}

function BankCall() {
  return (
    <g transform="translate(297 166)">
      <g transform="translate(-38 2) rotate(-10)">
        <Mobile screen="#c7f3e6">
          <path d="M-53-31-2-66 50-31ZM-48 32H46M-33-15V15M-3-15V15M28-15V15" fill={lilac} />
          <rect x="-32" y="53" width="60" height="32" rx="16" fill={red} stroke="none" />
          <path d="M-17 73V68Q-2 58 13 68V73" stroke={cream} strokeWidth="5" />
        </Mobile>
      </g>
      <g transform="translate(85 -26) rotate(9)">
        <Bubble><Type text="$780" size={51} y={15} /></Bubble>
      </g>
      <path d="M-143-64Q-172-33-148 8M-163-86Q-205-42-175 22" />
    </g>
  );
}

function BrokenPhone() {
  return (
    <g transform="translate(299 164)">
      <g transform="translate(-35 1) rotate(-11)">
        <Mobile screen="#a4d8fb">
          <path d="M-72 21-27-5-37-18-7-52-5-114M-35-19-69-42M-8-51 24-41 57-65M-25-4 23 43 11 70 48 108" strokeWidth="6" />
          <path d="M-46 85-18 51M-29 89-16 74" stroke={cream} strokeWidth="6" />
        </Mobile>
      </g>
      <g transform="translate(69 -14) rotate(9)">
        <Bubble bg={gold}><Type text="Mum?" y={12} size={45} /></Bubble>
      </g>
    </g>
  );
}

function GovernmentMail() {
  return (
    <g transform="translate(294 185) rotate(-6)">
      <path d="M-135-35 0-128 135-35V90H-135Z" fill="#7464ac" />
      <rect x="-108" y="-123" width="216" height="171" rx="15" fill={cream} />
      <Type text="myGov" y={-57} size={48} />
      <path d="M-67-31H61" strokeWidth="7" />
      <path d="M-135-35 0 32 135-35V91H-135Z" fill={lilac} />
      <path d="M-131 87-18 26Q0 16 18 26L131 87" fill="#d9cbfa" />
      <g transform="translate(113 37) rotate(11)">
        <circle r="49" fill={gold} />
        <Type text="!" y={27} size={75} />
      </g>
    </g>
  );
}

function Bike() {
  return (
    <g transform="translate(301 211)">
      {[-97, 97].map(x => <g key={x}><circle cx={x} r="63" fill={cream} strokeWidth="12" /><circle cx={x} r="7" fill={ink} /></g>)}
      <path d="M-97 0-40-85-6 0H-97M-42-78H65L97 0M-6 0 65-78M65-78 58-103H96M-40-85-47-103" strokeWidth="15" />
      <path d="M-97 0-40-85-6 0H-97M-42-78H65L97 0M-6 0 65-78M65-78 58-103" stroke={mint} strokeWidth="6" />
      <circle cx="-6" r="11" fill={gold} />
      <path d="M-63-102H-27" strokeWidth="15" />
      <g transform="translate(-29 -135) rotate(-8)">
        <Label text="$180" bg={gold} width={128} />
      </g>
    </g>
  );
}

function Refund() {
  return (
    <g transform="translate(300 163)">
      <g transform="rotate(-7)">
        <rect x="-132" y="-80" width="264" height="165" rx="21" fill={navy} />
        <rect x="-136" y="-88" width="264" height="165" rx="21" fill={cream} />
        <path d="M-130-46H123" strokeWidth="18" />
        <Type text="+$300" size={62} y={36} />
      </g>
      <path d="M-80-91Q2-172 101-97L126-119 142-54 67-55 84-74Q12-121-65-74Z" fill={mint} />
      <path d="M79 83Q-2 165-103 94L-127 118-144 50-71 51-86 71Q-14 117 62 66Z" fill={red} />
    </g>
  );
}

function Booking() {
  return (
    <g transform="translate(304 169) rotate(-6)">
      <rect x="-45" y="-124" width="90" height="54" rx="14" fill="#cfd5df" />
      <rect x="-140" y="-83" width="280" height="192" rx="27" fill="#c36c47" />
      <rect x="-144" y="-91" width="280" height="188" rx="24" fill={gold} />
      {[-87, 78].map(x => <rect key={x} x={x-11} y="-90" width="22" height="185" fill={coral} />)}
      <g transform="translate(-16 0) rotate(-10)">
        <rect x="-53" y="-50" width="106" height="106" rx="16" fill={cream} />
        <path d="M-48-16H48M-27-63V-41M25-63V-41M-25 17-7 34 25 4" />
      </g>
      <g transform="translate(126 -77) rotate(13)">
        <circle r="44" fill={lilac} />
        <Type text="?" size={61} y={21} />
      </g>
    </g>
  );
}

function Backup() {
  return (
    <g transform="translate(296 166)">
      <g transform="rotate(-7)">
        <rect x="-133" y="-101" width="252" height="208" rx="25" fill={navy} />
        <path d="M-110-77H92V49H-110Z" fill={cream} />
        <path d="M-95 30-38-54 16 30ZM-38-54 9-52 72 30H16Z" fill={gold} strokeWidth="6" />
        <path d="M-59 30-37-5-18 30Z" fill={coral} strokeWidth="5" />
        <path d="M-103 79H-63" stroke={mint} />
      </g>
      <g transform="translate(89 47) rotate(8)">
        <rect x="-42" y="-81" width="84" height="95" rx="38" fill="none" strokeWidth="22" />
        <rect x="-42" y="-81" width="84" height="95" rx="38" fill="none" stroke={cream} strokeWidth="8" />
        <rect x="-65" y="-31" width="130" height="109" rx="18" fill={coral} />
        <circle r="12" cy="14" fill={ink} />
        <path d="M0 21V46" strokeWidth="13" />
      </g>
    </g>
  );
}

function TaxReturn() {
  return (
    <g transform="translate(279 166) rotate(-10)">
      <Note>
        <g transform="translate(-20 -42)"><Type text="TAX" y={-4} size={43} /></g>
        <path d="M-65-18H54M-65 11H34M-65 40H36M-65 79H-29" strokeWidth="9" />
      </Note>
      <g transform="translate(94 43) rotate(14) scale(.95)"><House /></g>
    </g>
  );
}

function Concert() {
  return (
    <g transform="translate(302 166)">
      {[-17, 8].map((angle, n) => (
        <g key={angle} transform={'translate(0 '+(n ? 32 : -42)+') rotate('+angle+')'}>
          <path d="M-130-61H130Q145-61 145-46V-21A21 21 0 0 0 145 21V46Q145 61 130 61H-130Q-145 61-145 46V21A21 21 0 0 0-145-21V-46Q-145-61-130-61Z" fill={n ? gold : lilac} />
          <path d="M65-56V56" strokeDasharray="9 14" strokeWidth="6" />
          <path d="M85-32V32M96-32V32M111-32V32" strokeWidth="5" />
          <path d="M-65 17V-27L-6-37V9M-65-11-6-21" strokeWidth="10" />
          <ellipse cx="-78" cy="22" rx="16" ry="11" fill={ink} />
          <ellipse cx="-19" cy="14" rx="16" ry="11" fill={ink} />
        </g>
      ))}
      <g transform="translate(111 -92) rotate(12) scale(.8)"><Heart /></g>
    </g>
  );
}

function Caravan() {
  return (
    <g transform="translate(289 180)">
      <path d="M95 63H179V55M155 69V95M-131 74V95" />
      <path d="M-143 41V-34Q-143-103-73-103H49Q109-103 128-35L142 31Q151 73 110 73H-111Q-143 73-143 41Z" fill={cream} />
      <path d="M-143 18H138L142 31Q151 73 110 73H-111Q-143 73-143 41Z" fill={mint} />
      <rect x="-117" y="-67" width="103" height="63" rx="12" fill={blue} />
      <path d="M-67-65V-7M-98-33-85-46" />
      <rect x="19" y="-65" width="65" height="138" rx="10" fill={gold} />
      <path d="M64 7V22" />
      <circle cx="-65" cy="73" r="38" fill={navy} />
      <circle cx="-65" cy="73" r="17" fill={cream} strokeWidth="6" />
      <g transform="translate(87 -91) rotate(10)"><Label text="ABN" width={126} bg="#ffacbe" /></g>
    </g>
  );
}

function Job() {
  return (
    <g transform="translate(289 176) rotate(-6)">
      <rect x="-51" y="-119" width="102" height="61" rx="17" strokeWidth="18" />
      <rect x="-133" y="-78" width="273" height="178" rx="24" fill={lilac} />
      <path d="M-136 0V-61Q-136-85-111-85H116Q142-85 142-61V0Q0 64-136 0Z" fill={navy} />
      <rect x="-23" y="9" width="46" height="44" rx="8" fill={gold} />
      <g transform="translate(116 61) rotate(14) scale(1.2)"><Coin /></g>
      <path d="M103-105V-34M78-56 103-29 129-56" strokeWidth="12" />
    </g>
  );
}

function Vote() {
  return (
    <g transform="translate(296 164)">
      <g transform="translate(-24 -15) rotate(-7) scale(1.5)">
        <Bubble bg={cream}><Type text="VOTE" size={46} y={14} /></Bubble>
      </g>
      <g transform="translate(83 53) rotate(-15)">
        <path d="M-37 9V-62A15 15 0 0 1-7-62V-18Q6-28 18-11Q33-17 44-1Q68-2 68 20V43Q68 69 46 79H-25L-72 25Q-86 4-66-2Q-56-7-37 9Z" fill="#ffd3ab" />
        <rect x="-30" y="74" width="88" height="28" rx="6" fill={mint} />
        <path d="M-6-17V-6M19-9V-1M43 0V9" strokeWidth="6" />
      </g>
    </g>
  );
}

function Rental() {
  return (
    <g transform="translate(300 170)">
      {[-1, 1].map(i => (
        <g key={i} transform={'translate('+(i*71)+' -9) rotate('+(i*11)+')'}>
          <rect x="-85" y="-96" width="170" height="190" rx="14" fill={cream} />
          <rect x="-69" y="-78" width="138" height="114" rx="6" fill="#caf3ff" strokeWidth="5" />
          <g transform="translate(0 -14) scale(.59)"><House /></g>
          <path d="M-55 65H-24M2 65H51" />
        </g>
      ))}
      <g transform="translate(-1 98) rotate(16)">
        <path d="M-22-36A41 41 0 1 0-22 14H16V32H39V14H75V-15H-22Z" fill={gold} />
        <circle cx="-52" cy="-11" r="11" fill={cream} />
      </g>
    </g>
  );
}

function Investor() {
  return (
    <g transform="translate(295 161) rotate(-5)">
      <Window>
        <path d="M-109 70V-24M-109 70H99" stroke="#bdb9cf" />
        <path d="M-88 41-46 5-6 27 56-24M25-24H56V8" stroke={ink} strokeWidth="18" />
        <path d="M-88 41-46 5-6 27 56-24M25-24H56V8" stroke={mint} strokeWidth="7" />
      </Window>
      <g transform="translate(103 67) rotate(9) scale(1.33)"><Coin /></g>
      <path d="M112-111V-148" />
      <path d="M112-103V-35Q112-3 82-3Q56-3 56-30V-40L70-33" strokeWidth="10" />
      <circle cx="112" cy="-104" r="12" fill={gold} />
    </g>
  );
}

function GiftCard() {
  return (
    <g transform="translate(298 173) rotate(8)">
      <g transform="translate(-12 -29) rotate(-21)">
        <rect x="-130" y="-84" width="260" height="168" rx="21" fill={mint} />
        <path d="M-126-53H126" strokeWidth="19" />
      </g>
      <rect x="-127" y="-68" width="270" height="167" rx="20" fill={coral} />
      <path d="M-123-10H139V19H-123ZM-74-67H-44V99H-74Z" fill={cream} />
      <path d="M-60 4C-142-41-102-76-60-14C-16-76 25-40-60 4Z" fill={red} />
      <circle cx="-60" cy="3" r="16" fill={gold} />
      <g transform="translate(58 59)"><Type text="GIFT" size={38} y={10} /></g>
    </g>
  );
}

function Rewards() {
  return (
    <g transform="translate(294 162) rotate(-9)">
      <path d="M-126-53H99L117 109H-141Z" fill={gold} />
      <path d="M-72-35V-67A57 57 0 0 1 42-67V-35" strokeWidth="13" />
      <circle cx="-71" cy="-36" r="9" fill={cream} />
      <circle cx="42" cy="-36" r="9" fill={cream} />
      <g transform="translate(62 34) rotate(23)">
        <rect x="-110" y="-72" width="217" height="143" rx="17" fill={blue} />
        <path d="M-79-16-53-16-28-5 59-5Q87-3 81 10Q72 20 48 20H19L-12 53H-32L-17 18H-58ZM-22-5-41-42H-21L18-5Z" fill={cream} strokeWidth="6" />
      </g>
    </g>
  );
}

function Remote() {
  return (
    <g transform="translate(298 173)">
      <rect x="-131" y="-103" width="262" height="187" rx="15" fill={navy} />
      <rect x="-112" y="-84" width="224" height="148" rx="6" fill={mint} strokeWidth="6" />
      <path d="M-164 80H164Q163 109 137 109H-138Q-163 109-164 80Z" fill={cream} />
      <path d="M-26 85H26" />
      <path d="M-68 34A61 61 0 0 1 39-30" strokeDasharray="8 18" strokeWidth="10" />
      <g transform="translate(36 -22) rotate(-14)">
        <path d="M-2-18 74 36 40 43 52 81 29 89 18 50-8 68Z" fill={cream} />
      </g>
      <g transform="translate(101 -64) scale(.74)">
        <Bubble bg={gold}><Type text="?" size={73} y={24} /></Bubble>
      </g>
    </g>
  );
}

function Kelpie() {
  return (
    <g transform="translate(300 170) rotate(-7)">
      <rect x="-127" y="-118" width="254" height="247" rx="14" fill={cream} />
      <rect x="-108" y="-99" width="216" height="190" rx="6" fill={mint} strokeWidth="5" />
      <path d="M-57 87L-46 35H46L59 87" fill="#4e4052" />
      <path d="M-57 55Q0 82 57 55L62 74Q0 101-62 74Z" fill={red} strokeWidth="6" />
      <path d="M-71-15Q-104-57-83-126Q-40-104-30-66Q0-77 30-66Q40-104 83-126Q104-57 71-15
        C93 23 52 66 0 66C-52 66-93 23-71-15Z" fill="#4e4052" />
      <path d="M-69-47Q-78-65-74-96L-52-62ZM69-47Q78-65 74-96L52-62Z" fill="#ee9967" strokeWidth="5" />
      <path d="M-42-28L-30-31M42-28L30-31" stroke="#fec589" strokeWidth="9" />
      {[-1, 1].map(i => (
        <g key={i} transform={'translate('+(i*35)+' -5)'}>
          <ellipse rx="10" ry="12" fill={ink} strokeWidth="5" />
          <circle cx="2" cy="-4" r="4" fill={cream} stroke="none" />
        </g>
      ))}
      <ellipse cy="34" rx="38" ry="29" fill="#faca93" strokeWidth="5" />
      <path d="M-16 17Q-16 7 0 8Q16 7 16 17Q0 41-16 17Z" fill={ink} strokeWidth="4" />
      <path d="M0 27V35Q8 48 18 37M0 35Q-8 48-18 37" strokeWidth="5" />
      <g transform="translate(90 66) rotate(19) scale(.85)"><Heart /></g>
    </g>
  );
}

function Flood() {
  return (
    <g transform="translate(294 175)">
      <g transform="translate(-19 -11) scale(1.12)"><House /></g>
      <path d="M-160 31Q-131 57-99 31Q-68 57-36 31Q-3 57 29 31Q60 57 92 31Q126 57 158 31
        V86Q128 112 96 86Q64 112 32 86Q0 112-32 86Q-64 112-96 86Q-128 112-160 86Z" fill={blue} />
      <path d="M-122 72Q-111 69-99 60Q-68 86-36 60Q-3 86 29 60Q60 86 92 60Q110 73 122 73" stroke="#ebfbff" strokeWidth="8" />
      <g transform="translate(83 -78) rotate(9) scale(.86)">
        <Bubble><g transform="scale(.57)"><Heart /></g></Bubble>
      </g>
    </g>
  );
}

function Fundraiser() {
  return (
    <g transform="translate(292 177) rotate(-6)">
      <path d="M-71-63Q-71-39-93-32Q-109-25-109-2V85Q-109 117-77 117H77Q109 117 109 85V-2
        Q109-25 93-32Q71-39 71-63Z" fill="#c4f1ee" />
      <g transform="translate(24 8) scale(.88)"><Coin /></g>
      <g transform="translate(-57 56) rotate(-12) scale(.94)"><Coin /></g>
      <g transform="translate(55 64) rotate(18) scale(.91)"><Coin /></g>
      <rect x="-91" y="-78" width="182" height="36" rx="9" fill={lilac} />
      <path d="M-61-58H60" strokeWidth="8" />
      <g transform="translate(-19 -103) rotate(20) scale(.92)"><Coin /></g>
      <g transform="translate(-4 42) rotate(8)">
        <rect x="-73" y="-52" width="146" height="104" rx="13" fill={cream} strokeWidth="7" />
        <g transform="scale(.7)"><Heart /></g>
      </g>
      <path d="M-88 11V-6Q-87-16-79-16" stroke={cream} />
    </g>
  );
}

function Appeal() {
  return (
    <g transform="translate(287 163) rotate(-9)">
      <Note>
        <path d="M-45-87H-21V-67H-1V-43H-21V-23H-45V-43H-65V-67H-45Z" fill={coral} strokeWidth="6" />
        <path d="M-63 2H63M-63 27H45M-63 52H-4" strokeWidth="8" />
        <path d="M-67 86Q-36 60-49 85Q-30 77-32 88L-13 82" stroke={navy} strokeWidth="6" />
      </Note>
      <g transform="translate(86 36) rotate(21)">
        <circle r="62" fill={mint} />
        <circle r="48" fill={cream} strokeWidth="5" />
        <path d="M46 45L87 86Q98 97 87 108Q76 119 65 108L24 67Z" fill={gold} transform="translate(8 -9)" />
        <Type text="?" y={25} size={76} />
      </g>
    </g>
  );
}

function Charity() {
  return (
    <g transform="translate(298 165)">
      <g transform="translate(63 -20) rotate(13) scale(.85)">
        <Window>
          <g transform="translate(-5 20) scale(.95)"><Heart /></g>
        </Window>
      </g>
      <g transform="translate(-52 9) rotate(-10) scale(.92)">
        <Window>
          <circle cx="-87" cy="19" r="32" fill={gold} />
          <path d="M-30-4H85M-30 21H50M-108 71H4" />
        </Window>
      </g>
      <g transform="translate(74 65) rotate(5)">
        <path d="M-56-19V-62Q-56-77-40-77H-22Q-6-77-6-62V-19Z" fill={mint} />
        <path d="M-53-57H-9" strokeWidth="6" />
        <path d="M4-18 25-75Q33-96 55-87Q74-78 65-58L47-12Z" fill={gold} />
        <path d="M25-62L39-54M17-42L29-34" strokeWidth="6" />
        <path d="M-83-21H83L68 61H-68Z" fill="#ffba7e" />
        <g transform="translate(0 19) scale(.48)"><Heart /></g>
      </g>
    </g>
  );
}

function Learn() {
  return (
    <g transform="translate(291 169) rotate(-6)">
      <path d="M-125 18V-5A125 125 0 0 1 125-5V18H96V-5A96 96 0 0 0-96-5V18Z" fill={lilac} />
      {[-1, 1].map(i => (
        <g key={i} transform={'scale('+i+' 1)'}>
          <rect x="106" y="-12" width="48" height="92" rx="24" fill={navy} />
          <rect x="82" y="-22" width="42" height="114" rx="18" fill={lilac} />
          <path d="M96-3V39" stroke="#e9dcff" strokeWidth="6" />
        </g>
      ))}
      <path d="M-60 15A60 60 0 0 0 60 15M0 78V115M-37 115H37" strokeWidth="13" />
      <rect x="-40" y="-64" width="80" height="119" rx="40" fill={gold} />
      <path d="M-38-25H-17M-38-5H-17M-38 15H-17M38-25H17M38-5H17M38 15H17" strokeWidth="6" />
      <g transform="translate(108 -68) rotate(14) scale(.79)">
        <Bubble bg={coral}><path d="M-17-31 35-2-17 26Z" fill={cream} strokeWidth="6" /></Bubble>
      </g>
    </g>
  );
}

function KoalaOnAir() {
  return (
    <>
      <g transform="translate(268 171) rotate(-6)">
        <path d="M-118-10V-28A118 110 0 0 1 118-28V-10H96V-28A96 88 0 0 0-96-28V-10Z" fill={mint} />
        {[-1, 1].map((side) => (
          <g key={side} transform={`scale(${side} 1)`}>
            <circle cx="96" cy="-39" r="56" fill="#abbad1" />
            <circle cx="96" cy="-39" r="35" fill={cream} strokeWidth="6" />
            <path d="M76-31Q87-52 106-41Q116-32 104-16L78-9" fill="#ffaf9e" stroke="none" />
          </g>
        ))}
        <path d="M-105 33Q-102-77-29-79L-41-98Q-11-99 0-85L16-100L20-81Q93-79 104 30C115 127-116 130-105 33Z" fill="#bfcee1" />
        <ellipse cx="2" cy="55" rx="56" ry="34" fill={cream} stroke="none" />
        {[-1, 1].map((side) => (
          <g key={side} transform={`scale(${side} 1)`}>
            <path d="M37 5Q47-12 58 5" />
            <ellipse cx="61" cy="25" rx="15" ry="8" stroke="none" fill="#fc8d83" />
            <rect x="107" y="-27" width="36" height="81" rx="18" fill={navy} />
            <rect x="88" y="-34" width="36" height="99" rx="17" fill={mint} />
            <path d="M101-17V10" stroke={cream} strokeWidth="6" />
          </g>
        ))}
        <path d="M-20 59Q0 79 20 59" strokeWidth="7" />
        <path d="M-22 20Q-18-14 0-14Q18-14 22 20Q26 45 0 45Q-26 45-22 20Z" fill={ink} />
        <path d="M-10 14Q-9 5-4 2" stroke="#748199" strokeWidth="6" />
      </g>
      <g transform="translate(409 216)">
        <path d="M0 44V75M-29 75H29" strokeWidth="12" />
        <g transform="rotate(-19)">
          <path d="M-48-1A48 48 0 0 0 48-1" strokeWidth="11" />
          <rect x="-32" y="-62" width="64" height="91" rx="32" fill={gold} />
          <path d="M-30-31H-15M-30-12H-15M30-31H15M30-12H15" strokeWidth="6" />
        </g>
      </g>
    </>
  );
}

export const moreIllustrations = {
  'wallet-payments': <Wallet />,
  'website-check': <BootSearch />,
  'scams-australia': <Holiday />,
  'bank-callback': <BankCall />,
  'family-message': <BrokenPhone />,
  'mygov-warning': <GovernmentMail />,
  'payid-upgrade': <Bike />,
  'unexpected-deposit': <Refund />,
  'real-booking': <Booking />,
  'real-broome': <Backup />,
  'real-footscray': <TaxReturn />,
  'real-concert': <Concert />,
  'real-caravan': <Caravan />,
  'real-payday': <Job />,
  'real-vote': <Vote />,
  'real-rental': <Rental />,
  'real-recovery': <Investor />,
  'real-julian': <GiftCard />,
  'real-rewards': <Rewards />,
  'real-sylvie': <Remote />,
  'real-tipsy': <Kelpie />,
  'real-flood': <Flood />,
  'real-family': <Fundraiser />,
  'real-appeal': <Appeal />,
  'real-canberra': <Charity />,
  'learn-more': <Learn />,
  'australian-creators': <KoalaOnAir />,
};
