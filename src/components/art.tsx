/** Reusable illustrations. Each fills the box it is given. */

export function Apple({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 104" aria-hidden="true">
      <path d="M51 30C49 18 52 9 60 3" fill="none" stroke="#7a4a25" strokeWidth="6" strokeLinecap="round" />
      <path d="M56 19C64 5 82 4 92 11C84 25 68 28 56 19Z" fill="#5aa845" />
      <path d="M50 30C36 19 6 23 6 56C6 82 25 102 39 101C45 100 47 98 50 98C53 98 55 100 61 101C75 102 94 82 94 56C94 23 64 19 50 30Z" fill="#dd2c33" />
      <path d="M50 98C53 98 55 100 61 101C75 102 94 82 94 56C94 43 89 34 82 29C90 58 74 86 50 98Z" fill="#b51a2b" />
      <path d="M18 54C18 42 25 35 33 34" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

export function Star({ className, empty }: { className?: string; empty?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="M50 6L63 35L95 38L71 59L78 91L50 74L22 91L29 59L5 38L37 35Z"
        fill={empty ? 'rgba(255,255,255,.55)' : '#ffc933'}
        stroke={empty ? '#9fb6c2' : '#e79a12'}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      {!empty && <path d="M35 45L43 43L48 32" fill="none" stroke="#fff3c2" strokeWidth="6" strokeLinecap="round" />}
    </svg>
  );
}

/** The stationmaster: a calico cat in a conductor's cap. */
export function StationCat({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 140 190" aria-hidden="true">
      <path d="M108 168C138 166 134 128 122 118" fill="none" stroke="#e79a4a" strokeWidth="13" strokeLinecap="round" />
      <path d="M36 184C26 140 44 110 70 110C96 110 114 140 104 184Z" fill="#24416b" />
      <path d="M70 116V182" stroke="#f3c644" strokeWidth="3" strokeDasharray="1 14" strokeLinecap="round" />
      <path d="M58 112L70 126L82 112Z" fill="#fff" />
      <path d="M64 118L70 124L76 118L73 142H67Z" fill="#cf2f3e" />
      <g className="cat-wave">
        <path d="M42 130C24 124 16 108 18 90" fill="none" stroke="#24416b" strokeWidth="17" strokeLinecap="round" />
        <circle cx="18" cy="84" r="12" fill="#fff" />
      </g>
      <path d="M98 132C106 142 108 152 104 162" fill="none" stroke="#24416b" strokeWidth="16" strokeLinecap="round" />
      <ellipse cx="52" cy="184" rx="15" ry="6" fill="#fff" />
      <ellipse cx="88" cy="184" rx="15" ry="6" fill="#fff" />
      <path d="M28 60L26 26L52 40Z" fill="#e79a4a" />
      <path d="M112 60L114 26L88 40Z" fill="#4b3a34" />
      <ellipse cx="70" cy="74" rx="46" ry="40" fill="#fff" />
      <path d="M24 74C24 48 42 34 62 34C62 56 46 70 24 74Z" fill="#e79a4a" />
      <path d="M116 74C116 50 100 35 82 34C82 54 96 68 116 74Z" fill="#4b3a34" />
      <circle cx="53" cy="76" r="6" fill="#26303a" />
      <circle cx="87" cy="76" r="6" fill="#26303a" />
      <circle cx="55" cy="74" r="2" fill="#fff" />
      <circle cx="89" cy="74" r="2" fill="#fff" />
      <path d="M66 86H74L70 91Z" fill="#e9808a" />
      <path d="M58 94C62 99 68 99 70 93C72 99 78 99 82 94" fill="none" stroke="#26303a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="42" cy="88" r="6" fill="#f7b3ae" />
      <circle cx="98" cy="88" r="6" fill="#f7b3ae" />
      <path d="M34 42C36 16 104 16 106 42C86 34 54 34 34 42Z" fill="#24416b" />
      <path d="M32 44C54 32 86 32 108 44L104 51C84 41 56 41 36 51Z" fill="#cf2f3e" />
      <circle cx="70" cy="27" r="6" fill="#f3c644" />
    </svg>
  );
}

export function AppleTree({ apples = true, className }: { apples?: boolean; className?: string }) {
  const spots = [[70, 90], [128, 62], [186, 96], [104, 132], [160, 136]];
  return (
    <svg className={className} viewBox="0 0 256 320" aria-hidden="true">
      <path d="M112 316C120 270 118 220 112 180H146C140 220 140 270 150 316Z" fill="#8a5a33" />
      <path d="M128 236L166 190" stroke="#8a5a33" strokeWidth="13" strokeLinecap="round" />
      <path d="M52 186C10 184 4 128 38 112C24 66 74 34 108 48C126 8 194 14 202 58C244 62 254 122 224 140C226 184 176 202 150 186C122 208 78 206 52 186Z" fill="#4c9f47" />
      <path d="M50 116C50 86 82 66 108 74C126 44 168 46 182 70C150 66 134 84 124 100C98 92 70 98 50 116Z" fill="#6bbb58" />
      {apples && spots.map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle r="14" fill="#dd2c33" />
          <path d="M-7 -4C-6 -8 -3 -9 -1 -9" stroke="#fff" strokeOpacity=".8" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M0 -13C0 -18 3 -21 6 -22" stroke="#7a4a25" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}

export function Fuji({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 900 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <path d="M0 300C180 270 290 160 376 40C400 16 500 16 524 40C610 160 720 270 900 300Z" fill="#8fb6d8" />
      <path d="M376 40C400 16 500 16 524 40C544 68 562 92 582 116L548 104L520 136L486 108L450 146L414 108L382 134L354 104L318 116C338 92 356 68 376 40Z" fill="#fff" />
    </svg>
  );
}
