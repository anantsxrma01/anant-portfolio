import React from 'react';

/**
 * Editorial film-noir back-side silhouette of Anant in an all-black tailored
 * Godfather coat & pants, with a classic pistol silhouette lowered cleanly by his side.
 * Designed specifically for the dual-layer Hero X-Ray typography overlay.
 */
export const BackSuitSilhouette: React.FC<{ className?: string; style?: React.CSSProperties }> = ({
  className = '',
  style,
}) => (
  <svg
    viewBox="0 0 640 820"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="coatBase" x1="0.5" y1="0" x2="0.5" y2="1">
        <stop offset="0%" stopColor="#141417" />
        <stop offset="40%" stopColor="#09090b" />
        <stop offset="100%" stopColor="#050506" />
      </linearGradient>
      <linearGradient id="coatRimL" x1="0" y1="0" x2="1" y2="0.4">
        <stop offset="0%" stopColor="#e2c48a" stopOpacity="0.62" />
        <stop offset="18%" stopColor="#c9a25e" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="coatRimR" x1="1" y1="0" x2="0" y2="0.4">
        <stop offset="0%" stopColor="#e2c48a" stopOpacity="0.48" />
        <stop offset="16%" stopColor="#c9a25e" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="hairGlow" x1="0.5" y1="0" x2="0.5" y2="1">
        <stop offset="0%" stopColor="#2a241d" />
        <stop offset="55%" stopColor="#0e0d0c" />
        <stop offset="100%" stopColor="#060607" />
      </linearGradient>
      <linearGradient id="steelSheen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#52525b" />
        <stop offset="45%" stopColor="#18181b" />
        <stop offset="100%" stopColor="#09090b" />
      </linearGradient>
      <radialGradient id="headHalo" cx="50%" cy="22%" r="40%">
        <stop offset="0%" stopColor="#c9a25e" stopOpacity="0.22" />
        <stop offset="65%" stopColor="#c9a25e" stopOpacity="0.05" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Subtle golden backlight aura behind head & shoulders */}
    <ellipse cx="320" cy="185" rx="235" ry="200" fill="url(#headHalo)" />

    {/* Neck back + subtle nape shadow */}
    <path d="M279 180 L361 180 L370 250 L270 250 Z" fill="#0d0b0a" />

    {/* Head from behind — matched to Anant's crisp short textured hair */}
    <path
      d="M254 148
         C252 94, 276 58, 320 56
         C364 58, 389 92, 386 146
         C384 176, 372 198, 360 212
         C347 224, 293 224, 280 212
         C268 198, 256 176, 254 148 Z"
      fill="url(#hairGlow)"
    />
    {/* Subtle hair crown texture & rim */}
    <path
      d="M262 126 C266 78, 289 60, 320 58 C351 60, 374 79, 379 124
         C365 110, 344 103, 320 103 C296 103, 276 111, 262 126 Z"
      fill="#1b1815"
    />
    <path
      d="M278 69 C292 60, 306 57, 320 57 C338 57, 355 62, 367 74"
      stroke="#e2c48a"
      strokeOpacity="0.48"
      strokeWidth="2.2"
      strokeLinecap="round"
    />

    {/* Subtle ear silhouettes */}
    <ellipse cx="253" cy="154" rx="8" ry="18" fill="#17120e" />
    <ellipse cx="387" cy="154" rx="8" ry="18" fill="#17120e" />

    {/* Tailored coat upturned back collar */}
    <path
      d="M248 228 L272 206 C294 216, 346 216, 368 206 L392 228 L374 260 L266 260 Z"
      fill="#111114"
      stroke="#c9a25e"
      strokeOpacity="0.24"
      strokeWidth="1.2"
    />

    {/* Main broad-shouldered all-black Godfather overcoat torso */}
    <path
      d="M254 226
         C210 236, 152 252, 134 274
         C120 292, 114 344, 112 436
         L106 588
         L164 588
         L176 472
         L180 612
         L186 785
         L454 785
         L460 612
         L464 472
         L476 588
         L534 588
         L528 436
         C526 344, 520 292, 506 274
         C488 252, 430 236, 386 226
         C366 244, 274 244, 254 226 Z"
      fill="url(#coatBase)"
    />

    {/* Dramatic gold shoulder rim highlights */}
    <path
      d="M254 226 C210 236, 152 252, 134 274 C120 292, 114 344, 112 436 L106 588"
      stroke="url(#coatRimL)"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M386 226 C430 236, 488 252, 506 274 C520 292, 526 344, 528 436 L534 588"
      stroke="url(#coatRimR)"
      strokeWidth="2.8"
      strokeLinecap="round"
    />

    {/* Subtle tailored center seam, back vent & shoulder darts */}
    <line x1="320" y1="248" x2="320" y2="695" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1.5" />
    <path d="M180 264 C205 320, 212 390, 206 490" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1.5" />
    <path d="M460 264 C435 320, 428 390, 434 490" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1.5" />
    <path d="M186 640 L318 654 L454 640" stroke="#c9a25e" strokeOpacity="0.1" strokeWidth="1.2" />

    {/* Center vent split at bottom of coat */}
    <line x1="320" y1="695" x2="320" y2="820" stroke="#020203" strokeWidth="5" />

    {/* Black tailored suit pants legs fading cleanly below coat hem */}
    <rect x="196" y="748" width="114" height="72" fill="#060608" />
    <rect x="330" y="748" width="114" height="72" fill="#060608" />

    {/* Left gloved hand subtle cuff */}
    <path d="M112 588 L158 588 L154 624 C144 634, 124 634, 114 622 Z" fill="#121010" />

    {/* Right hand holding classic sleek pistol lowered discretely by coat side */}
    <g transform="translate(476 584) rotate(8)">
      <path d="M4 0 L52 0 L48 36 C36 46, 16 44, 6 32 Z" fill="#141210" />
      {/* Grip */}
      <path d="M22 24 L42 22 L48 76 L26 80 Z" fill="#0d0d10" stroke="#52525b" strokeOpacity="0.35" strokeWidth="1" />
      {/* Barrel pointing sharply downward */}
      <rect x="26" y="28" width="18" height="114" rx="2" fill="url(#steelSheen)" stroke="#a1a1aa" strokeOpacity="0.32" strokeWidth="1" />
      <line x1="30" y1="34" x2="30" y2="136" stroke="#e2c48a" strokeOpacity="0.28" strokeWidth="1" />
      {/* Trigger guard */}
      <path d="M14 56 C10 74, 22 86, 30 84" stroke="#52525b" strokeOpacity="0.45" strokeWidth="2.5" fill="none" />
    </g>
  </svg>
);

