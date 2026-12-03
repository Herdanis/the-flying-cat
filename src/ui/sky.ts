// ============================================
// Sky Art
// ============================================
// The Stitch board backdrops, one per breakpoint. Decoration only.

export const SKY_MOBILE = `<svg class="game-sky-art" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="nebPurple" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#9E76E8" stop-opacity="0.28"></stop>
          <stop offset="100%" stop-color="#0B1030" stop-opacity="0"></stop>
        </radialGradient>
        <radialGradient id="nebMint" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#7EE7A4" stop-opacity="0.22"></stop>
          <stop offset="100%" stop-color="#0B1030" stop-opacity="0"></stop>
        </radialGradient>
        <radialGradient id="nebGold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFD75E" stop-opacity="0.18"></stop>
          <stop offset="100%" stop-color="#0B1030" stop-opacity="0"></stop>
        </radialGradient>
        <linearGradient id="saturnGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFE68A"></stop>
          <stop offset="60%" stop-color="#C7A24E"></stop>
          <stop offset="100%" stop-color="#5C4415"></stop>
        </linearGradient>
        <linearGradient id="iceGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#7EE7A4"></stop>
          <stop offset="55%" stop-color="#3C58B5"></stop>
          <stop offset="100%" stop-color="#141C3D"></stop>
        </linearGradient>
        <linearGradient id="marsBgGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FF897D"></stop>
          <stop offset="65%" stop-color="#9E4B3B"></stop>
          <stop offset="100%" stop-color="#3E1712"></stop>
        </linearGradient>
        <linearGradient id="cometTail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#FFF6E5" stop-opacity="0.9"></stop>
          <stop offset="40%" stop-color="#7EE7A4" stop-opacity="0.5"></stop>
          <stop offset="100%" stop-color="#7EE7A4" stop-opacity="0"></stop>
        </linearGradient>
      </defs>

      <!-- Soft glowing nebulae -->
      <circle cx="68" cy="192" r="88" fill="url(#nebPurple)"></circle>
      <circle cx="325" cy="225" r="95" fill="url(#nebMint)"></circle>
      <circle cx="205" cy="705" r="115" fill="url(#nebGold)"></circle>
      <circle cx="65" cy="690" r="75" fill="url(#nebPurple)"></circle>

      <!-- Ringed Saturn-like planet (top-left) -->
      <g transform="translate(52, 184) rotate(-18)">
        <ellipse cx="0" cy="0" rx="34" ry="8" stroke="#FFE68A" stroke-width="2.5" opacity="0.55"></ellipse>
        <circle cx="0" cy="0" r="16" fill="url(#saturnGrad)"></circle>
        <path d="M-34 0 A34 8 0 0 0 34 0" stroke="#FFF6E5" stroke-width="2.8" stroke-linecap="round" opacity="0.75"></path>
        <path d="M-26 1.5 A26 6 0 0 0 26 1.5" stroke="#C9A6FF" stroke-width="1.2" opacity="0.6"></path>
      </g>

      <!-- Distant spiral galaxy (top-center-left) -->
      <g transform="translate(154, 174) rotate(22)" opacity="0.75">
        <ellipse cx="0" cy="0" rx="16" ry="6" fill="#C9A6FF" opacity="0.25"></ellipse>
        <path d="M-12 0 C-8 -5 4 -5 8 0 C11 4 2 6 -3 2" stroke="#ECDCFF" stroke-width="1.4" stroke-linecap="round" fill="none"></path>
        <circle cx="0" cy="0" r="2.6" fill="#FFF6E5"></circle>
      </g>

      <!-- Ice planet with crescent highlight (top-center-right) -->
      <g transform="translate(225, 198)">
        <circle cx="0" cy="0" r="11" fill="url(#iceGrad)"></circle>
        <circle cx="-3" cy="-3" r="2.2" fill="#FFF6E5" opacity="0.35"></circle>
        <circle cx="4" cy="3" r="1.5" fill="#141C3D" opacity="0.35"></circle>
      </g>

      <!-- Detailed Space Station (top-right) -->
      <g transform="translate(332, 172) rotate(16)">
        <rect x="-24" y="-14" width="11" height="28" rx="1.5" fill="#23326E" stroke="#7EE7A4" stroke-width="1.2"></rect>
        <line x1="-24" y1="-5" x2="-13" y2="-5" stroke="#7EE7A4" stroke-width="0.7" opacity="0.6"></line>
        <line x1="-24" y1="5" x2="-13" y2="5" stroke="#7EE7A4" stroke-width="0.7" opacity="0.6"></line>
        <rect x="13" y="-14" width="11" height="28" rx="1.5" fill="#23326E" stroke="#7EE7A4" stroke-width="1.2"></rect>
        <line x1="13" y1="-5" x2="24" y2="-5" stroke="#7EE7A4" stroke-width="0.7" opacity="0.6"></line>
        <line x1="13" y1="5" x2="24" y2="5" stroke="#7EE7A4" stroke-width="0.7" opacity="0.6"></line>
        <rect x="-14" y="-3" width="28" height="6" rx="2" fill="#B9C1EC"></rect>
        <rect x="-6" y="-8" width="12" height="16" rx="3.5" fill="#FFF6E5" stroke="#3A467A" stroke-width="1"></rect>
        <circle cx="0" cy="-2" r="2.2" fill="#7EE7A4"></circle>
        <circle cx="0" cy="4" r="1.5" fill="#FFD75E"></circle>
      </g>

      <!-- Streaking Comet (upper-right) -->
      <g transform="translate(278, 214) rotate(-24)">
        <path d="M0 -4 L54 -9 L48 9 L0 4 Z" fill="url(#cometTail)"></path>
        <circle cx="0" cy="0" r="4.8" fill="#FFF6E5"></circle>
        <circle cx="-1" cy="-1" r="2" fill="#7EE7A4"></circle>
      </g>

      <!-- Cute tethered dino-astronaut (upper-left-mid) -->
      <g transform="translate(110, 212) rotate(-14)">
        <path d="M-8 10 Q-20 18 -30 8" stroke="#B9C1EC" stroke-width="1" stroke-dasharray="2 2" opacity="0.6"></path>
        <rect x="-6" y="-1" width="12" height="12" rx="4" fill="#FFF6E5" stroke="#3A467A" stroke-width="1"></rect>
        <rect x="-9" y="1" width="4" height="8" rx="1.5" fill="#B9C1EC"></rect>
        <circle cx="0" cy="-7" r="7" fill="#FFF6E5" stroke="#3A467A" stroke-width="1"></circle>
        <circle cx="1.5" cy="-7.2" r="4.2" fill="#0B1030"></circle>
        <circle cx="2.5" cy="-8.2" r="1.3" fill="#7EE7A4"></circle>
        <path d="M-6 3 L-11 7 M6 3 L11 0" stroke="#FFF6E5" stroke-width="2.4" stroke-linecap="round"></path>
      </g>

      <!-- Glowing Black Hole (lower-left) -->
      <g transform="translate(46, 686) rotate(-20)">
        <ellipse cx="0" cy="0" rx="24" ry="7.5" fill="#C9A6FF" fill-opacity="0.18"></ellipse>
        <path d="M-23 0 A23 7 0 0 1 23 0" stroke="#C9A6FF" stroke-width="2.4" fill="none" opacity="0.7"></path>
        <circle cx="0" cy="0" r="7.5" fill="#05030F" stroke="#ECDCFF" stroke-width="1.2"></circle>
        <path d="M-24 0 A24 7 0 0 0 24 0" stroke="#FFF6E5" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.85"></path>
      </g>

      <!-- Red Mars-like planet + crescent moon (lower-center) -->
      <g transform="translate(162, 695)">
        <circle cx="0" cy="0" r="13" fill="url(#marsBgGrad)"></circle>
        <circle cx="-4" cy="-3" r="2.5" fill="#7E3529" opacity="0.45"></circle>
        <circle cx="4" cy="4" r="1.8" fill="#7E3529" opacity="0.4"></circle>
      </g>
      <path d="M242 678 A8 8 0 1 0 251 689 A6.2 6.2 0 1 1 242 678 Z" fill="#FFD75E" opacity="0.8"></path>

      <!-- Orbiting Satellite with dish (lower-right) -->
      <g transform="translate(338, 690) rotate(-24)">
        <rect x="-19" y="-3.5" width="11" height="7" rx="1" fill="#2C377A" stroke="#7EE7A4" stroke-width="1"></rect>
        <rect x="8" y="-3.5" width="11" height="7" rx="1" fill="#2C377A" stroke="#7EE7A4" stroke-width="1"></rect>
        <rect x="-5" y="-5" width="10" height="10" rx="2" fill="#FFD75E" stroke="#745B00" stroke-width="1"></rect>
        <path d="M-4 6 Q0 10 4 6" stroke="#FFF6E5" stroke-width="1.5" fill="none"></path>
        <circle cx="0" cy="10" r="1.5" fill="#FF897D"></circle>
      </g>

      <!-- Rich starfield & 4-point sparkles -->
      <circle cx="24" cy="82" r="1.4" fill="#FFF6E5" opacity="0.8"></circle>
      <circle cx="118" cy="158" r="1.2" fill="#FFD75E" opacity="0.85"></circle>
      <circle cx="298" cy="92" r="1.5" fill="#7EE7A4" opacity="0.85"></circle>
      <circle cx="368" cy="145" r="1.2" fill="#C9A6FF" opacity="0.8"></circle>
      <circle cx="105" cy="705" r="1.4" fill="#FFF6E5" opacity="0.75"></circle>
      <circle cx="282" cy="702" r="1.5" fill="#7EE7A4" opacity="0.8"></circle>
      <path d="M192 162 L194 167 L199 169 L194 171 L192 176 L190 171 L185 169 L190 167 Z" fill="#FFD75E" opacity="0.85"></path>
      <path d="M214 688 L216 692.5 L220.5 694.5 L216 696.5 L214 701 L212 696.5 L207.5 694.5 L212 692.5 Z" fill="#C9A6FF" opacity="0.85"></path></svg>`;

