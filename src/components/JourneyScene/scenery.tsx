import type { ReactNode } from 'react';
import type { Journey, ForkRoute } from '../../lib/content';
import { ramp, type Track } from '../../lib/track';
import { StationCat } from '../art';

/**
 * Track coordinates: x runs along the line, y is up from the plain.
 * Items carry data-x0/data-x1 so the scene can hide whatever is off screen.
 */
const DEPTH = 900;

export function Prop({ x, y, width, height, children }: { x: number; y: number; width: number; height: number; children: ReactNode }) {
  return (
    <div className="prop" data-x0={x} data-x1={x + width} style={{ left: x, top: -y - height, width, height }}>
      {children}
    </div>
  );
}

interface GroundProps {
  /** Height of the rails. */
  rail: (x: number) => number;
  /** Height of the grass, where it differs from the rails. */
  grass?: (x: number) => number;
  from: number;
  to: number;
  colors: [string, string];
  /** Stretch without ballast, where a bridge carries the rails. */
  gap?: { from: number; to: number };
}

/** Grass, ballast and rails, cut into tiles that can be hidden off screen. */
export function Ground({ rail, grass = rail, from, to, colors, gap }: GroundProps) {
  const tile = 1000;
  const line = (height: (x: number) => number, x0: number, x1: number) => {
    const points: string[] = [];
    for (let x = x0; x < x1; x += 20) points.push(`${x - from} ${(-height(x)).toFixed(1)}`);
    points.push(`${x1 - from} ${(-height(x1)).toFixed(1)}`);
    return `M${points.join('L')}`;
  };
  return (
    <>
      {Array.from({ length: Math.ceil((to - from) / tile) }, (_, i) => {
        const x0 = from + i * tile;
        const x1 = Math.min(to, x0 + tile);
        // Strokes run past the tile so their slanted ends overlap on hills.
        const s0 = Math.max(from, x0 - 80);
        const s1 = Math.min(to, x1 + 80);
        const spans = gap && gap.from < s1 && gap.to > s0 ? [[s0, gap.from], [gap.to, s1]] : [[s0, s1]];
        const rails = spans.filter(([u, v]) => v > u).map(([u, v]) => line(rail, u, v)).join('');
        let sleepers = '';
        for (let x = s0 + 10; x < x1; x += 40) {
          if (!gap || x < gap.from || x > gap.to) sleepers += `M${x - from} ${(8 - rail(x)).toFixed(1)}h20`;
        }
        return (
          <svg key={x0} className="prop" data-x0={x0 - 80} data-x1={x1 + 80} style={{ left: from, top: 0 }} width="1" height="1" overflow="visible">
            <path d={`${line(grass, x0, Math.min(to, x1 + 20))}V${2 * DEPTH + 700}H${x0 - from}Z`} fill={colors[0]} />
            <path d={line(grass, s0, s1)} transform="translate(0 92)" fill="none" stroke={colors[1]} strokeWidth="70" />
            <path d={rails} transform="translate(0 16)" fill="none" stroke="#c9bda8" strokeWidth="32" />
            <path d={sleepers} stroke="#8d7358" strokeWidth="8" />
            <path d={rails} transform="translate(0 2)" fill="none" stroke="#5e6b76" strokeWidth="5" />
          </svg>
        );
      })}
    </>
  );
}

const PineTree = () => (
  <svg viewBox="0 0 120 220">
    <rect x="52" y="170" width="16" height="48" fill="#80563a" />
    <path d="M60 4L98 78H82L110 138H90L118 190H2L30 138H10L38 78H22Z" fill="#3f8a55" />
    <path d="M60 4L38 78H60ZM60 80L10 138H60ZM60 140L2 190H60Z" fill="#56a569" />
  </svg>
);

const RoundTree = () => (
  <svg viewBox="0 0 160 200">
    <path d="M72 198C76 170 76 150 74 126H88C86 150 88 170 92 198Z" fill="#80563a" />
    <path d="M36 134C4 130 6 92 28 84C22 44 70 22 94 42C126 28 152 58 138 86C160 102 148 134 122 132C104 148 58 150 36 134Z" fill="#5fae52" />
    <path d="M34 92C34 64 62 50 82 58C96 48 114 54 118 68C96 64 86 74 80 86C62 80 44 82 34 92Z" fill="#82c66c" />
  </svg>
);