/**
 * Centerpiece monochrome Godfather / film-noir pistol illustration for the finale.
 * Pairs with dual-layer solid + X-Ray hollow "Let's build something." typography.
 */
export const NoirGunCenterpiece: React.FC<{ className?: string; style?: React.CSSProperties }> = ({
  className = '',
  style,
}) => (
  <svg
    viewBox="0 0 920 430"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="slideMetal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#6b6862" />
        <stop offset="22%" stopColor="#262524" />
        <stop offset="56%" stopColor="#121213" />
        <stop offset="88%" stopColor="#2b2824" />
        <stop offset="100%" stopColor="#09090a" />
      </linearGradient>
      <linearGradient id="frameMetal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#2a292b" />
        <stop offset="50%" stopColor="#131315" />
        <stop offset="100%" stopColor="#08080a" />
      </linearGradient>
      <linearGradient id="gripWood" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#1e1915" />
        <stop offset="48%" stopColor="#100d0b" />
        <stop offset="100%" stopColor="#070606" />
      </linearGradient>
      <linearGradient id="goldEdge" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#c9a25e" stopOpacity="0.1" />
        <stop offset="45%" stopColor="#e2c48a" stopOpacity="0.68" />
        <stop offset="100%" stopColor="#c9a25e" stopOpacity="0.18" />
      </linearGradient>
      <radialGradient id="gunAura" cx="52%" cy="44%" r="48%">
        <stop offset="0%" stopColor="#c9a25e" stopOpacity="0.18" />
        <stop offset="55%" stopColor="#8b1e24" stopOpacity="0.06" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Subtle dark brass aura behind weapon */}
    <ellipse cx="470" cy="186" rx="370" ry="150" fill="url(#gunAura)" />

    <g transform="translate(80 48) rotate(-5 380 165)">
      {/* Suppressor / Extended Noir Barrel */}
      <rect
        x="520"
        y="78"
        width="244"
        height="48"
        rx="5"
        fill="url(#slideMetal)"
        stroke="#c9a25e"
        strokeOpacity="0.28"
        strokeWidth="1.2"
      />
      <line x1="528" y1="86" x2="758" y2="86" stroke="url(#goldEdge)" strokeWidth="1.6" />
      <rect x="752" y="84" width="12" height="36" rx="2" fill="#070709" />
      {/* Subtle barrel machining lines */}
      {[556, 566, 576, 586, 596].map((x) => (
        <line key={x} x1={x} y1="82" x2={x} y2="122" stroke="#ffffff" strokeOpacity="0.09" strokeWidth="1.2" />
      ))}

      {/* Upper Slide (Classic 1911 / PPK silhouette) */}
      <path
        d="M150 64 L524 64 L528 74 L528 130 L150 130 C138 130 132 120 132 108 L132 82 C132 71 140 64 150 64 Z"
        fill="url(#slideMetal)"
        stroke="#e2c48a"
        strokeOpacity="0.34"
        strokeWidth="1.5"
      />
      {/* Top specular ridge */}
      <line x1="146" y1="73" x2="518" y2="73" stroke="#f5ecd7" strokeOpacity="0.48" strokeWidth="2" />
      {/* Front & Rear sights */}
      <rect x="498" y="54" width="16" height="12" rx="1.5" fill="#1d1c1e" stroke="#e2c48a" strokeOpacity="0.4" strokeWidth="1" />
      <rect x="164" y="52" width="22" height="13" rx="1.5" fill="#1d1c1e" stroke="#e2c48a" strokeOpacity="0.4" strokeWidth="1" />

      {/* Ejection port */}
      <rect x="330" y="74" width="98" height="30" rx="3" fill="#09090b" stroke="#52525b" strokeOpacity="0.45" strokeWidth="1.2" />
      <line x1="336" y1="90" x2="422" y2="90" stroke="#c9a25e" strokeOpacity="0.24" strokeWidth="1.2" />

      {/* Rear slide serrations */}
      {[178, 190, 202, 214, 226, 238, 250].map((x) => (
        <line key={x} x1={x} y1="74" x2={x - 6} y2="122" stroke="#020203" strokeOpacity="0.85" strokeWidth="4" />
      ))}

      {/* Hammer */}
      <path d="M132 86 L104 68 C100 66 96 72 100 78 L124 104 Z" fill="#27272a" stroke="#e2c48a" strokeOpacity="0.32" strokeWidth="1.2" />

      {/* Lower Receiver Frame */}
      <path
        d="M114 130 L512 130 L512 158 L412 158 C392 158 380 174 374 202 L346 218 L244 218 L224 176 L176 176 L142 156 L112 146 Z"
        fill="url(#frameMetal)"
        stroke="#a1a1aa"
        strokeOpacity="0.24"
        strokeWidth="1.2"
      />
      {/* Under-barrel rail notches */}
      <line x1="414" y1="146" x2="500" y2="146" stroke="#c9a25e" strokeOpacity="0.22" strokeWidth="2" strokeDasharray="10 6" />

      {/* Trigger Guard & Trigger */}
      <path
        d="M250 158 L374 158 C374 196 352 214 316 214 L256 214 C236 214 226 196 226 176"
        fill="none"
        stroke="#3f3f46"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M250 158 L374 158 C374 196 352 214 316 214 L256 214 C236 214 226 196 226 176"
        fill="none"
        stroke="#e2c48a"
        strokeOpacity="0.25"
        strokeWidth="1.2"
      />
      {/* Curved Trigger */}
      <path
        d="M312 158 C302 178 308 196 322 204"
        fill="none"
        stroke="#a1a1aa"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Ergonomic Grip / Handle */}
      <path
        d="M126 154 L228 166 L264 312 C266 324 256 334 242 336 L146 340 C132 340 124 330 120 314 L92 192 C88 172 104 154 126 154 Z"
        fill="url(#gripWood)"
        stroke="#c9a25e"
        strokeOpacity="0.28"
        strokeWidth="1.4"
      />
      {/* Grip inlay panel with diamond checkering motif */}
      <path
        d="M138 174 L210 182 L238 304 L154 308 Z"
        fill="#14110f"
        stroke="#c9a25e"
        strokeOpacity="0.22"
        strokeWidth="1.1"
      />
      {[196, 214, 232, 250, 268, 286].map((y, idx) => (
        <line
          key={y}
          x1={144 + idx * 3}
          y1={y}
          x2={208 + idx * 4.5}
          y2={y + 10}
          stroke="#c9a25e"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
      ))}
      {/* Subtle Godfather brass grip screws */}
      <circle cx="174" cy="198" r="4.5" fill="#c9a25e" fillOpacity="0.45" />
      <circle cx="194" cy="292" r="4.5" fill="#c9a25e" fillOpacity="0.45" />

      {/* Magazine base plate */}
      <rect x="138" y="334" width="114" height="16" rx="4" transform="rotate(-2 138 334)" fill="#18181b" stroke="#c9a25e" strokeOpacity="0.28" strokeWidth="1" />
    </g>
  </svg>
);
