import type { Journey } from '../../lib/content';
import { Along, Ground, Prop } from './scenery';

/** The rainbow village: painted houses and flower beds on a green slope behind the rails. */
const VILLAGE = { from: 4500, to: 18600, height: 215 };
const flat = () => 0;

const BANDS = [['red', '#ef4b52'], ['yellow', '#ffcf33'], ['green', '#4dba5f'], ['blue', '#3f7fe8']] as const;
export type Band = (typeof BANDS)[number][0];

/** The rainbow of four colours, with only the painted ones filled in. */
export const FourRainbow = ({ painted }: { painted: Band[] }) => (
  <svg viewBox="0 0 480 290" aria-hidden="true">
    {BANDS.map(([band, color], i) => {
      const r = 206 - i * 38;
      const d = `M${240 - r} 262A${r} ${r} 0 0 1 ${240 + r} 262`;
      return (
        <g key={band} fill="none">
          <path d={d} stroke="#fff" strokeOpacity=".75" strokeWidth="38" /><path d={d} stroke="#9bb4c9" strokeWidth="4" strokeDasharray="14 12" />
          {painted.includes(band) && <path className="band" d={d} pathLength="100" stroke={color} strokeWidth="39" />}
        </g>
      );
    })}
    <g fill="#fff"><path d="M4 284C-10 254 24 236 44 250C52 222 100 222 106 250C132 238 156 262 142 284Z" /><path d="M338 284C324 262 348 238 374 250C380 222 428 222 436 250C456 236 490 254 476 284Z" /></g>
  </svg>
);

export const Paint = ({ color }: { color: string }) => (
  <svg viewBox="0 0 160 170" aria-hidden="true">
    <path d="M30 58C30 -8 130 -8 130 58" fill="none" stroke="#8796a5" strokeWidth="7" />
    <path d="M22 58H138L128 154C126 168 34 168 32 154Z" fill="#dfe6ec" stroke="#a9b7c4" strokeWidth="5" />
    <path d="M27 98H133L128 140H32Z" fill={color} />
    <ellipse cx="80" cy="58" rx="62" ry="19" fill={color} stroke="#a9b7c4" strokeWidth="6" />
    <path d="M36 62C36 90 40 104 48 104S58 88 58 74C62 72 66 78 68 86C72 94 80 92 82 74Z" fill={color} /><ellipse cx="62" cy="54" rx="20" ry="5" fill="#fff" opacity=".45" />
  </svg>
);

export const Egg = () => (
  <svg viewBox="0 0 150 180" aria-hidden="true">
    <path d="M75 8C112 8 142 66 142 108C142 150 112 174 75 174S8 150 8 108C8 66 38 8 75 8Z" fill="#fff6e3" stroke="#e2cfa8" strokeWidth="6" />
    <path d="M12 92L34 76L55 94L75 76L96 94L117 76L138 92" fill="none" stroke="#ff9fb8" strokeWidth="9" strokeLinejoin="round" /><path d="M16 132C50 146 100 146 134 132" fill="none" stroke="#7cc6ee" strokeWidth="9" strokeLinecap="round" />
    <circle cx="54" cy="50" r="7" fill="#ffd34d" /><circle cx="78" cy="38" r="7" fill="#ffd34d" /><circle cx="98" cy="54" r="7" fill="#ffd34d" />
  </svg>
);

const Cottage = ({ x, y, wall, roof, size = 1 }: { x: number; y: number; wall: string; roof: string; size?: number }) => (
  <Prop x={x} y={y} width={270 * size} height={290 * size}>
    <svg viewBox="0 0 270 290" aria-hidden="true">
      <path d="M190 30H224V110H190Z" fill="#fff" stroke={roof} strokeWidth="5" /><rect x="34" y="120" width="202" height="170" fill={wall} />
      <path d="M135 14L262 132H8Z" fill={roof} /><circle cx="135" cy="86" r="17" fill="#fff" />
      <path d="M110 290V222C110 188 160 188 160 222V290Z" fill={roof} /><circle cx="150" cy="248" r="5" fill="#ffe08a" />
      <g fill="#fdfbe6" stroke="#fff" strokeWidth="7"><rect x="52" y="172" width="42" height="42" rx="6" /><rect x="176" y="172" width="42" height="42" rx="6" /></g><path d="M73 172V214M197 172V214" stroke="#fff" strokeWidth="5" />
    </svg>
  </Prop>
);

const Flowers = ({ x, y }: { x: number; y: number }) => (
  <Prop x={x} y={y} width={210} height={90}>
    <svg viewBox="0 0 210 90" aria-hidden="true">
      {['#ef4b52', '#ffcf33', '#3f7fe8', '#ff8ac0'].map((color, i) => <g key={color} transform={`translate(${28 + i * 50} ${34 + (i % 2) * 12})`}><path d="M0 8V56M0 40Q14 34 20 22" fill="none" stroke="#3f9a4d" strokeWidth="6" strokeLinecap="round" /><g fill={color}><circle cx="0" cy="-15" r="11" /><circle cx="14" cy="-4" r="11" /><circle cx="9" cy="12" r="11" /><circle cx="-9" cy="12" r="11" /><circle cx="-14" cy="-4" r="11" /></g><circle r="8" fill="#fff6cf" /></g>)}
    </svg>
  </Prop>
);

const HOUSES = [['#ffc7c9', '#ef4b52'], ['#fff0b5', '#e3a912'], ['#c5ecc9', '#4dba5f'], ['#c6dbff', '#3f7fe8'], ['#ffd5ea', '#e2609d']];

export function RainbowBehind({ journey }: { journey: Journey }) {
  const { from, to, height } = VILLAGE;
  const top = height - 18;
  return (
    <>
      <Prop x={4980} y={top - 30} width={1160} height={480}>
        <svg viewBox="0 0 1160 480" aria-hidden="true">
          {BANDS.map(([band, color], i) => <path key={band} d={`M${70 + i * 40} 500A${510 - i * 40} ${440 - i * 40} 0 0 1 ${1090 - i * 40} 500`} fill="none" stroke={color} strokeWidth="41" opacity=".9" />)}
        </svg>
      </Prop>
      {/* Kept away from the choices, whose colours are asked for. */}
      {[5260, 5560, 6400, 8250, 9950, 11750, 13130, 14740, 16480, 16790, 17300].map((x, i) => <Cottage key={x} x={x} y={top} wall={HOUSES[i % 5][0]} roof={HOUSES[i % 5][1]} size={0.85 + (i % 3) * 0.12} />)}
      <Along from={from - 400} to={to + 400}>
        <path d={`M${from - 400} 0C${from} -20 ${from + 100} ${-height} ${from + 700} ${-height}H${to - 700}C${to - 100} ${-height} ${to} -20 ${to + 400} 0V60H${from - 400}Z`} fill="#a6db86" />
        {Array.from({ length: 32 }, (_, i) => <path key={i} d={`M${from + 560 + i * 400} ${-(70 + ((i * 47) % 90))}q60 -22 130 0`} fill="none" stroke="#8fca70" strokeWidth="9" strokeLinecap="round" />)}
      </Along>
      {[5080, 5860, 13380, 14990, 17080, 17600].map((x) => <Flowers key={x} x={x} y={top - 36} />)}
      <Ground rail={flat} from={0} to={journey.length} colors={['#7cc35d', '#69b14d']} />
      {[2500, 3000, 3500, 4000].map((x) => <Flowers key={x} x={x} y={-6} />)}
    </>
  );
}