const House = ({ roof }: { roof: string }) => (
  <svg viewBox="0 0 240 180">
    <rect x="34" y="78" width="172" height="100" fill="#fdf4e2" />
    <path d="M6 88L48 30H192L234 88C160 78 80 78 6 88Z" fill={roof} />
    <path d="M48 30H192" stroke="#fff" strokeOpacity=".5" strokeWidth="7" strokeLinecap="round" />
    <rect x="52" y="104" width="54" height="42" fill="#bfe0ee" stroke="#8a6a4c" strokeWidth="5" />
    <path d="M79 104V146" stroke="#8a6a4c" strokeWidth="4" />
    <rect x="134" y="100" width="46" height="78" fill="#a7784f" />
  </svg>
);

const Flowers = ({ color }: { color: string }) => (
  <svg viewBox="0 0 160 60">
    {[[18, 24], [56, 12], [92, 28], [136, 16]].map(([x, y]) => (
      <g key={x}>
        <path d={`M${x} ${y}V58`} stroke="#3f8a3c" strokeWidth="5" strokeLinecap="round" />
        {[0, 72, 144, 216, 288].map((a) => (
          <circle key={a} cx={x + 8 * Math.cos((a * Math.PI) / 180)} cy={y + 8 * Math.sin((a * Math.PI) / 180)} r="6.5" fill={color} />
        ))}
        <circle cx={x} cy={y} r="5" fill="#ffd34d" />
      </g>
    ))}
  </svg>
);

export function Platform({ label, cat }: { label: string; cat?: boolean }) {
  return (
    <>
      <svg viewBox="0 0 1300 360" width="1300" height="360">
        <path d="M40 74L90 26H1210L1260 74Z" fill="#46627c" />
        <rect x="40" y="70" width="1220" height="14" fill="#2f475e" />
        {[150, 480, 820, 1150].map((x) => (
          <g key={x}>
            <rect x={x} y="84" width="16" height="200" fill="#e8eef2" />
            <path d={`M${x - 26} 84L${x + 8} 124L${x + 42} 84`} fill="none" stroke="#e8eef2" strokeWidth="9" />
          </g>
        ))}
        <rect x="0" y="282" width="1300" height="78" fill="#d9d4ca" />
        <rect x="0" y="282" width="1300" height="12" fill="#f5d33f" />
        <rect x="230" y="246" width="150" height="12" rx="4" fill="#c98a4c" />
        <path d="M246 258V282M364 258V282" stroke="#6d7a85" strokeWidth="8" />
        <rect x="540" y="98" width="230" height="122" rx="8" fill="#fff" stroke="#46627c" strokeWidth="5" />
        <rect x="543" y="186" width="224" height="16" fill="var(--accent)" />
        <text x="655" y={158} textAnchor="middle" fontSize="46" fontWeight="700" fill="#1c2b38">{label}</text>
      </svg>
      {cat && <div className="platform-cat"><StationCat /></div>}
    </>
  );
}

