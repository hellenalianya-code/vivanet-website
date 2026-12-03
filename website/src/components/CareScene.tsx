/** Vivanet Care illustration: an engineer servicing a meeting room while a remote health check runs. */
export default function CareScene() {
  const checks = ['Camera', 'Microphones', 'Display', 'Room controller'];
  return (
    <div className="care-scene">
      <svg viewBox="0 0 560 420" role="img" aria-label="Illustration: a Vivanet engineer adjusting a meeting room video bar while a health check shows every system working">
        <defs>
          <linearGradient id="cs-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--cs-wall1)" />
            <stop offset="1" stopColor="var(--cs-wall2)" />
          </linearGradient>
          <linearGradient id="cs-screen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0E1B33" />
            <stop offset="1" stopColor="#1B3160" />
          </linearGradient>
          <linearGradient id="cs-shirt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1F4FD8" />
            <stop offset="1" stopColor="#173DAA" />
          </linearGradient>
          <clipPath id="cs-clip"><rect width="560" height="420" rx="18" /></clipPath>
        </defs>
        <g clipPath="url(#cs-clip)">
          {/* room */}
          <rect width="560" height="420" fill="url(#cs-wall)" />
          <rect x="0" y="352" width="560" height="68" fill="var(--cs-floor)" />
          <rect x="0" y="350" width="560" height="4" fill="var(--cs-skirt)" />
          {/* wall panel behind the screen */}
          <rect x="62" y="70" width="296" height="214" rx="10" fill="var(--cs-panel)" />
          <rect x="62" y="70" width="296" height="214" rx="10" fill="none" stroke="#F7C873" strokeOpacity=".45" strokeWidth="2" className="cs-glow" />

          {/* video bar */}
          <g className="cs-bar">
            <rect x="150" y="92" width="120" height="18" rx="9" fill="#1C2430" />
            <circle cx="210" cy="101" r="6" fill="#0B0F15" stroke="#3A4656" strokeWidth="2" />
            <circle cx="210" cy="101" r="2.2" fill="#4FA3FF" />
            <circle cx="170" cy="101" r="3.5" fill="#0B0F15" />
            <circle cx="250" cy="101" r="3.5" fill="#0B0F15" />
            <circle cx="232" cy="101" r="1.6" fill="#3DDC84" className="cs-led" />
          </g>

          {/* display with the health check */}
          <rect x="84" y="118" width="252" height="148" rx="8" fill="#0B0F15" />
          <rect x="90" y="124" width="240" height="136" rx="4" fill="url(#cs-screen)" />
          <text x="104" y="146" fill="#9FB3D9" fontSize="10" fontWeight="600" letterSpacing=".08em">VIVANET CARE · ROOM CHECK</text>
          {checks.map((c, i) => (
            <g key={c} className="cs-check" style={{ animationDelay: `${0.5 + i * 0.7}s` }}>
              <rect x="104" y={158 + i * 22} width="212" height="17" rx="5" fill="#ffffff" fillOpacity=".06" />
              <circle cx="114" cy={166.5 + i * 22} r="6" fill="#3DDC84" />
              <path d={`M110.8 ${166.5 + i * 22} l2.3 2.4 4.2-4.6`} fill="none" stroke="#06140C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <text x="126" y={170 + i * 22} fill="#E6EBF0" fontSize="10.5">{c}</text>
              <text x="306" y={170 + i * 22} fill="#3DDC84" fontSize="9.5" fontWeight="600" textAnchor="end">OK</text>
            </g>
          ))}
          <rect x="84" y="266" width="252" height="3" fill="#000" fillOpacity=".15" />

          {/* conference table edge + laptop */}
          <path d="M20 318 h250 l14 22 H6 z" fill="#8A5A3B" />
          <path d="M6 340 h278 v8 H6 z" fill="#6E4630" />
          <g>
            <path d="M70 314 l8 -52 h96 l-8 52 z" fill="#2A3442" />
            <path d="M76 308 l6.6 -42 h86 l-6.6 42 z" fill="#14233F" />
            <rect x="88" y="274" width="44" height="4" rx="2" fill="#4FA3FF" fillOpacity=".8" />
            <rect x="86" y="284" width="64" height="3" rx="1.5" fill="#9FB3D9" fillOpacity=".5" />
            <rect x="85" y="292" width="54" height="3" rx="1.5" fill="#9FB3D9" fillOpacity=".5" />
            <rect x="84" y="300" width="38" height="3" rx="1.5" fill="#3DDC84" fillOpacity=".8" />
            <path d="M60 314 h120 l-6 6 H54 z" fill="#3A4656" />
          </g>

          {/* step stool */}
          <rect x="368" y="322" width="74" height="10" rx="3" fill="#E9A23B" />
          <path d="M374 332 l-6 22 M436 332 l6 22 M380 344 h50" stroke="#C7831F" strokeWidth="5" strokeLinecap="round" />

          {/* toolbox */}
          <g>
            <rect x="462" y="318" width="72" height="36" rx="5" fill="#D9412B" />
            <rect x="462" y="318" width="72" height="10" rx="4" fill="#B5321F" />
            <path d="M484 318 v-8 h28 v8" fill="none" stroke="#2A3442" strokeWidth="4" strokeLinejoin="round" />
            <rect x="492" y="330" width="12" height="6" rx="2" fill="#2A3442" />
          </g>

          {/* engineer */}
          <g className="cs-eng">
            {/* legs */}
            <path d="M393 258 L388 320" stroke="#26303D" strokeWidth="17" strokeLinecap="round" />
            <path d="M414 258 L420 320" stroke="#1F2833" strokeWidth="17" strokeLinecap="round" />
            <path d="M378 324 h20 a4 4 0 0 1 0 0 v-6 h-14 a8 8 0 0 0 -6 6z" fill="#111821" />
            <path d="M412 324 h22 a6 6 0 0 0 -6 -6 h-16z" fill="#111821" />
            {/* back arm (holding tablet) */}
            <path d="M424 190 Q438 222 428 250" fill="none" stroke="#173DAA" strokeWidth="15" strokeLinecap="round" />
            <path d="M428 250 l-6 8" stroke="#7A4A2E" strokeWidth="10" strokeLinecap="round" />
            <rect x="404" y="246" width="26" height="34" rx="4" fill="#1C2430" transform="rotate(-14 417 263)" />
            <rect x="408" y="250" width="18" height="24" rx="2" fill="#3DDC84" fillOpacity=".85" transform="rotate(-14 417 263)" />
            {/* torso */}
            <path d="M378 196 q0 -20 26 -22 q26 2 26 22 v62 q-26 8 -52 0z" fill="url(#cs-shirt)" />
            <path d="M396 176 l8 12 8 -12" fill="none" stroke="#E6EBF0" strokeWidth="3" strokeLinejoin="round" />
            <rect x="386" y="214" width="20" height="5" rx="2.5" fill="#fff" fillOpacity=".9" />
            {/* lanyard + badge */}
            <path d="M398 180 L404 226 L410 180" fill="none" stroke="#3DDC84" strokeWidth="2" />
            <rect x="398" y="226" width="12" height="15" rx="2" fill="#fff" />
            <rect x="400" y="229" width="8" height="2" fill="#1F4FD8" />
            <rect x="378" y="252" width="52" height="8" rx="3" fill="#1C2430" />
            {/* raised arm with screwdriver */}
            <g className="cs-arm">
              <path d="M384 192 Q350 176 324 150" fill="none" stroke="#1F4FD8" strokeWidth="15" strokeLinecap="round" />
              <path d="M324 150 Q306 132 290 122" fill="none" stroke="#7A4A2E" strokeWidth="10" strokeLinecap="round" />
              <circle cx="288" cy="121" r="7.5" fill="#7A4A2E" />
              <path d="M284 117 l-12 -7" stroke="#E9A23B" strokeWidth="6" strokeLinecap="round" />
              <path d="M272 110 l-8 -4.5" stroke="#B8C2CF" strokeWidth="2.5" strokeLinecap="round" />
            </g>
            {/* head */}
            <rect x="397" y="160" width="14" height="16" rx="5" fill="#6B3F26" />
            <circle cx="404" cy="146" r="20" fill="#7A4A2E" />
            <path d="M386 140 q2 -22 22 -22 q16 1 18 18 q-10 -6 -22 -4 q-10 2 -18 8z" fill="#1A1410" />
            <circle cx="418" cy="148" r="4" fill="#6B3F26" />
            <path d="M388 150 q-2 6 2 10" fill="none" stroke="#5A331F" strokeWidth="2" strokeLinecap="round" />
            <circle cx="392" cy="144" r="1.8" fill="#1A1410" />
          </g>

          {/* floating status chips */}
          <g className="cs-chip cs-chip1">
            <rect x="420" y="70" width="122" height="34" rx="17" fill="var(--cs-chip)" stroke="var(--cs-chip-line)" />
            <circle cx="440" cy="87" r="5" fill="#3DDC84" className="cs-led" />
            <text x="452" y="91" fill="var(--cs-chip-text)" fontSize="11" fontWeight="600">Monitored 24/7</text>
          </g>
          <g className="cs-chip cs-chip2">
            <rect x="440" y="196" width="114" height="34" rx="17" fill="var(--cs-chip)" stroke="var(--cs-chip-line)" />
            <text x="451" y="217" fill="var(--cs-chip-text)" fontSize="10.5" fontWeight="600">⟳ Firmware updated</text>
          </g>
          <g className="cs-chip cs-chip3">
            <rect x="20" y="22" width="156" height="34" rx="17" fill="var(--cs-chip)" stroke="var(--cs-chip-line)" />
            <text x="38" y="43" fill="var(--cs-chip-text)" fontSize="11" fontWeight="600">Next service visit · 12 Jan</text>
          </g>
        </g>
      </svg>
    </div>
  );
}
