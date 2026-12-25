import React from 'react';

export const ProjectArtwork: React.FC<{ variant: 'drift' | 'ops' | 'city' }> = ({ variant }) => {
  if (variant === 'drift') {
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          background: 'linear-gradient(180deg, #647b96 0%, #8e9fae 35%, #c5aa82 70%, #8e6c4b 100%)',
        }}
      >
        <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
          <defs>
            <linearGradient id="driftRoad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#26282e" />
              <stop offset="100%" stopColor="#14161b" />
            </linearGradient>
            <linearGradient id="sunGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff3c4" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Canyon sky & distant ridges */}
          <rect width="480" height="300" fill="#5e7286" />
          <circle cx="380" cy="70" r="85" fill="url(#sunGlow)" />
          <polygon points="0,120 85,78 180,108 265,68 370,102 480,60 480,190 0,190" fill="#7c634d" />
          <polygon points="0,145 110,110 210,130 330,96 480,125 480,300 0,300" fill="#9c7b57" />
          {/* Sweeping asphalt hairpin road */}
          <path d="M-30,190 C140,140 310,140 510,235 L510,320 L-30,320 Z" fill="url(#driftRoad)" />
          {/* Curb stripes */}
          <path d="M-20,198 C140,150 310,150 495,244" fill="none" stroke="#eab308" strokeWidth="4" strokeDasharray="16 14" />
          {/* Drifting tire smoke clouds */}
          <g fill="#f1f5f9" opacity="0.68">
            <circle cx="155" cy="182" r="24" />
            <circle cx="182" cy="176" r="28" />
            <circle cx="128" cy="190" r="18" />
            <circle cx="205" cy="185" r="22" />
            <circle cx="110" cy="196" r="14" opacity="0.55" />
          </g>
          {/* Stylized retro yellow coupe drifting */}
          <g transform="translate(175 130) rotate(9)">
            {/* Shadow */}
            <ellipse cx="95" cy="74" rx="88" ry="16" fill="#090a0d" opacity="0.58" />
            {/* Body */}
            <path
              d="M12,52 L28,28 C38,14 62,10 105,10 C138,10 162,18 178,34 L190,48 L192,62 C192,67 186,70 176,70 L18,70 C10,70 8,62 12,52 Z"
              fill="#f5be2e"
              stroke="#1f1606"
              strokeWidth="2.5"
            />
            {/* Hood highlight */}
            <path d="M110,16 L168,36 L120,38 L78,24 Z" fill="#fde047" opacity="0.7" />
            {/* Racing stripe */}
            <path d="M16,47 L189,52" stroke="#1e1b18" strokeWidth="3.5" opacity="0.82" />
            {/* Windows */}
            <path d="M40,28 C52,16 74,15 102,15 L112,32 L38,34 Z" fill="#182230" stroke="#111" strokeWidth="1.8" />
            <path d="M68,16 L90,16 L84,31 L62,32 Z" fill="#64748b" opacity="0.45" />
            {/* Taillight glow */}
            <rect x="12" y="42" width="10" height="8" rx="2" fill="#ef4444" />
            {/* Headlight */}
            <ellipse cx="184" cy="46" rx="6" ry="5" fill="#fef9c3" />
            {/* Wheels */}
            <g transform="translate(46 66)">
              <circle r="17" fill="#171717" stroke="#000" strokeWidth="2" />
              <circle r="9" fill="#d4d4d8" />
              <circle r="3" fill="#27272a" />
            </g>
            <g transform="translate(148 67)">
              <circle r="17" fill="#171717" stroke="#000" strokeWidth="2" />
              <circle r="9" fill="#d4d4d8" />
              <circle r="3" fill="#27272a" />
            </g>
          </g>
          {/* Speed motion lines */}
          <g stroke="#fff" strokeWidth="1.8" opacity="0.32" strokeLinecap="round">
            <line x1="28" y1="226" x2="96" y2="212" />
            <line x1="56" y1="244" x2="132" y2="229" />
            <line x1="350" y1="252" x2="430" y2="268" />
          </g>
        </svg>
      </div>
    );
  }

  if (variant === 'ops') {
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle at 75% 15%, #1e294a 0%, #0b101d 55%, #060912 100%)',
          padding: 12,
          display: 'flex',
          flexDirection: 'column',
          gap: 7,
          fontFamily: 'var(--font-mono)',
          color: '#e2e8f0',
          overflow: 'hidden',
        }}
      >
        {/* Top bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingRight: 42 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#ef4444' }} />
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#f59e0b' }} />
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#22c55e' }} />
            <span style={{ fontSize: 9, color: '#94a3b8', marginLeft: 8 }}>ops / production</span>
          </div>
          <span
            style={{
              fontSize: 8,
              padding: '2px 7px',
              borderRadius: 99,
              background: 'rgba(99, 102, 241, 0.22)',
              color: '#a5b4fc',
              border: '1px solid rgba(129, 140, 248, 0.35)',
            }}
          >
            LIVE • 99.98%
          </span>
        </div>

        {/* KPI row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {[
            { label: 'RUNS / HR', val: '1,482', delta: '+18%' },
            { label: 'LATENCY', val: '42ms', delta: '-11%' },
            { label: 'SAVED', val: '38.4h', delta: '+4.2h' },
          ].map((k) => (
            <div
              key={k.label}
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(148,163,184,0.14)',
                borderRadius: 8,
                padding: '7px 9px',
              }}
            >
              <div style={{ fontSize: 7, color: '#64748b', letterSpacing: '0.06em' }}>{k.label}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 3 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#f8fafc' }}>{k.val}</span>
                <span style={{ fontSize: 8, color: '#34d399' }}>{k.delta}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Sparkline card */}
        <div
          style={{
            flex: 1,
            background: 'rgba(15, 23, 42, 0.65)',
            border: '1px solid rgba(129, 140, 248, 0.2)',
            borderRadius: 10,
            padding: 10,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 8, color: '#94a3b8' }}>Automation Throughput</span>
            <span style={{ fontSize: 8, color: '#818cf8' }}>AI Agent Active</span>
          </div>
          <svg viewBox="0 0 280 72" style={{ width: '100%', height: 42 }}>
            <defs>
              <linearGradient id="opsArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,58 C30,52 46,32 76,38 C108,44 126,18 158,24 C192,30 210,12 246,16 C262,18 272,10 280,8 L280,72 L0,72 Z"
              fill="url(#opsArea)"
            />
            <path
              d="M0,58 C30,52 46,32 76,38 C108,44 126,18 158,24 C192,30 210,12 246,16 C262,18 272,10 280,8"
              fill="none"
              stroke="#818cf8"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="158" cy="24" r="3.5" fill="#c7d2fe" />
            <circle cx="246" cy="16" r="3.5" fill="#34d399" />
          </svg>
        </div>

        {/* Tiny pipeline bar */}
        <div style={{ display: 'flex', gap: 6 }}>
          {['Ingest', 'Classify', 'Execute', 'Notify'].map((step, i) => (
            <div
              key={step}
              style={{
                flex: 1,
                fontSize: 8,
                padding: '4px 6px',
                borderRadius: 6,
                textAlign: 'center',
                background: i < 3 ? 'rgba(52, 211, 153, 0.14)' : 'rgba(99, 102, 241, 0.2)',
                color: i < 3 ? '#6ee7b7' : '#a5b4fc',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              {step}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: 'linear-gradient(180deg, #dce6ed 0%, #c8d6df 58%, #9aa797 100%)',
        overflow: 'hidden',
      }}
    >
      <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
        <defs>
          <linearGradient id="skyWash" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d7e4ec" />
            <stop offset="100%" stopColor="#f1f5f9" />
          </linearGradient>
        </defs>
        <rect width="480" height="300" fill="url(#skyWash)" />
        {/* Soft atmospheric sun */}
        <circle cx="96" cy="64" r="32" fill="#fffdf2" opacity="0.88" />
        {/* Distant brutalist skyline */}
        <rect x="40" y="138" width="46" height="162" fill="#9fb0b8" />
        <rect x="330" y="122" width="52" height="178" fill="#8f9fa6" />
        <rect x="392" y="154" width="60" height="146" fill="#7c8c94" />
        {/* Hero monument tower */}
        <polygon points="182,250 198,64 252,54 274,250" fill="#2c3330" />
        <polygon points="252,54 274,250 308,248 278,66" fill="#46504b" />
        {/* Geometric sunlit facade windows */}
        <g fill="#d1d5db" opacity="0.45">
          {[84, 108, 132, 156, 180, 204].map((ry) => (
            <rect key={ry} x="208" y={ry} width="32" height="8" rx="1" />
          ))}
        </g>
        {/* Side architectural wing */}
        <polygon points="94,252 108,162 192,150 192,252" fill="#5b665d" />
        <polygon points="192,150 232,162 232,252 192,252" fill="#3a423d" />
        {/* Ground plane */}
        <rect x="0" y="248" width="480" height="60" fill="#4c5548" />
        <polygon points="220,248 480,248 480,300 130,300" fill="#636d5b" />
        {/* Stylized low-poly trees */}
        <g>
          <polygon points="64,252 80,192 96,252" fill="#364236" />
          <polygon points="118,254 132,202 146,254" fill="#485646" />
          <polygon points="338,252 356,184 374,252" fill="#303b31" />
          <polygon points="392,252 406,204 420,252" fill="#425040" />
        </g>
      </svg>
    </div>
  );
};

export const CpuSticker: React.FC = () => (
  <svg
    viewBox="0 0 110 110"
    style={{ width: '100%', height: '100%', filter: 'drop-shadow(0 12px 18px rgba(15, 23, 42, 0.14))' }}
  >
    {/* White die-cut sticker border */}
    <rect x="10" y="10" width="90" height="90" rx="22" fill="#ffffff" />
    {/* Metallic pins */}
    {[30, 46, 62, 78].map((pos) => (
      <g key={pos} fill="#cbd5e1" stroke="#0f172a" strokeWidth="2.5">
        <rect x={pos - 4} y="15" width="8" height="10" rx="2" />
        <rect x={pos - 4} y="85" width="8" height="10" rx="2" />
        <rect x="15" y={pos - 4} width="10" height="8" rx="2" />
        <rect x="85" y={pos - 4} width="10" height="8" rx="2" />
      </g>
    ))}
    {/* Chip body */}
    <rect x="24" y="24" width="62" height="62" rx="12" fill="#0f172a" stroke="#0f172a" strokeWidth="3.5" />
    <rect x="33" y="33" width="44" height="44" rx="7" fill="#1e293b" stroke="#334155" strokeWidth="2" />
    {/* Glowing spark emblem */}
    <path
      d="M55 41 L59 51 L69 55 L59 59 L55 69 L51 59 L41 55 L51 51 Z"
      fill="#fbbf24"
      stroke="#fef3c7"
      strokeWidth="1.5"
    />
  </svg>
);

export const ClapperSticker: React.FC = () => (
  <svg
    viewBox="0 0 116 106"
    style={{ width: '100%', height: '100%', filter: 'drop-shadow(0 12px 18px rgba(15, 23, 42, 0.14))' }}
  >
    {/* White die-cut sticker pad */}
    <rect x="8" y="8" width="100" height="90" rx="18" fill="#ffffff" />
    {/* Lower board */}
    <rect x="18" y="42" width="80" height="46" rx="7" fill="#f8fafc" stroke="#0f172a" strokeWidth="3.5" />
    {/* Minimal doodle lines inside board */}
    <line x1="29" y1="57" x2="64" y2="57" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
    <line x1="29" y1="69" x2="82" y2="69" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
    <circle cx="80" cy="57" r="5" fill="#fbbf24" stroke="#0f172a" strokeWidth="2.5" />
    {/* Tilted top clapper arm */}
    <g transform="rotate(-10 20 40)">
      <rect x="18" y="23" width="80" height="17" rx="4" fill="#fde047" stroke="#0f172a" strokeWidth="3.5" />
      <path d="M28 24 L38 40 M46 24 L56 40 M64 24 L74 40 M82 24 L92 40" stroke="#0f172a" strokeWidth="4" />
    </g>
  </svg>
);