export function Mountain({ from, to, base, children }: { from: number; to: number; base: number; children?: ReactNode }) {
  const margin = 300;
  const width = to - from + 2 * margin;
  const a = margin;
  const b = width - margin;
  const mid = width / 2;
  const slope = (inset: number, top: number) =>
    `M${a - 110 + inset} 1000C${a - 60 + inset} 780 ${a + 90 + inset} 640 ${a + 240 + inset} 480C${a + 420 + inset} 280 ${mid - 260} ${top} ${mid} ${top}` +
    `C${mid + 260} ${top} ${b - 420 - inset} 280 ${b - 240 - inset} 480C${b - 90 - inset} 640 ${b + 60 - inset} 780 ${b + 110 - inset} 1000Z`;
  const brick = Math.floor((b - a) / 90);
  return (
    <div className="prop" data-x0={from - margin} data-x1={to + margin} style={{ left: from - margin, top: -base - 1000, width, height: 1000 }}>
      <svg viewBox={`0 0 ${width} 1000`}>
        <path d={slope(0, 60)} fill="#4d9a58" />
        <path d={`M${mid - 330} 215C${mid - 180} 90 ${mid - 90} 60 ${mid} 60C${mid + 90} 60 ${mid + 180} 90 ${mid + 330} 215L${mid + 210} 190L${mid + 110} 262L${mid} 200L${mid - 120} 268L${mid - 220} 188Z`} fill="#fff" />
        {[[a + 190, 820], [a + 420, 700], [a + 760, 840], [mid + 60, 640], [b - 720, 820], [b - 420, 700], [b - 170, 830]].map(([x, y]) => (
          <path key={x} d={`M${x} ${y}L${x + 48} ${y + 100}H${x - 48}Z`} fill="#3f8a55" />
        ))}
      </svg>
      {/* The mountain opens like a picture book when the train goes in. */}
      <svg viewBox={`0 0 ${width} 1000`} className="cutaway" data-layer="cut">
        <path d={slope(90, 170)} fill="#a87b52" />
        <path d={`M${a + 330} 610C${a + 700} 540 ${b - 700} 660 ${b - 330} 590V680C${b - 700} 740 ${a + 700} 640 ${a + 330} 700Z`} fill="#946a45" />
        {[[480, 480, '#7fd4e6'], [900, 380, '#f08bb0'], [1330, 500, '#ffd166'], [1600, 610, '#a8e07a']].map(([x, y, color]) => (
          <g key={x} transform={`translate(${a + Number(x)} ${y})`}>
            <path d="M0 -26L22 -6L0 30L-22 -6Z" fill={String(color)} />
            <path d="M0 -26L8 -6L0 30L-22 -6Z" fill="#fff" opacity=".35" />
          </g>
        ))}
        <g transform={`translate(${a + 1000} 700)`}>
          <ellipse rx="96" ry="56" fill="#6d4a2e" />
          <ellipse cx="4" cy="22" rx="54" ry="31" fill="#4b4550" />
          <circle cx="42" cy="6" r="26" fill="#5b5462" />
          <circle cx="68" cy="8" r="8" fill="#f39aa4" />
          <path d="M40 -2C44 2 50 2 54 -2" stroke="#1d1a22" strokeWidth="3" fill="none" strokeLinecap="round" />
          <text x="62" y="-36" fontSize="30" fontWeight="700" fill="#f6e3cd">z z</text>
        </g>
        <rect x={a} y="786" width={b - a} height="216" fill="#39415f" />
        <path
          d={Array.from({ length: brick }, (_, i) => `M${a + i * 90 + 45} 800v44M${a + i * 90} 850v44M${a + i * 90 + 45} 900v44`).join('')}
          stroke="#2d3450"
          strokeWidth="5"
        />
        <path d={`M${a} 846H${b}M${a} 897H${b}M${a} 948H${b}`} stroke="#2d3450" strokeWidth="5" />
        <rect x={a} y="780" width={b - a} height="16" fill="#57607f" />
      </svg>
      <div className="cutaway" data-layer="residents">{children}</div>
    </div>
  );
}

/** The near side of a tunnel mouth, in front of the train, so the train slides inside. */
export function Portal({ x, base }: { x: number; base: number }) {
  return (
    <Prop x={x - 42} y={base - 24} width={84} height={278}>
      <svg viewBox="0 0 84 278">
        <rect x="10" y="26" width="64" height="252" fill="#b9bfc6" />
        <path d="M10 68H74M10 110H74M10 152H74M10 194H74M10 236H74M42 26V68M28 68V110M54 110V152M28 152V194M54 194V236M36 236V278" stroke="#8e97a1" strokeWidth="4" />
        <rect x="0" y="2" width="84" height="30" rx="6" fill="#cfd5da" />
      </svg>
    </Prop>
  );
}

export const Waves = ({ width, rows }: { width: number; rows: number[] }) => (
  <path
    className="waves"
    d={rows.map((y, r) => Array.from({ length: Math.floor(width / 260) }, (_, i) => `M${60 + i * 260 + (r % 2) * 120} ${y}q20 -12 40 0t40 0`).join('')).join('')}
    fill="none"
    stroke="#fff"
    strokeOpacity=".65"
    strokeWidth="6"
    strokeLinecap="round"
  />
);

/** The river lies behind the river banks drawn by the front ground. */
function River({ from, to }: { from: number; to: number }) {
  const width = to - from;
  return (
    <Prop x={from} y={-DEPTH} width={width} height={DEPTH - 66}>
      <svg viewBox={`0 0 ${width} ${DEPTH - 66}`}>
        <rect width={width} height={DEPTH - 66} fill="#5bb7dd" />
        <rect width={width} height="26" fill="#8dd2ec" />
        <Waves width={width} rows={[60, 110, 170, 240]} />
      </svg>
    </Prop>
  );
}

function BridgeBehind({ from, to }: { from: number; to: number }) {
  const width = to - from;
  const half = width / 2;
  const arch = (x: number) => {
    const hangers = [1, 2, 3, 4, 5, 6].map((k) => {
      const t = k / 7;
      return `M${x + t * half} ${(250 - 4 * 210 * t * (1 - t)).toFixed(0)}V250`;
    }).join('');
    return (
      <g key={x} fill="none" stroke="#d8483a">
        <path d={`M${x + 10} 250Q${x + half / 2} -170 ${x + half - 10} 250`} strokeWidth="22" />
        <path d={hangers} strokeWidth="9" />
      </g>
    );
  };
  return (
    <Prop x={from} y={-300} width={width} height={550}>
      <svg viewBox={`0 0 ${width} 550`}>
        {[0, half, width].map((x) => <rect key={x} x={x - 32} y="262" width="64" height="290" fill="#aab4bd" />)}
        {arch(0)}
        {arch(half)}
      </svg>
    </Prop>
  );
}

