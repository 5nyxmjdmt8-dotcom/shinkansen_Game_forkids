import type { ReactNode } from 'react';
import type { Journey } from '../../lib/content';
import type { Track } from '../../lib/track';
import { AppleTree, StationCat } from '../art';

/**
 * Track coordinates: x runs along the line, y is up from the plain.
 * Items carry data-x0/data-x1 so the scene can hide whatever is off screen.
 */
const DEPTH = 900;

function Prop({ x, y, width, height, children }: { x: number; y: number; width: number; height: number; children: ReactNode }) {
  return (
    <div className="prop" data-x0={x} data-x1={x + width} style={{ left: x, top: -y - height, width, height }}>
      {children}
    </div>
  );
}

/** Ground, ballast and rails, cut into tiles that can be hidden off screen. */
export function Ground({ track, length }: { track: Track; length: number }) {
  const tile = 1000;
  return (
    <>
      {Array.from({ length: Math.ceil(length / tile) }, (_, i) => {
        const x0 = i * tile;
        const line = (from: number, to: number) => {
          const points: string[] = [];
          for (let x = from; x <= to; x += 20) points.push(`${x} ${(-track.heightAt(x0 + x)).toFixed(1)}`);
          return `M${points.join('L')}`;
        };
        // Strokes run past the tile so their slanted ends overlap on hills.
        const edge = line(-80, tile + 80);
        const sleepers = Array.from({ length: tile / 40 }, (_, k) => {
          const x = k * 40 + 10;
          return `M${x} ${(8 - track.heightAt(x0 + x)).toFixed(1)}h20`;
        }).join('');
        return (
          <svg key={x0} className="prop" data-x0={x0} data-x1={x0 + tile} style={{ left: x0, top: 0 }} width={tile + 2} height={DEPTH} overflow="visible">
            <path d={`${line(0, tile + 20)}V${DEPTH}H0Z`} fill="#7cc35d" />
            <path d={edge} transform="translate(0 92)" fill="none" stroke="#69b14d" strokeWidth="70" />
            <path d={edge} transform="translate(0 16)" fill="none" stroke="#c9bda8" strokeWidth="32" />
            <path d={sleepers} stroke="#8d7358" strokeWidth="8" />
            <path d={edge} transform="translate(0 2)" fill="none" stroke="#5e6b76" strokeWidth="5" />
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

function Platform({ label, word, cat }: { label: string; word: string; cat?: boolean }) {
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
        <text x="655" y={word ? 156 : 160} textAnchor="middle" fontSize={word ? 58 : 46} fontWeight="700" fill="#1c2b38">{label}</text>
        {word && <text x="655" y="180" textAnchor="middle" fontSize="22" fontWeight="700" fill="#52636f">{word}</text>}
      </svg>
      {cat && <div className="platform-cat"><StationCat /></div>}
    </>
  );
}

function Mountain({ from, to }: { from: number; to: number }) {
  const width = to - from + 600;
  const a = 300;
  const b = width - 300;
  const lamps: number[] = [];
  for (let x = a + 200; x < b - 100; x += 380) lamps.push(x);
  return (
    <div className="prop" data-x0={from - 300} data-x1={to + 300} style={{ left: from - 300, top: -1000, width, height: 1000 }}>
      <svg viewBox={`0 0 ${width} 1000`} width={width} height="1000">
        <path
          d={`M${a - 110} 1000C${a - 70} 800 ${a - 20} 700 ${a + 130} 560C${a + 300} 380 ${a + 420} 180 ${a + 760} 90C${a + 1100} 10 ${b - 1100} 10 ${b - 760} 90C${b - 420} 180 ${b - 300} 380 ${b - 130} 560C${b + 20} 700 ${b + 70} 800 ${b + 110} 1000Z`}
          fill="#4d9a58"
        />
        <path
          d={`M${a - 20} 1000C${a} 830 ${a + 90} 740 ${a + 220} 640C${a + 400} 500 ${a + 520} 330 ${a + 820} 260C${a + 1200} 190 ${b - 1200} 190 ${b - 820} 260C${b - 520} 330 ${b - 400} 500 ${b - 220} 640C${b - 90} 740 ${b} 830 ${b + 20} 1000Z`}
          fill="#a87b52"
        />
        <path
          d={`M${a + 420} 610C${a + 900} 540 ${b - 900} 660 ${b - 420} 590V680C${b - 900} 740 ${a + 900} 640 ${a + 420} 700Z`}
          fill="#946a45"
        />
        {[[620, 460, '#7fd4e6'], [1240, 520, '#f08bb0'], [1780, 400, '#ffd166'], [2420, 500, '#a8e07a']].map(([x, y, color]) => (
          <g key={x} transform={`translate(${a + Number(x)} ${y})`}>
            <path d="M0 -26L22 -6L0 30L-22 -6Z" fill={String(color)} />
            <path d="M0 -26L8 -6L0 30L-22 -6Z" fill="#fff" opacity=".35" />
          </g>
        ))}
        <g transform={`translate(${a + 940} 700)`}>
          <ellipse cx="0" cy="0" rx="96" ry="56" fill="#6d4a2e" />
          <ellipse cx="4" cy="22" rx="54" ry="31" fill="#4b4550" />
          <circle cx="42" cy="6" r="26" fill="#5b5462" />
          <circle cx="68" cy="8" r="8" fill="#f39aa4" />
          <path d="M40 -2C44 2 50 2 54 -2" stroke="#1d1a22" strokeWidth="3" fill="none" strokeLinecap="round" />
          <text x="62" y="-36" fontSize="30" fontWeight="700" fill="#f6e3cd">z z</text>
        </g>
        <rect x={a} y="786" width={b - a} height="216" fill="#39415f" />
        <path
          d={Array.from({ length: Math.floor((b - a) / 90) }, (_, i) => `M${a + i * 90 + 45} 800v44M${a + i * 90} 850v44M${a + i * 90 + 45} 900v44`).join('')}
          stroke="#2d3450"
          strokeWidth="5"
        />
        <path d={`M${a} 846H${b}M${a} 897H${b}M${a} 948H${b}`} stroke="#2d3450" strokeWidth="5" />
        <rect x={a} y="780" width={b - a} height="16" fill="#57607f" />
        {lamps.map((x) => (
          <g key={x}>
            <path d={`M${x - 20} 806L${x - 110} 1000H${x + 110}L${x + 20} 806Z`} fill="#ffd98a" opacity=".16" />
            <rect x={x - 22} y="796" width="44" height="11" rx="5" fill="#ffe7ae" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/** The near side of the tunnel mouth, in front of the train, so the train slides inside. */
function Portal({ x }: { x: number }) {
  return (
    <Prop x={x - 42} y={-24} width={84} height={278}>
      <svg viewBox="0 0 84 278">
        <rect x="10" y="26" width="64" height="252" fill="#b9bfc6" />
        <path d="M10 68H74M10 110H74M10 152H74M10 194H74M10 236H74M42 26V68M28 68V110M54 110V152M28 152V194M54 194V236M36 236V278" stroke="#8e97a1" strokeWidth="4" />
        <rect x="0" y="2" width="84" height="30" rx="6" fill="#cfd5da" />
      </svg>
    </Prop>
  );
}

export function SceneryBehind({ journey, track, word }: { journey: Journey; track: Track; word: string }) {
  const at = (x: number) => track.heightAt(x);
  const pines = [2050, 2260, 3180, 3520, 3860, 4120, 4700, 5060, 5420, 6060, 10150, 10380];
  const rounds = [1900, 2700, 4000, 5250, 5800, 10260, 10800];
  return (
    <>
      <Prop x={380} y={-8} width={1300} height={360}><Platform label="Start" word="" cat /></Prop>
      <Prop x={1760} y={0} width={240} height={180}><House roof="#d9674a" /></Prop>
      <Prop x={2380} y={0} width={210} height={158}><House roof="#4f83b5" /></Prop>
      <Prop x={5880} y={0} width={240} height={180}><House roof="#7a68ae" /></Prop>
      {rounds.map((x) => <Prop key={x} x={x} y={at(x + 80) - 6} width={160} height={200}><RoundTree /></Prop>)}
      {pines.map((x) => <Prop key={x} x={x} y={at(x + 60) - 8} width={120} height={220}><PineTree /></Prop>)}
      <Mountain from={journey.tunnel.from} to={journey.tunnel.to} />
      {[11060, 11330, 11600, 11870].map((x) => (
        <Prop key={x} x={x} y={-4} width={256} height={320}><AppleTree /></Prop>
      ))}
      <Prop x={12180} y={-8} width={1300} height={360}><Platform label={journey.station} word={word} cat /></Prop>
      <Prop x={13520} y={-4} width={256} height={320}><AppleTree /></Prop>
    </>
  );
}

export function SceneryFront({ journey, track }: { journey: Journey; track: Track }) {
  const flowers: [number, string][] = [
    [1980, '#fff'], [2560, '#f59ab5'], [3300, '#fff'], [3980, '#f59ab5'], [4600, '#fff'], [5300, '#c7a5ee'],
    [5960, '#fff'], [10060, '#f59ab5'], [10620, '#fff'], [11180, '#c7a5ee'], [11760, '#fff'],
  ];
  return (
    <>
      {flowers.map(([x, color]) => (
        <Prop key={x} x={x} y={track.heightAt(x + 80) - 92} width={160} height={60}><Flowers color={color} /></Prop>
      ))}
      <Portal x={journey.tunnel.from} />
      <Portal x={journey.tunnel.to} />
    </>
  );
}

/** A strip of rolling hills that repeats sideways for the parallax layer. */
export const Hills = ({ width }: { width: number }) => (
  <div className="hills" style={{ width }}>
    {Array.from({ length: Math.ceil(width / 1200) }, (_, i) => (
      <svg key={i} viewBox="0 0 1200 420" width="1201" height="420">
        <path d="M0 130C150 40 300 20 450 90C600 160 720 170 860 90C980 20 1100 60 1200 130V420H0Z" fill="#a9d68f" />
        <path d="M0 210C200 150 320 230 520 200C740 160 860 230 1200 210V420H0Z" fill="#93ca79" />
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
