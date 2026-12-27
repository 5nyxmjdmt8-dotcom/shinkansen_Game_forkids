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

/** A T. rex curled up asleep. */
export const SleepingDino = () => (
  <svg viewBox="0 0 620 300" aria-hidden="true">
    <g transform="translate(620 0) scale(-1 1)">
    <g className="breathing">
      <path d="M40 288C-14 262 8 196 66 190C110 90 236 62 330 100C392 124 420 170 424 214L430 296H60Z" fill="#58a868" />
      <path d="M40 288C-14 262 8 196 66 190C40 226 58 262 120 262H250V296H60Z" fill="#478f58" />
      <path d="M128 122L140 84L170 100L190 64L220 82L246 52L270 80L304 62L318 96C250 72 176 84 128 122Z" fill="#f2a24a" />
      <path d="M210 296C190 236 226 196 276 204C326 212 338 262 322 296Z" fill="#4c9a5d" />
      <path d="M250 280H344C362 282 362 298 344 298H240Z" fill="#478f58" />
      <circle cx="150" cy="156" r="14" fill="#478f58" /><circle cx="196" cy="126" r="11" fill="#478f58" /><circle cx="340" cy="140" r="12" fill="#478f58" />
    </g>
    <path d="M356 236C350 176 406 160 462 170C540 172 606 204 606 250C606 286 580 298 540 298H400C368 298 356 276 356 236Z" fill="#63b574" />
    <path d="M430 272C480 284 550 282 604 256C606 284 584 298 540 298H436C424 290 422 278 430 272Z" fill="#d9efb8" />
    <path d="M440 214C450 226 470 226 480 214" fill="none" stroke="#26303a" strokeWidth="6" strokeLinecap="round" />
    <path d="M436 270C490 282 550 280 602 256" fill="none" stroke="#2f6e40" strokeWidth="5" strokeLinecap="round" />
    <path d="M494 276L502 290L512 278ZM532 276L541 288L549 273Z" fill="#fff" />
    <ellipse cx="582" cy="216" rx="6" ry="4" fill="#2f6e40" /><circle cx="456" cy="242" r="14" fill="#f39aa4" opacity=".6" />
    </g>
    {[0, 1, 2].map((i) => (
      <text key={i} className="dreaming" style={{ animationDelay: `${-i * 0.8}s` }} x={20 + i * 26} y={150 - i * 12} fontSize={48 - i * 8} fontWeight="700" fill="#fff" stroke="#3c6f9c" strokeWidth="2">z</text>
    ))}
  </svg>
);

/** The same T. rex, up and waving. */
export const Dino = () => (
  <svg viewBox="0 0 460 500" aria-hidden="true">
    <path d="M6 402C60 420 104 398 130 330L210 440C150 470 60 460 6 402Z" fill="#478f58" />
    <path d="M150 180L112 196L132 224L92 246L120 272L84 300L118 322L190 260Z" fill="#f2a24a" />
    <path d="M182 150C122 226 104 330 142 412C166 456 290 458 316 404C344 336 334 240 308 178Z" fill="#58a868" />
    <path d="M234 210C214 280 212 360 236 430C290 440 318 412 324 360C334 300 326 250 310 204Z" fill="#d9efb8" />
    <path d="M150 390C134 430 146 470 150 480H226C240 480 238 462 220 460C226 430 220 390 190 380ZM252 400C244 430 250 466 252 480H330C344 480 342 462 324 460C332 430 322 396 296 386Z" fill="#4c9a5d" />
    <path d="M150 104C150 36 214 14 282 20C372 24 440 60 440 110C440 158 396 178 336 178H214C172 178 150 150 150 104Z" fill="#63b574" />
    <path d="M244 134C300 152 384 148 438 116C436 160 394 178 336 178H262C240 170 234 146 244 134Z" fill="#c9414f" />
    <path d="M262 178C284 158 352 156 392 168C376 176 356 178 336 178Z" fill="#f39aa4" />
    <path d="M272 142L282 160L294 144ZM314 145L325 162L336 144ZM358 141L369 157L379 136Z" fill="#fff" />
    <circle cx="242" cy="78" r="21" fill="#fff" /><circle cx="248" cy="80" r="12" fill="#26303a" /><circle cx="252" cy="75" r="4.5" fill="#fff" />
    <ellipse cx="412" cy="74" rx="6" ry="5" fill="#2f6e40" /><circle cx="222" cy="122" r="14" fill="#f39aa4" opacity=".6" />
    <path d="M296 280C320 292 340 288 352 276" fill="none" stroke="#478f58" strokeWidth="22" strokeLinecap="round" />
    <g className="waving">
      <path d="M314 238C342 240 362 224 368 202" fill="none" stroke="#63b574" strokeWidth="24" strokeLinecap="round" />
      <path d="M360 204L352 184M370 202L372 180M378 208L392 192" stroke="#63b574" strokeWidth="10" strokeLinecap="round" />
    </g>
  </svg>
);