export const SKY_TABLET = `<svg class="game-sky-art" viewBox="0 0 768 1024" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="nebPurpleT" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#9E76E8" stop-opacity="0.28"></stop><stop offset="100%" stop-color="#0B1030" stop-opacity="0"></stop></radialGradient>
        <radialGradient id="nebMintT" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#7EE7A4" stop-opacity="0.22"></stop><stop offset="100%" stop-color="#0B1030" stop-opacity="0"></stop></radialGradient>
        <radialGradient id="nebGoldT" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFD75E" stop-opacity="0.18"></stop><stop offset="100%" stop-color="#0B1030" stop-opacity="0"></stop></radialGradient>
        <linearGradient id="saturnGradT" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFE68A"></stop><stop offset="60%" stop-color="#C7A24E"></stop><stop offset="100%" stop-color="#5C4415"></stop></linearGradient>
        <linearGradient id="iceGradT" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7EE7A4"></stop><stop offset="55%" stop-color="#3C58B5"></stop><stop offset="100%" stop-color="#141C3D"></stop></linearGradient>
        <linearGradient id="cometTailT" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#FFF6E5" stop-opacity="0.9"></stop><stop offset="40%" stop-color="#7EE7A4" stop-opacity="0.5"></stop><stop offset="100%" stop-color="#7EE7A4" stop-opacity="0"></stop></linearGradient>
      </defs>
      <circle cx="120" cy="180" r="140" fill="url(#nebPurpleT)"></circle>
      <circle cx="650" cy="210" r="150" fill="url(#nebMintT)"></circle>
      <circle cx="384" cy="860" r="180" fill="url(#nebGoldT)"></circle>
      <g transform="translate(88, 175) rotate(-18)">
        <ellipse cx="0" cy="0" rx="44" ry="10" stroke="#FFE68A" stroke-width="2.8" opacity="0.55"></ellipse>
        <circle cx="0" cy="0" r="21" fill="url(#saturnGradT)"></circle>
        <path d="M-44 0 A44 10 0 0 0 44 0" stroke="#FFF6E5" stroke-width="3" stroke-linecap="round" opacity="0.75"></path>
      </g>
      <g transform="translate(290, 172) rotate(22)" opacity="0.75">
        <ellipse cx="0" cy="0" rx="20" ry="7.5" fill="#C9A6FF" opacity="0.25"></ellipse>
        <path d="M-15 0 C-10 -6 5 -6 10 0 C13 5 2 7 -4 2.5" stroke="#ECDCFF" stroke-width="1.6" stroke-linecap="round" fill="none"></path>
        <circle cx="0" cy="0" r="3" fill="#FFF6E5"></circle>
      </g>
      <g transform="translate(460, 185)">
        <circle cx="0" cy="0" r="13" fill="url(#iceGradT)"></circle>
        <circle cx="-3.5" cy="-3.5" r="2.6" fill="#FFF6E5" opacity="0.35"></circle>
      </g>
      <g transform="translate(676, 175) rotate(16)">
        <rect x="-28" y="-16" width="12" height="32" rx="1.8" fill="#23326E" stroke="#7EE7A4" stroke-width="1.3"></rect>
        <rect x="16" y="-16" width="12" height="32" rx="1.8" fill="#23326E" stroke="#7EE7A4" stroke-width="1.3"></rect>
        <rect x="-16" y="-3.5" width="32" height="7" rx="2" fill="#B9C1EC"></rect>
        <rect x="-7" y="-9" width="14" height="18" rx="4" fill="#FFF6E5" stroke="#3A467A" stroke-width="1"></rect>
        <circle cx="0" cy="-2" r="2.5" fill="#7EE7A4"></circle>
      </g>
      <g transform="translate(560, 200) rotate(-24)">
        <path d="M0 -4.5 L64 -10 L56 10 L0 4.5 Z" fill="url(#cometTailT)"></path>
        <circle cx="0" cy="0" r="5.5" fill="#FFF6E5"></circle>
      </g>
      <g transform="translate(200, 196) rotate(-14)">
        <rect x="-6" y="-1" width="12" height="12" rx="4" fill="#FFF6E5" stroke="#3A467A" stroke-width="1"></rect>
        <circle cx="0" cy="-7" r="7" fill="#FFF6E5" stroke="#3A467A" stroke-width="1"></circle>
        <circle cx="1.5" cy="-7.2" r="4.2" fill="#0B1030"></circle>
      </g>
      <g transform="translate(80, 860) rotate(-20)">
        <ellipse cx="0" cy="0" rx="28" ry="8.5" fill="#C9A6FF" fill-opacity="0.18"></ellipse>
        <path d="M-27 0 A27 8 0 0 1 27 0" stroke="#C9A6FF" stroke-width="2.6" fill="none" opacity="0.7"></path>
        <circle cx="0" cy="0" r="8.5" fill="#05030F" stroke="#ECDCFF" stroke-width="1.2"></circle>
        <path d="M-28 0 A28 8 0 0 0 28 0" stroke="#FFF6E5" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.85"></path>
      </g>
      <g transform="translate(684, 865) rotate(-24)">
        <rect x="-22" y="-4" width="13" height="8" rx="1.2" fill="#2C377A" stroke="#7EE7A4" stroke-width="1"></rect>
        <rect x="9" y="-4" width="13" height="8" rx="1.2" fill="#2C377A" stroke="#7EE7A4" stroke-width="1"></rect>
        <rect x="-6" y="-6" width="12" height="12" rx="2" fill="#FFD75E" stroke="#745B00" stroke-width="1"></rect>
      </g>
      <path d="M380 185 L382.5 190 L387.5 192.5 L382.5 195 L380 200 L377.5 195 L372.5 192.5 L377.5 190 Z" fill="#FFD75E" opacity="0.85"></path>
      <path d="M520 855 L522 860 L527 862 L522 864 L520 869 L518 864 L513 862 L518 860 Z" fill="#C9A6FF" opacity="0.85"></path></svg>`;

