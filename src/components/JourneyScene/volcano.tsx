import type { Journey } from '../../lib/content';
import { Along, Drift, Ground, Prop } from './scenery';

/** The land of volcanoes: a warm slope behind the rails, with pools of lava. */
const LAND = { from: 4500, to: 14000, height: 215 };
const flat = () => 0;

const Puffs = ({ x, y, size = 1, many }: { x: number; y: number; size?: number; many?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`} fill={many ? '#fff' : '#f4e9e4'}>
    {Array.from({ length: many ? 4 : 3 }, (_, i) => <circle key={i} className="smoke" style={{ animationDelay: `${-i * (many ? 0.9 : 1.2)}s` }} cx={[0, 14, -12, 6][i]} cy="0" r={[34, 28, 31, 26][i]} />)}
  </g>
);

const CONE = 'M8 420C70 380 150 210 186 96C206 84 274 84 294 96C330 210 410 380 472 420Z';

/** The volcano that is fed with letters: more smoke after the first, and after the second it goes off, with stars. */
export const Volcano = ({ fed = 0 }: { fed?: number }) => (
  <svg viewBox="0 0 480 420" aria-hidden="true">
    {fed > 1 && (
      <g className="erupting">
        <path d="M204 104C200 40 214 0 206 -40C226 -20 232 -44 240 -64C248 -44 256 -20 276 -40C266 0 280 40 276 104Z" fill="#ff8a2b" />
        <path d="M220 104C218 60 230 30 226 4C236 14 246 14 254 4C250 34 262 60 260 104Z" fill="#ffd34d" />
      </g>
    )}
    <Puffs x={240} y={fed > 1 ? -40 : 62} size={fed ? 1.25 : 0.9} many={fed > 0} />
    <path d={CONE} fill="#9a5b48" /><path d="M294 96C330 210 410 380 472 420H330C350 320 300 180 262 92C276 90 288 92 294 96Z" fill="#7e4639" />
    <path d="M186 96C206 84 274 84 294 96L312 146C300 170 288 140 274 150S262 226 244 226S230 160 214 158S186 180 170 142Z" fill="#ff7a2f" />
    <path d="M200 100C220 92 260 92 280 100L290 128C276 136 268 118 256 128S248 176 240 176S230 130 218 130S198 142 188 128Z" fill="#ffc23d" />
    <ellipse cx="240" cy="96" rx="54" ry="13" fill="#5c2f2a" /><ellipse cx="240" cy="98" rx="40" ry="8" fill="#ffb02e" />
    <circle cx="196" cy="262" r="19" fill="#fff" /><circle cx="284" cy="262" r="19" fill="#fff" /><circle cx="200" cy="264" r="11" fill="#2f1d1a" /><circle cx="280" cy="264" r="11" fill="#2f1d1a" /><circle cx="204" cy="259" r="4" fill="#fff" /><circle cx="284" cy="259" r="4" fill="#fff" />
    <circle cx="162" cy="298" r="16" fill="#e58a78" opacity=".8" /><circle cx="318" cy="298" r="16" fill="#e58a78" opacity=".8" />
    {fed ? <path d="M208 298C216 340 264 340 272 298Z" fill="#5c2420" stroke="#4a1d1a" strokeWidth="5" strokeLinejoin="round" /> : <ellipse cx="240" cy="310" rx="24" ry="20" fill="#5c2420" stroke="#4a1d1a" strokeWidth="5" />}
    {fed > 1 && (
      <g className="erupting" fill="#ffd34d" stroke="#f09a1a" strokeWidth="4" strokeLinejoin="round">
        {[[96, 10, 1], [160, -50, 0.8], [330, -46, 0.9], [392, 18, 1.1], [54, 96, 0.7], [430, 104, 0.8]].map(([x, y, s]) => <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M0 -30L9 -10L30 -9L14 5L20 26L0 14L-20 26L-14 5L-30 -9L-9 -10Z" />)}
      </g>
    )}
  </svg>
);

/** Far bigger than the train. */
const Giant = ({ x, y, width }: { x: number; y: number; width: number }) => (
  <Prop x={x} y={y} width={width} height={width * 0.44}>
    <svg viewBox="0 0 1200 528" aria-hidden="true">
      <Puffs x={600} y={40} size={2.6} many />
      <path d="M10 528C200 480 390 260 480 70C520 46 680 46 720 70C810 260 1000 480 1190 528Z" fill="#a2614d" />
      <path d="M720 70C810 260 1000 480 1190 528H860C860 400 740 220 640 56C680 56 706 62 720 70Z" fill="#87503f" />
      <path d="M480 70C520 46 680 46 720 70L756 150C730 190 710 130 680 150S662 300 624 300S596 190 566 176S500 230 446 142Z" fill="#ff7a2f" />
      <path d="M506 78C540 60 660 60 694 78L712 116C690 134 676 100 650 118S634 220 610 220S588 130 562 128S516 156 484 118Z" fill="#ffc23d" />
      <ellipse cx="600" cy="70" rx="118" ry="22" fill="#5c2f2a" /><ellipse cx="600" cy="74" rx="92" ry="14" fill="#ffb02e" />
      <path d="M250 440L300 380M330 470L392 372M900 470L852 390" stroke="#87503f" strokeWidth="14" strokeLinecap="round" opacity=".6" />
    </svg>
  </Prop>
);

const Rock = ({ x, y, size = 1 }: { x: number; y: number; size?: number }) => (
  <Prop x={x} y={y} width={170 * size} height={110 * size}>
    <svg viewBox="0 0 170 110" aria-hidden="true"><path d="M6 110C0 74 26 60 44 34C66 4 110 8 124 38C146 48 168 74 164 110Z" fill="#8d6a60" /><path d="M124 38C146 48 168 74 164 110H112C122 84 110 56 96 16C108 20 118 26 124 38Z" fill="#735349" /></svg>
  </Prop>
);

const Fern = ({ x, y, size = 1 }: { x: number; y: number; size?: number }) => (
  <Prop x={x} y={y} width={190 * size} height={150 * size}>
    <svg viewBox="0 0 190 150" aria-hidden="true"><path d="M95 150C90 100 60 60 8 66C30 90 60 110 95 150C96 90 84 40 44 10C40 60 60 110 95 150C98 90 110 40 148 10C150 60 130 110 95 150C104 100 130 64 184 68C160 92 130 112 95 150Z" fill="#4c9a58" /></svg>
  </Prop>
);

export function VolcanoBehind({ journey }: { journey: Journey }) {
  const { from, to, height } = LAND;
  const top = height - 20;
  return (
    <>
      <Giant x={5215} y={top - 12} width={960} />
      <Giant x={10110} y={top - 8} width={560} /><Giant x={12180} y={top - 8} width={700} />
      {([[4780, 0.9], [6420, 1.2], [8420, 1], [10720, 0.8], [12000, 1.1], [13000, 0.9]] as const).map(([x, size]) => <Rock key={x} x={x} y={top - 4} size={size} />)}
      {([[6620, 1.1], [8330, 1], [8620, 1.2], [11980, 1], [12900, 1.2], [13180, 1]] as const).map(([x, size]) => <Fern key={x} x={x} y={top - 6} size={size} />)}
      <Along from={from - 400} to={to + 400}>
        <path d={`M${from - 400} 0C${from} -20 ${from + 100} ${-height} ${from + 700} ${-height}H${to - 700}C${to - 100} ${-height} ${to} -20 ${to + 400} 0V60H${from - 400}Z`} fill="#d9a27c" />
        {[5480, 6560, 8300, 10380, 12400, 13050].map((x, i) => (
          <g key={x} transform={`translate(${x} ${-(120 + (i % 2) * 24)})`}>
            <ellipse rx="112" ry="30" fill="#8d5844" /><ellipse className="lava" cy="4" rx="98" ry="23" fill="#ff7a2f" /><ellipse cx="-14" cy="6" rx="58" ry="12" fill="#ffc23d" />
            <circle className="smoke" cx="30" cy="-8" r="12" fill="#ffb35c" style={{ animationDelay: `${-i}s` }} />
          </g>
        ))}
        {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${from + 560 + i * 400} ${-(70 + ((i * 47) % 90))}q60 -22 130 0`} fill="none" stroke="#c48a66" strokeWidth="9" strokeLinecap="round" />)}
      </Along>
      <Ground rail={flat} from={0} to={from} colors={['#7cc35d', '#69b14d']} />
      <Ground rail={flat} from={from} to={to} colors={['#c98f6c', '#b47a59']} />
      <Ground rail={flat} from={to} to={journey.length} colors={['#7cc35d', '#69b14d']} />
      {[2500, 2950, 3400, 3850].map((x, i) => <Fern key={x} x={x} y={-6} size={0.9 + (i % 2) * 0.3} />)}
    </>
  );
}

export const VolcanoFront = () => <><Drift x={LAND.from} color="#c98f6c" /><Drift x={LAND.to} color="#7cc35d" /></>;
