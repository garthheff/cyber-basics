/** Original illustrations shared by the topic cards and lesson headings. */
const colours = { lock: '#d7ceff', mail: '#bddffb', browser: '#a6e4d6', email: '#ffd39f' };

export default function Artwork({ kind }: { kind: keyof typeof colours }) {
  return (
    <svg
      className="art"
      viewBox="0 0 260 180"
      fill="none"
      stroke="#242449"
      strokeWidth="3.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path
        d="M40 96C37 39 91 8 148 14s93 54 69 104c-22 45-75 50-110 46-38-4-65-23-67-68Z"
        fill={colours[kind]}
        stroke="none"
      />
      <path
        d="M34 53q11 0 12-12 1 12 12 12-11 1-12 12-1-11-12-12Zm164 81q8 0 9-9 1 9 9 9-8 1-9 9-1-8-9-9Z"
        fill="#fff"
        strokeWidth="2.6"
      />
      <path d="M213 62h14m-7-7v14M42 118H30m6-6v12" strokeWidth="3" />
      <circle cx="195" cy="29" r="4" fill="#ffd25c" strokeWidth="2.5" />
      <circle cx="58" cy="146" r="3" fill="#fff" strokeWidth="2" />
      <ellipse cx="133" cy="159" rx="66" ry="7" fill="#29205a" opacity=".12" stroke="none" />
      {kind === 'lock' ? (
        <>
          <g transform="rotate(-9 128 92)">
            <path d="M88 85V61a37 37 0 0 1 74 0v24" strokeWidth="22" />
            <path d="M88 85V61a37 37 0 0 1 74 0v24" stroke="#aaa1fd" strokeWidth="15" />
            <path d="M87 61a38 38 0 0 1 53-36" stroke="white" strokeWidth="5" />
            <rect x="72" y="76" width="119" height="80" rx="16" fill="#ea9135" />
            <rect x="66" y="69" width="119" height="80" rx="16" fill="#ffcc50" />
            <path d="M76 98v-9q0-10 10-10h19" stroke="#fff1b0" strokeWidth="5" />
            <path d="M119 111a12 12 0 1 1 13 0l3 20h-19Z" fill="#302c5d" />
          </g>
          <g transform="rotate(8 177 89)">
            <rect x="145" y="72" width="72" height="34" rx="9" fill="#5742ce" />
            <rect x="142" y="68" width="72" height="34" rx="9" fill="white" />
            {[159, 178, 197].map((x) => (
              <path
                key={x}
                transform={`translate(${x} 85)`}
                d="M0-6V6M-5-3 5 3M-5 3 5-3"
                strokeWidth="2.8"
              />
            ))}
          </g>
        </>
      ) : kind === 'browser' ? (
        <>
          <g transform="rotate(-8 129 94)">
            <rect x="59" y="43" width="141" height="103" rx="12" fill="#35a697" />
            <rect x="54" y="36" width="141" height="103" rx="12" fill="#fffcf4" />
            <path d="M54 63V48q0-12 12-12h117q12 0 12 12v15Z" fill="#6edac4" />
            {[69, 81, 93].map((x) => (
              <circle key={x} cx={x} cy="50" r="2.9" stroke="none" fill="#242449" />
            ))}
            <path d="M72 82h57M72 96h39M72 110h26" stroke="#a8a6cf" strokeWidth="6" />
          </g>
          <path
            d="M205 116a40 40 0 1 1-43-43c-1 10 4 18 15 19 1 10 9 16 18 14 1 5 4 9 10 10Z"
            fill="#f6b559"
          />
          <path d="M138 110q2-12 13-17" stroke="#ffe6ac" strokeWidth="5" />
          {[
            [150, 125],
            [173, 134],
            [178, 113],
            [159, 104],
            [187, 77],
            [203, 91],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="4" fill="#754336" strokeWidth="2" />
          ))}
        </>
      ) : kind === 'email' ? (
        <>
          <g transform="rotate(-10 122 94)">
            <rect x="54" y="50" width="141" height="99" rx="12" fill="#6756cb" />
            <rect x="49" y="44" width="141" height="99" rx="12" fill="#a79bff" />
            <path d="m53 139 59-47q8-6 16 0l58 47q-3 4-9 4H61q-5 0-8-4Z" fill="#c1b8ff" />
            <path d="m51 50 61 51q8 6 16 0l60-51q-3-6-10-6H61q-7 0-10 6Z" fill="#fffdf6" />
            <path d="M81 57h61" stroke="#d8d2fe" strokeWidth="5" />
          </g>
          <g transform="rotate(9 177 111)">
            <path d="M177 64q18 12 40 13v28q0 33-40 51-40-18-40-51V77q22-1 40-13Z" fill="#54c9ac" />
            <path d="M147 105V86q15-2 30-10" stroke="#bcfff1" strokeWidth="5" />
            <path d="M171 111a12 12 0 1 1 12 0l3 17h-18Z" fill="#fff" />
          </g>
          <path d="m129 28-4-11m16 11 5-10" />
        </>
      ) : (
        <>
          <g transform="rotate(-10 124 98)">
            <path d="m57 82 63-49q6-5 12 0l62 49v57q0 10-10 10H67q-10 0-10-10Z" fill="#ef744e" />
            <rect x="75" y="39" width="100" height="88" rx="6" fill="#fffcf4" />
            <path d="M89 58h57M89 71h49M89 84h24" stroke="#aaa6cf" strokeWidth="5" />
            <path d="m57 82 69 41 68-41v57q0 10-10 10H67q-10 0-10-10Z" fill="#ffb68b" />
            <path d="m60 146 58-38q7-5 15 0l58 38q-3 3-8 3H67q-5 0-7-3Z" fill="#ff956d" />
          </g>
          <path d="m170 100 34 35" strokeWidth="19" />
          <path d="m170 100 34 35" stroke="#6957e5" strokeWidth="12" />
          <circle cx="151" cy="80" r="39" fill="#9b8aff" />
          <circle cx="151" cy="80" r="31" fill="#f7faff" />
          <path d="M131 75q2-11 14-15" stroke="#b8ddf7" strokeWidth="5" />
          <path d="M151 65v18m0 10v1" strokeWidth="7" />
          <path d="m88 30-6-12m-5 21-11-5" strokeWidth="4" />
        </>
      )}
    </svg>
  );
}
