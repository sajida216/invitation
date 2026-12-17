/** Hand-drawn style palace line-art used as a faint watermark (venue card + closing). */
export default function Palace({ className = '', stroke = '#b98d84', opacity = 0.55 }) {
  const cols = Array.from({ length: 6 }, (_, i) => 138 + i * 24.8);
  const winsL = [40, 66, 92], winsR = [262, 288, 314];
  return (
    <svg viewBox="0 0 400 250" className={className} fill="none" stroke={stroke} strokeWidth="1" opacity={opacity} aria-hidden="true"
      strokeLinecap="round" strokeLinejoin="round">
      {/* dome */}
      <path d="M200 8 V22" /><circle cx="200" cy="6" r="2.2" />
      <path d="M168 62 C168 34 182 22 200 22 C218 22 232 34 232 62" />
      <path d="M176 62 C176 40 187 29 200 29 C213 29 224 40 224 62" strokeOpacity=".7" />
      {[184, 192, 200, 208, 216].map((x) => <path key={x} d={`M${x} ${x === 200 ? 24 : 30} V62`} strokeOpacity=".45" />)}
      <path d="M164 62 H236 M164 66 H236" />
      {[174, 188, 212, 226].map((x) => <rect key={x} x={x - 3} y="48" width="6" height="12" rx="3" strokeOpacity=".6" />)}
      {/* pediment */}
      <path d="M128 112 L200 72 L272 112 Z" /><path d="M138 108 L200 76 L262 108" strokeOpacity=".5" />
      <circle cx="200" cy="98" r="7" /><circle cx="200" cy="98" r="3.5" strokeOpacity=".6" />
      <path d="M126 112 H274 M126 117 H274" />
      {/* centre colonnade */}
      {cols.map((x) => (
        <g key={x}><path d={`M${x} 117 V196`} /><path d={`M${x + 6} 117 V196`} strokeOpacity=".6" /><path d={`M${x - 2} 117 h10 M${x - 2} 196 h10`} /></g>
      ))}
      <path d="M176 196 V160 Q176 148 189 148 Q202 148 202 160 V196" strokeOpacity=".0" />
      <path d="M186 196 V158 Q200 142 214 158 V196" />
      <path d="M192 196 V162 Q200 152 208 162 V196" strokeOpacity=".5" />
      {/* wings */}
      <path d="M30 120 H128 M272 120 H370" /><path d="M30 126 H128 M272 126 H370" />
      <path d="M30 120 V196 M128 120 V196 M272 120 V196 M370 120 V196" />
      <path d="M30 140 H128 M272 140 H370" strokeOpacity=".5" />
      {[...winsL, ...winsR].map((x) => (
        <g key={x}>
          <rect x={x - 7} y="128" width="14" height="30" rx="7" />
          <path d={`M${x} 128 V158`} strokeOpacity=".4" />
          <rect x={x - 7} y="164" width="14" height="30" rx="2" strokeOpacity=".8" />
        </g>
      ))}
      {[34, 124, 276, 366].map((x) => <path key={x} d={`M${x - 4} 120 V108 h8 V120`} strokeOpacity=".5" />)}
      {/* base + steps */}
      <path d="M20 196 H380" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${150 - i * 7} ${200 + i * 6} H${250 + i * 7}`} />)}
      <path d="M118 196 V232 M282 196 V232" strokeOpacity=".4" />
      {/* trees */}
      {[12, 388].map((x) => (
        <g key={x} strokeOpacity=".7">
          <path d={`M${x} 232 V196`} />
          <path d={`M${x} 140 C${x - 11} 160 ${x - 9} 190 ${x} 198 C${x + 9} 190 ${x + 11} 160 ${x} 140`} />
          <path d={`M${x} 150 V196`} strokeOpacity=".4" />
        </g>
      ))}
    </svg>
  );
}