export const SKY_DESKTOP = `<svg class="game-sky-art" viewBox="0 0 1280 1024" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="nebPurpleD" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#9E76E8" stop-opacity="0.28"></stop><stop offset="100%" stop-color="#0B1030" stop-opacity="0"></stop></radialGradient>
      <radialGradient id="nebMintD" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#7EE7A4" stop-opacity="0.22"></stop><stop offset="100%" stop-color="#0B1030" stop-opacity="0"></stop></radialGradient>
      <radialGradient id="nebGoldD" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFD75E" stop-opacity="0.18"></stop><stop offset="100%" stop-color="#0B1030" stop-opacity="0"></stop></radialGradient>
      <linearGradient id="saturnGradD" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFE68A"></stop><stop offset="60%" stop-color="#C7A24E"></stop><stop offset="100%" stop-color="#5C4415"></stop></linearGradient>
      <linearGradient id="iceGradD" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7EE7A4"></stop><stop offset="55%" stop-color="#3C58B5"></stop><stop offset="100%" stop-color="#141C3D"></stop></linearGradient>
      <linearGradient id="marsBgGradD" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FF897D"></stop><stop offset="65%" stop-color="#9E4B3B"></stop><stop offset="100%" stop-color="#3E1712"></stop></linearGradient>
      <linearGradient id="cometTailD" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#FFF6E5" stop-opacity="0.9"></stop><stop offset="40%" stop-color="#7EE7A4" stop-opacity="0.5"></stop><stop offset="100%" stop-color="#7EE7A4" stop-opacity="0"></stop></linearGradient>
    </defs>
    <circle cx="150" cy="180" r="190" fill="url(#nebPurpleD)"></circle>
    <circle cx="1140" cy="240" r="190" fill="url(#nebMintD)"></circle>
    <circle cx="640" cy="880" r="220" fill="url(#nebGoldD)"></circle>
    <g transform="translate(88, 155) rotate(-18)">
      <ellipse cx="0" cy="0" rx="52" ry="12" stroke="#FFE68A" stroke-width="3" opacity="0.55"></ellipse>
      <circle cx="0" cy="0" r="25" fill="url(#saturnGradD)"></circle>
      <path d="M-52 0 A52 12 0 0 0 52 0" stroke="#FFF6E5" stroke-width="3.2" stroke-linecap="round" opacity="0.75"></path>
    </g>
    <g transform="translate(1175, 165) rotate(16)">
      <rect x="-34" y="-19" width="14" height="38" rx="2" fill="#23326E" stroke="#7EE7A4" stroke-width="1.4"></rect>
      <rect x="20" y="-19" width="14" height="38" rx="2" fill="#23326E" stroke="#7EE7A4" stroke-width="1.4"></rect>
      <rect x="-20" y="-4" width="40" height="8" rx="2.5" fill="#B9C1EC"></rect>
      <rect x="-8" y="-11" width="16" height="22" rx="4" fill="#FFF6E5" stroke="#3A467A" stroke-width="1"></rect>
      <circle cx="0" cy="-2" r="3" fill="#7EE7A4"></circle>
    </g>
    <g transform="translate(960, 125) rotate(-24)">
      <path d="M0 -5.5 L80 -12 L70 12 L0 5.5 Z" fill="url(#cometTailD)"></path>
      <circle cx="0" cy="0" r="6.5" fill="#FFF6E5"></circle>
    </g>
    <g transform="translate(68, 520) rotate(-14)">
      <path d="M-10 12 Q-25 22 -38 10" stroke="#B9C1EC" stroke-width="1.2" stroke-dasharray="2.5 2.5" opacity="0.6"></path>
      <rect x="-7" y="-1" width="14" height="14" rx="5" fill="#FFF6E5" stroke="#3A467A" stroke-width="1"></rect>
      <circle cx="0" cy="-8" r="8" fill="#FFF6E5" stroke="#3A467A" stroke-width="1"></circle>
      <circle cx="2" cy="-8.5" r="4.8" fill="#0B1030"></circle>
      <circle cx="3" cy="-9.5" r="1.5" fill="#7EE7A4"></circle>
    </g>
    <g transform="translate(88, 880) rotate(-20)">
      <ellipse cx="0" cy="0" rx="34" ry="10" fill="#C9A6FF" fill-opacity="0.18"></ellipse>
      <path d="M-33 0 A33 9.5 0 0 1 33 0" stroke="#C9A6FF" stroke-width="3" fill="none" opacity="0.7"></path>
      <circle cx="0" cy="0" r="10" fill="#05030F" stroke="#ECDCFF" stroke-width="1.3"></circle>
      <path d="M-34 0 A34 9.5 0 0 0 34 0" stroke="#FFF6E5" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.85"></path>
    </g>
    <g transform="translate(1195, 890) rotate(-24)">
      <rect x="-24" y="-4.5" width="14" height="9" rx="1.2" fill="#2C377A" stroke="#7EE7A4" stroke-width="1"></rect>
      <rect x="10" y="-4.5" width="14" height="9" rx="1.2" fill="#2C377A" stroke="#7EE7A4" stroke-width="1"></rect>
      <rect x="-6.5" y="-6.5" width="13" height="13" rx="2.2" fill="#FFD75E" stroke="#745B00" stroke-width="1"></rect>
    </g>
    <g transform="translate(1195, 535)">
      <circle cx="0" cy="0" r="17" fill="url(#iceGradD)"></circle>
      <circle cx="-5" cy="-5" r="3.5" fill="#FFF6E5" opacity="0.35"></circle>
    </g>
    <g transform="translate(65, 340)">
      <circle cx="0" cy="0" r="14" fill="url(#marsBgGradD)"></circle>
      <circle cx="-4" cy="-3" r="2.8" fill="#7E3529" opacity="0.45"></circle>
    </g>
    <g transform="translate(1205, 370) rotate(22)" opacity="0.75">
      <ellipse cx="0" cy="0" rx="20" ry="7.5" fill="#C9A6FF" opacity="0.25"></ellipse>
      <path d="M-15 0 C-10 -6 5 -6 10 0 C13 5 2 7 -4 2.5" stroke="#ECDCFF" stroke-width="1.6" stroke-linecap="round" fill="none"></path>
      <circle cx="0" cy="0" r="3" fill="#FFF6E5"></circle>
    </g>
    <circle cx="240" cy="110" r="1.8" fill="#FFF6E5" opacity="0.85"></circle>
    <circle cx="840" cy="95" r="1.6" fill="#FFD75E" opacity="0.85"></circle>
    <circle cx="52" cy="720" r="1.6" fill="#C9A6FF" opacity="0.85"></circle>
    <path d="M1225 710 L1228 716 L1234 719 L1228 722 L1225 728 L1222 722 L1216 719 L1222 716 Z" fill="#FFD75E" opacity="0.85"></path></svg>`;