const BridgeDeck = ({ from, to }: { from: number; to: number }) => (
  <Prop x={from - 30} y={-34} width={to - from + 60} height={36}>
    <svg viewBox={`0 0 ${to - from + 60} 36`} preserveAspectRatio="none">
      <rect y="6" width="100%" height="30" fill="#b93a2e" />
      <rect width="100%" height="7" fill="#5e6b76" />
    </svg>
  </Prop>
);

export const Pines = ({ at, height }: { at: number[]; height: (x: number) => number }) => (
  <>{at.map((x) => <Prop key={x} x={x} y={height(x + 60) - 8} width={120} height={220}><PineTree /></Prop>)}</>
);
export const RoundTrees = ({ at, height }: { at: number[]; height: (x: number) => number }) => (
  <>{at.map((x) => <Prop key={x} x={x} y={height(x + 80) - 6} width={160} height={200}><RoundTree /></Prop>)}</>
);
const plain = () => 0;

/** Station, houses and trees beside the line, up to where the routes part for good. */
export const Lineside = () => (
  <>
    <Prop x={380} y={-8} width={1300} height={360}><Platform label="Start" cat /></Prop>
    <Prop x={1760} y={0} width={240} height={180}><House roof="#d9674a" /></Prop>
    <Pines at={[2010]} height={plain} />
  </>
);

/** The higher route, over the hill. */
export function HillRoute({ journey, hill }: { journey: Journey; hill: Track }) {
  return (
    <>
      <Pines at={[3080, 3420, 3900, 4260]} height={hill.heightAt} />
      <RoundTrees at={[2820, 3620, 4560]} height={hill.heightAt} />
      <Ground rail={hill.heightAt} from={journey.fork.at} to={journey.fork.merge} colors={['#97d179', '#86c468']} />
    </>
  );
}

/** An svg in track coordinates, for shapes that follow the rails. */
export const Along = ({ from, to, className, layer, children }: { from: number; to: number; className?: string; layer?: string; children: ReactNode }) => (
  <svg className={`prop ${className ?? ''}`} data-layer={layer} data-x0={from} data-x1={to} style={{ left: 0, top: 0 }} width="1" height="1" overflow="visible" aria-hidden="true">
    {children}
  </svg>
);

/** Lets one kind of ground run out over the next, instead of a straight edge. */
export const Drift = ({ x, y = 0, color, mirror }: { x: number; y?: number; color: string; mirror?: boolean }) => (
  <Along from={x - 420} to={x + 420}>
    <path transform={`translate(${x} ${-y}) scale(${mirror ? -1 : 1} 1)`} d="M6 34C-60 40 -40 110 -110 130S-150 260 -230 300S-280 560 -400 700V1800H6Z" fill={color} />
  </Along>
);

/** The lower route, through the valley. It lies in front of the other two. */
export function ValleyRoute({ journey, valley }: { journey: Journey; valley: Track }) {
  const { at, merge } = journey.fork;
  return (
    <>
      <Ground rail={valley.heightAt} from={at} to={merge} colors={['#b4dc74', '#a0cd62']} />
      <Drift x={at} color="#7cc35d" mirror />
      <Drift x={merge} color="#7cc35d" />
      {([[2960, '#fff'], [3420, '#f59ab5'], [3900, '#fff'], [4300, '#c7a5ee']] as const).map(([x, color]) => (
        <Prop key={x} x={x} y={valley.heightAt(x) - 100} width={160} height={60}><Flowers color={color} /></Prop>
      ))}
    </>
  );
}

/** The level route, over the river. */
export function BridgeRoute({ journey }: { journey: Journey }) {
  const { river, fork } = journey;
  const banks = (x: number) => -260 * ramp(x, river.from - 60, river.from + 150) * (1 - ramp(x, river.to - 150, river.to + 60));
  return (
    <>
      <River from={river.from} to={river.to} />
      <BridgeBehind {...river} />
      <Ground rail={plain} grass={banks} gap={river} from={0} to={fork.merge} colors={['#7cc35d', '#69b14d']} />
      <BridgeDeck {...river} />
    </>
  );
}