/** The rabbit in the moon. */
export const Rabbit = () => (
  <svg viewBox="0 0 130 180" aria-hidden="true">
    <path d="M44 66C26 40 22 4 38 4C54 4 58 40 58 64ZM72 64C70 38 76 2 92 4C108 6 100 42 86 68Z" fill="#fff" stroke="#c9cfe6" strokeWidth="3" />
    <path d="M44 56C36 36 34 14 39 14C46 14 50 38 51 56ZM79 56C79 36 85 13 91 14C96 16 91 40 84 58Z" fill="#f7b3ae" />
    <path d="M64 100C94 100 104 126 100 150C98 168 88 174 64 174C40 174 30 168 28 150C24 126 34 100 64 100Z" fill="#fff" stroke="#c9cfe6" strokeWidth="3" />
    <path d="M34 116C24 126 20 138 26 146" stroke="#fff" strokeWidth="14" strokeLinecap="round" fill="none" />
    <g className="rabbit-wave"><path d="M92 114C106 108 112 98 114 86" stroke="#fff" strokeWidth="14" strokeLinecap="round" fill="none" /></g>
    <path d="M65 54C94 54 106 72 104 90C102 110 86 116 65 116C44 116 28 110 26 90C24 72 36 54 65 54Z" fill="#fff" stroke="#c9cfe6" strokeWidth="3" />
    <circle cx="48" cy="84" r="6" fill="#26303a" /><circle cx="82" cy="84" r="6" fill="#26303a" /><circle cx="50" cy="82" r="2" fill="#fff" /><circle cx="84" cy="82" r="2" fill="#fff" />
    <path d="M61 92H69L65 97ZM65 97C64 103 57 103 56 99M65 97C66 103 73 103 74 99" fill="#e88a94" stroke="#a65a66" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="38" cy="97" r="7" fill="#f7b3ae" /><circle cx="92" cy="97" r="7" fill="#f7b3ae" />
    <ellipse cx="46" cy="172" rx="16" ry="7" fill="#fff" stroke="#c9cfe6" strokeWidth="3" /><ellipse cx="82" cy="172" rx="16" ry="7" fill="#fff" stroke="#c9cfe6" strokeWidth="3" />
  </svg>
);

