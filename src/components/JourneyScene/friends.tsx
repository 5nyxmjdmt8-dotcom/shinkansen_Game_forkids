/** Animals met on the way. Each fills the box it is given. */

export const Owl = () => (
  <svg viewBox="0 0 120 150" aria-hidden="true">
    <path d="M22 12L44 26H76L98 12L100 56V96C100 124 82 140 60 140C38 140 20 124 20 96V56Z" fill="#9a6a3f" />
    <path d="M36 88C36 74 84 74 84 88C88 118 76 130 60 130C44 130 32 118 36 88Z" fill="#f0d9ae" />
    <path d="M20 74C6 90 8 116 26 128C34 110 32 90 20 74ZM100 74C114 90 112 116 94 128C86 110 88 90 100 74Z" fill="#7a5130" />
    <g className="blink">
      <circle cx="42" cy="54" r="20" fill="#fff" /><circle cx="78" cy="54" r="20" fill="#fff" />
      <circle cx="44" cy="55" r="10" fill="#26303a" /><circle cx="76" cy="55" r="10" fill="#26303a" />
      <circle cx="47" cy="51" r="3.5" fill="#fff" /><circle cx="79" cy="51" r="3.5" fill="#fff" />
    </g>
    <path d="M53 66H67L60 80Z" fill="#f2a22e" />
    <path d="M42 138V148M50 140V149M70 140V149M78 138V148" stroke="#f2a22e" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

export const Bat = () => (
  <svg viewBox="0 0 180 110" aria-hidden="true">
    <g className="flap">
      <path d="M74 50C54 10 20 12 4 34C18 34 24 42 24 54C36 48 46 54 50 68C58 62 68 64 74 74Z" fill="#7d6bc4" />
      <path d="M106 50C126 10 160 12 176 34C162 34 156 42 156 54C144 48 134 54 130 68C122 62 112 64 106 74Z" fill="#7d6bc4" />
    </g>
    <path d="M66 38L64 12L80 26H100L116 12L114 38C124 72 108 94 90 94C72 94 56 72 66 38Z" fill="#9886de" />
    <circle cx="80" cy="50" r="8" fill="#fff" /><circle cx="101" cy="50" r="8" fill="#fff" />
    <circle cx="81" cy="51" r="4.5" fill="#26303a" /><circle cx="100" cy="51" r="4.5" fill="#26303a" />
    <path d="M80 68C86 76 95 76 101 68" fill="none" stroke="#26303a" strokeWidth="4" strokeLinecap="round" />
    <path d="M84 72L86 78L89 73Z" fill="#fff" />
  </svg>
);

export const Fish = ({ color = '#ff9f3f', fin = '#f08a2c' }: { color?: string; fin?: string }) => (
  <svg viewBox="0 0 130 80" aria-hidden="true">
    <path d="M96 40L128 14C122 32 122 48 128 66Z" fill={fin} />
    <path d="M48 12C54 0 74 0 82 16Z" fill={fin} />
    <path d="M4 42C18 10 70 4 102 40C70 76 20 72 4 42Z" fill={color} />
    <path d="M46 14C54 30 54 52 46 68M70 16C78 32 78 50 70 66" stroke="#fff" strokeOpacity=".75" strokeWidth="7" fill="none" />
    <circle cx="25" cy="35" r="9" fill="#fff" />
    <circle cx="24" cy="36" r="5" fill="#26303a" />
    <path d="M10 50C16 55 22 55 27 50" stroke="#26303a" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
);

export const Whale = () => (
  <svg viewBox="0 0 900 330" aria-hidden="true">
    <path d="M110 150C60 140 20 96 8 40C52 40 86 60 104 92C112 52 142 24 186 18C186 74 170 118 140 146Z" fill="#2f6fa8" />
    <path d="M100 150C200 60 420 20 640 40C800 56 884 118 884 190C884 270 780 316 600 316C360 316 180 250 100 150Z" fill="#3b83c0" />
    <path d="M884 200C880 274 778 316 600 316C460 316 340 294 250 254C420 270 700 268 884 200Z" fill="#dcecf5" />
    <path d="M480 300C500 270 520 262 548 262M570 308C590 276 612 266 640 264M664 308C684 278 706 264 734 258" stroke="#a9c8dc" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M470 214C440 236 400 292 420 322C468 314 524 268 536 222Z" fill="#2f6fa8" />
    <circle cx="752" cy="152" r="17" fill="#fff" /><circle cx="756" cy="154" r="10" fill="#1c2b38" /><circle cx="760" cy="150" r="4" fill="#fff" />
    <path d="M790 196C812 214 846 210 862 188" fill="none" stroke="#1c2b38" strokeWidth="7" strokeLinecap="round" />
    <circle cx="716" cy="190" r="15" fill="#f39aa4" opacity=".6" />
  </svg>
);

export const Elephant = () => (
  <svg viewBox="0 0 260 220" aria-hidden="true">
    <path d="M22 104C8 116 8 140 14 152" fill="none" stroke="#7f8fa3" strokeWidth="8" strokeLinecap="round" />
    <path d="M20 112C20 52 70 30 122 34C172 36 196 70 196 116V206H156V160H84V206H40C38 170 20 150 20 112Z" fill="#93a4b8" />
    <path d="M40 194H76V206H40ZM156 194H196V206H156Z" fill="#dfe6ee" />
    <g className="nod">
      <path d="M150 68C158 26 232 24 240 76C246 116 236 140 240 168C242 184 256 182 254 170" fill="none" stroke="#a3b3c5" strokeWidth="26" strokeLinecap="round" />
      <ellipse cx="190" cy="80" rx="52" ry="50" fill="#a3b3c5" />
      <path d="M176 44C130 22 100 56 112 96C122 128 160 128 172 98Z" fill="#7f8fa3" />
      <path d="M166 58C138 46 122 66 128 92C136 112 158 108 164 90Z" fill="#f0b5bd" />
      <circle cx="206" cy="70" r="9" fill="#fff" /><circle cx="208" cy="71" r="6" fill="#26303a" />
      <path d="M200 110C208 118 218 118 224 112" fill="none" stroke="#5f6f83" strokeWidth="5" strokeLinecap="round" />
      <circle cx="194" cy="96" r="9" fill="#f39aa4" opacity=".6" />
    </g>
  </svg>
);

export const Penguin = () => (
  <svg viewBox="0 0 110 150" aria-hidden="true">
    <path d="M18 66C4 84 4 104 12 112L26 92ZM92 66C106 84 106 104 98 112L84 92Z" fill="#26364a" />
    <path d="M55 6C84 6 94 34 94 70C94 116 82 140 55 140C28 140 16 116 16 70C16 34 26 6 55 6Z" fill="#2f4360" />
    <path d="M55 40C64 26 84 34 80 56C90 100 78 132 55 132C32 132 20 100 30 56C26 34 46 26 55 40Z" fill="#fff" />
    <circle cx="42" cy="50" r="5.5" fill="#26303a" /><circle cx="68" cy="50" r="5.5" fill="#26303a" />
    <path d="M45 58H65L55 70Z" fill="#f2a22e" />
    <circle cx="35" cy="62" r="6" fill="#f7b3ae" /><circle cx="75" cy="62" r="6" fill="#f7b3ae" />
    <path d="M22 78C40 92 70 92 88 78V92C70 104 40 104 22 92Z" fill="#dd2c33" /><path d="M66 94H82V122H66Z" fill="#dd2c33" />
    <ellipse cx="38" cy="142" rx="16" ry="7" fill="#f2a22e" /><ellipse cx="72" cy="142" rx="16" ry="7" fill="#f2a22e" />
  </svg>
);

export const Duck = () => (
  <svg viewBox="0 0 150 130" aria-hidden="true">
    <path d="M20 74C8 66 4 54 6 46C20 56 34 60 48 60H78C70 50 66 40 68 30C72 6 112 4 118 30C120 42 116 52 112 58C126 76 122 108 92 114H56C34 112 22 96 20 74Z" fill="#ffd23f" />
    <path d="M44 74C56 66 82 68 90 80C82 98 54 98 44 74Z" fill="#f0b21f" />
    <path d="M116 30C130 26 144 30 146 36C140 46 126 46 116 42Z" fill="#f28a2e" />
    <circle cx="100" cy="28" r="6" fill="#26303a" />
    <path d="M62 114V126H74M86 114V126H98" fill="none" stroke="#f28a2e" strokeWidth="6" strokeLinecap="round" />
  </svg>
);