export function Foreground() {
  const flowers: [number, string][] = [
    [1700, '#fff'], [2060, '#f59ab5'],
  ];
  return (
    <>
      {flowers.map(([x, color]) => (
        <Prop key={x} x={x} y={-92} width={160} height={60}><Flowers color={color} /></Prop>
      ))}
    </>
  );
}

/** Pictures on the route buttons. */
export function RouteArt({ route }: { route: ForkRoute }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <rect width="120" height="120" fill="#bfe6f5" />
      {route === 'hill' && (
        <>
          <path d="M0 112C26 108 34 36 60 36S94 108 120 112V120H0Z" fill="#7cc35d" />
          <path d="M10 110C30 100 38 34 60 34S90 100 110 110" fill="none" stroke="#5e6b76" strokeWidth="6" />
        </>
      )}
      {route === 'valley' && (
        <>
          <path d="M0 74C30 74 34 104 60 104S92 74 120 74V120H0Z" fill="#8cc95c" />
          <path d="M34 62L46 84M66 44L58 84M92 60L72 84" stroke="#5e6b76" strokeWidth="3" />
          <circle cx="32" cy="42" r="21" fill="#ffc933" /><circle cx="90" cy="42" r="21" fill="#3f8fe0" /><circle cx="61" cy="28" r="23" fill="#e8434f" />
          <path d="M50 20C52 15 56 12 60 12" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        </>
      )}
      {route === 'bridge' && (
        <>
          <rect y="80" width="120" height="40" fill="#58b9e2" />
          <path d="M8 72Q60 -14 112 72M34 72V42M60 72V29M86 72V42" fill="none" stroke="#d8483a" strokeWidth="8" />
          <rect y="68" width="120" height="11" fill="#b93a2e" />
        </>
      )}
    </svg>
  );
}

export const Hand = () => (
  <svg viewBox="0 0 100 120" aria-hidden="true">
    <path d="M36 62V18C36 6 54 6 54 18V50C56 42 68 42 70 52C74 46 84 48 84 58C90 54 97 58 96 68C96 96 88 114 62 114C40 114 32 100 14 74C8 64 20 56 28 64L36 72Z" fill="#fff" stroke="#1c2b38" strokeWidth="6" strokeLinejoin="round" />
  </svg>
);

const HILLS = { snowy: ['#cddff0', '#dfebf7'], volcano: ['#e3b48f', '#d6a07a'], forest: ['#a8d3a0', '#8fc48a'], green: ['#a9d68f', '#93ca79'] };

/** A strip of rolling hills that repeats sideways for the parallax layer. */
export const Hills = ({ width, tone = 'green' }: { width: number; tone?: keyof typeof HILLS }) => (
  <div className="hills" style={{ width }}>
    {Array.from({ length: Math.ceil(width / 1200) }, (_, i) => (
      <svg key={i} viewBox="0 0 1200 420" width="1201" height="420" overflow="visible">
        <path d="M0 130C150 40 300 20 450 90C600 160 720 170 860 90C980 20 1100 60 1200 130V420H0Z" fill={HILLS[tone][0]} />
        <path d="M0 210C200 150 320 230 520 200C740 160 860 230 1200 210V1600H0Z" fill={HILLS[tone][1]} />
      </svg>
    ))}
  </div>
);

export const Cloud = () => (
  <svg viewBox="0 0 220 100" aria-hidden="true">
    <path d="M40 88C6 88 4 48 38 48C40 18 84 6 104 30C130 10 170 26 168 54C206 48 214 88 180 88Z" fill="#fff" />
  </svg>
);

export const Sun = () => (
  <svg viewBox="0 0 220 220" aria-hidden="true">
    <g stroke="#ffc933" strokeWidth="13" strokeLinecap="round">
      {Array.from({ length: 12 }, (_, i) => <path key={i} d="M110 26V8" transform={`rotate(${i * 30} 110 110)`} />)}
    </g>
    <circle cx="110" cy="110" r="68" fill="#ffd95a" />
    <circle cx="87" cy="102" r="7" fill="#7a4a12" />
    <circle cx="133" cy="102" r="7" fill="#7a4a12" />
    <path d="M86 124C96 142 124 142 134 124" fill="none" stroke="#7a4a12" strokeWidth="7" strokeLinecap="round" />
    <circle cx="70" cy="122" r="10" fill="#ff9f6b" opacity=".7" />
    <circle cx="150" cy="122" r="10" fill="#ff9f6b" opacity=".7" />
  </svg>
);