export const Gingerbread = () => (
  <svg viewBox="0 0 120 160" aria-hidden="true">
    <path d="M60 6C82 6 94 22 94 38C94 50 88 58 80 64C96 66 110 58 116 72C120 86 102 92 86 92C88 106 98 124 100 138C100 156 76 158 70 142L60 116L50 142C44 158 20 156 20 138C22 124 32 106 34 92C18 92 0 86 4 72C10 58 24 66 40 64C32 58 26 50 26 38C26 22 38 6 60 6Z" fill="#c98544" stroke="#fff3df" strokeWidth="5" strokeLinejoin="round" />
    <circle cx="48" cy="34" r="5" fill="#3a2414" /><circle cx="72" cy="34" r="5" fill="#3a2414" />
    <path d="M46 46C52 54 68 54 74 46" fill="none" stroke="#3a2414" strokeWidth="4" strokeLinecap="round" />
    <circle cx="38" cy="44" r="5" fill="#f08a8a" /><circle cx="82" cy="44" r="5" fill="#f08a8a" />
    <circle cx="60" cy="76" r="6" fill="#e2578f" /><circle cx="60" cy="96" r="6" fill="#5ec46a" />
    <path d="M14 72L20 84M106 72L100 84M26 136L42 142M94 136L78 142" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

export const Bear = () => (
  <svg viewBox="0 0 130 170" aria-hidden="true">
    <ellipse cx="42" cy="156" rx="22" ry="13" fill="#8a5a33" /><ellipse cx="88" cy="156" rx="22" ry="13" fill="#8a5a33" />
    <path d="M65 78C98 78 110 104 106 132C104 152 90 160 65 160S26 152 24 132C20 104 32 78 65 78Z" fill="#a9713f" />
    <ellipse cx="65" cy="124" rx="25" ry="29" fill="#ecc998" />
    <path d="M30 96C16 104 10 118 12 132" fill="none" stroke="#a9713f" strokeWidth="18" strokeLinecap="round" />
    <path d="M100 96C114 88 120 76 118 62" fill="none" stroke="#a9713f" strokeWidth="18" strokeLinecap="round" />
    <circle cx="28" cy="20" r="17" fill="#a9713f" /><circle cx="28" cy="20" r="8" fill="#ecc998" /><circle cx="102" cy="20" r="17" fill="#a9713f" /><circle cx="102" cy="20" r="8" fill="#ecc998" />
    <circle cx="65" cy="48" r="44" fill="#a9713f" />
    <ellipse cx="65" cy="62" rx="21" ry="16" fill="#ecc998" /><ellipse cx="65" cy="54" rx="9" ry="6" fill="#3a2414" />
    <path d="M55 65C59 72 71 72 75 65" fill="none" stroke="#3a2414" strokeWidth="4" strokeLinecap="round" />
    <circle cx="46" cy="42" r="5.5" fill="#26303a" /><circle cx="84" cy="42" r="5.5" fill="#26303a" />
    <circle cx="34" cy="58" r="7" fill="#f08a8a" opacity=".7" /><circle cx="96" cy="58" r="7" fill="#f08a8a" opacity=".7" />
  </svg>
);

export const Bird = ({ color = '#ff8a5c', wing = '#e2683a' }: { color?: string; wing?: string }) => (
  <svg viewBox="0 0 140 110" aria-hidden="true">
    <path d="M112 62L138 46L134 66L140 82L112 76Z" fill={wing} />
    <path d="M22 44C22 18 60 10 80 32C104 38 122 54 118 70C112 92 76 98 54 90C32 84 22 66 22 44Z" fill={color} />
    <path d="M52 88C72 94 100 88 112 74C92 78 66 70 46 74Z" fill="#fff3df" />
    <path d="M24 42L2 50L24 60Z" fill="#ffc933" />
    <circle cx="42" cy="42" r="8" fill="#fff" /><circle cx="40" cy="42" r="5" fill="#26303a" /><circle cx="50" cy="58" r="6" fill="#f08a8a" opacity=".8" />
    <path className="bird-wing" d="M58 62C66 34 96 12 122 12C116 40 100 66 78 74C66 78 56 72 58 62Z" fill={wing} />
  </svg>
);

const Eye = ({ x, y, r = 7 }: { x: number; y: number; r?: number }) => (
  <><circle cx={x} cy={y} r={r} fill="#26303a" /><circle cx={x + r * 0.3} cy={y - r * 0.35} r={r * 0.35} fill="#fff" /></>
);

export const Cow = () => (
  <svg viewBox="0 0 260 210" aria-hidden="true">
    <path d="M24 84C6 96 8 130 14 150" fill="none" stroke="#e9e4da" strokeWidth="8" strokeLinecap="round" /><circle cx="14" cy="154" r="9" fill="#3a3230" />
    <path d="M50 140V200H78V150ZM150 140V200H178V140Z" fill="#fbf8f1" /><path d="M50 188H78V204H50ZM150 188H178V204H150Z" fill="#4a3f3a" />
    <path d="M22 100C22 66 46 58 80 58H160C190 58 200 80 200 112C200 146 184 160 150 160H70C38 160 22 140 22 100Z" fill="#fbf8f1" stroke="#cfc6b8" strokeWidth="3" />
    <path d="M56 60C48 92 70 108 92 98C112 88 108 66 98 58H80C70 58 62 58 56 60ZM118 160C112 134 130 122 150 130C168 138 170 152 162 160Z" fill="#3a3230" />
    <path d="M92 156C92 176 126 176 126 156Z" fill="#f5b0b4" />
    <g className="nod">
      <path d="M160 38C150 28 150 14 158 8C160 20 168 26 178 28ZM224 38C234 28 234 14 226 8C224 20 216 26 206 28Z" fill="#e8d6a8" stroke="#b79f68" strokeWidth="2" />
      <path d="M156 50C138 40 126 48 124 58C136 70 150 68 160 62ZM228 50C246 40 258 48 258 58C248 70 234 68 224 62Z" fill="#3a3230" />
      <path d="M192 24C220 24 234 42 232 68C230 96 222 122 192 122C162 122 154 96 152 68C150 42 164 24 192 24Z" fill="#fbf8f1" stroke="#cfc6b8" strokeWidth="3" />
      <path d="M154 58C152 40 164 26 184 25C186 48 176 74 160 80C156 74 154 66 154 58Z" fill="#3a3230" />
      <ellipse cx="192" cy="104" rx="36" ry="24" fill="#f5b0b4" /><ellipse cx="179" cy="100" rx="5" ry="6" fill="#b8656e" /><ellipse cx="205" cy="100" rx="5" ry="6" fill="#b8656e" />
      <path d="M180 114C186 120 198 120 204 114" fill="none" stroke="#b8656e" strokeWidth="4" strokeLinecap="round" />
      <circle cx="173" cy="62" r="10" fill="#fff" /><Eye x={174} y={63} /><Eye x={211} y={63} />
    </g>
  </svg>
);

export const Sheep = () => (
  <svg viewBox="0 0 240 200" aria-hidden="true">
    <path d="M62 140V192H82V140ZM140 140V192H160V140Z" fill="#4a4250" />
    <path d="M40 140C14 136 8 108 24 94C14 70 36 50 58 58C68 34 102 32 114 48C132 32 164 40 168 62C192 62 204 88 190 104C204 124 188 146 166 142C156 160 128 162 116 148C102 164 72 162 64 146C56 150 46 148 40 140Z" fill="#fffdf6" stroke="#cfc8bd" strokeWidth="4" />
    <path d="M60 84C70 78 80 82 82 92M96 116C106 110 116 114 118 124M106 74C116 68 126 72 128 82M58 120C66 114 76 118 78 126" fill="none" stroke="#dcd5c8" strokeWidth="5" strokeLinecap="round" />
    <g className="nod">
      <path d="M152 78C134 72 124 82 126 94C138 100 150 96 156 90ZM216 78C234 72 242 82 238 94C228 100 218 96 212 90Z" fill="#4a4250" />
      <path d="M184 50C208 50 220 66 218 90C216 114 206 132 184 132C162 132 152 114 150 90C148 66 160 50 184 50Z" fill="#5b5262" />
      <path d="M150 66C142 48 160 34 172 42C180 28 202 32 204 44C220 40 228 58 216 68C204 76 196 66 184 68C170 72 160 78 150 66Z" fill="#fffdf6" stroke="#cfc8bd" strokeWidth="3" />
      <circle cx="169" cy="88" r="10" fill="#fff" /><circle cx="200" cy="88" r="10" fill="#fff" /><Eye x={170} y={89} r={6} /><Eye x={201} y={89} r={6} />
      <path d="M176 110C182 116 188 116 194 110" fill="none" stroke="#f3c3c8" strokeWidth="5" strokeLinecap="round" />
    </g>
  </svg>
);

export const Pig = () => (
  <svg viewBox="0 0 250 190" aria-hidden="true">
    <path d="M26 92C6 92 2 72 14 66C26 62 30 78 18 80" fill="none" stroke="#e58a9c" strokeWidth="7" strokeLinecap="round" />
    <path d="M54 130V182H82V140ZM146 130V182H174V130Z" fill="#f29bab" /><path d="M54 170H82V184H54ZM146 170H174V184H146Z" fill="#a85868" />
    <path d="M22 100C22 58 58 42 108 42C162 42 194 62 194 104C194 142 160 156 108 156C54 156 22 140 22 100Z" fill="#f9b3bf" stroke="#e08a9b" strokeWidth="3" />
    <g className="nod">
      <path d="M148 46C136 22 146 14 170 32ZM222 46C234 22 224 14 200 32Z" fill="#f29bab" stroke="#e08a9b" strokeWidth="3" />
      <path d="M185 26C218 26 236 48 234 78C232 108 214 124 185 124C156 124 138 108 136 78C134 48 152 26 185 26Z" fill="#fcc1cb" stroke="#e08a9b" strokeWidth="3" />
      <ellipse cx="185" cy="88" rx="27" ry="20" fill="#f08ea0" /><ellipse cx="176" cy="88" rx="5" ry="8" fill="#a84a5d" /><ellipse cx="194" cy="88" rx="5" ry="8" fill="#a84a5d" />
      <Eye x={160} y={64} /><Eye x={210} y={64} /><path d="M172 113C180 119 190 119 198 113" fill="none" stroke="#a84a5d" strokeWidth="4" strokeLinecap="round" />
      <circle cx="150" cy="88" r="8" fill="#f58c9f" opacity=".7" /><circle cx="221" cy="88" r="8" fill="#f58c9f" opacity=".7" />
    </g>
  </svg>
);

export const Goat = () => (
  <svg viewBox="0 0 230 220" aria-hidden="true">
    <path d="M28 96L10 76L34 80Z" fill="#e9e4da" />
    <path d="M52 140L44 212H66L78 150ZM136 140L140 212H162L160 140Z" fill="#e9e4da" /><path d="M46 198H67L66 214H44ZM139 198H162V214H140Z" fill="#5a4c44" />
    <path d="M24 104C26 78 50 76 90 78C130 78 150 66 172 78C182 108 172 152 140 156H66C36 156 22 136 24 104Z" fill="#fbf8f1" stroke="#cfc6b8" strokeWidth="3" />
    <g className="nod">
      <path d="M158 34C146 14 130 6 112 10C130 18 138 34 146 46ZM190 32C186 12 174 -2 156 -4C168 8 172 22 174 36Z" fill="#a08c74" stroke="#7a6853" strokeWidth="3" />
      <path d="M150 58C130 56 120 66 122 76C136 82 148 76 156 70Z" fill="#e9e4da" stroke="#cfc6b8" strokeWidth="3" />
      <path d="M176 28C200 28 210 44 214 64C218 84 222 102 206 108C186 114 160 104 152 84C144 58 152 28 176 28Z" fill="#fbf8f1" stroke="#cfc6b8" strokeWidth="3" />
      <path d="M176 104C178 122 186 134 194 140C200 128 202 118 200 106Z" fill="#e9e4da" stroke="#cfc6b8" strokeWidth="3" />
      <Eye x={172} y={62} /><Eye x={200} y={62} r={6} /><path d="M206 88L216 86M190 98C198 102 206 102 212 98" fill="none" stroke="#7a6853" strokeWidth="4" strokeLinecap="round" />
    </g>
  </svg>
);

export const Tiger = () => (
  <svg viewBox="0 0 230 220" aria-hidden="true">
    <path d="M176 176C214 176 222 140 206 122" fill="none" stroke="#f59a2e" strokeWidth="18" strokeLinecap="round" /><path d="M214 150L198 146M212 128L200 134" stroke="#26303a" strokeWidth="7" strokeLinecap="round" />
    <path d="M56 212C46 160 70 124 114 124S182 160 172 212Z" fill="#f59a2e" /><path d="M84 212C80 176 94 152 114 152S148 176 144 212Z" fill="#fff6e6" />
    <path d="M60 172L78 176M58 192L76 194M168 172L150 176M170 192L152 194" stroke="#26303a" strokeWidth="7" strokeLinecap="round" />
    <circle cx="54" cy="42" r="22" fill="#f59a2e" /><circle cx="174" cy="42" r="22" fill="#f59a2e" /><circle cx="54" cy="44" r="11" fill="#fff6e6" /><circle cx="174" cy="44" r="11" fill="#fff6e6" />
    <path d="M114 22C168 22 194 52 192 88C190 128 156 146 114 146S38 128 36 88C34 52 60 22 114 22Z" fill="#f9a83c" />
    <path d="M114 28V52M98 32L102 52M130 32L126 52M40 80L60 84M40 98L60 98M188 80L168 84M188 98L168 98" stroke="#26303a" strokeWidth="7" strokeLinecap="round" />
    <path d="M114 96C140 90 158 104 152 122C146 136 82 136 76 122C70 104 88 90 114 96Z" fill="#fff6e6" />
    <Eye x={84} y={78} r={9} /><Eye x={144} y={78} r={9} /><path d="M104 98H124L114 110Z" fill="#e2607a" /><path d="M114 110C112 122 98 122 96 116M114 110C116 122 130 122 132 116" fill="none" stroke="#26303a" strokeWidth="4" strokeLinecap="round" />
  </svg>
);
