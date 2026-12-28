import type { ReactNode } from 'react';
import type { Journey } from '../../lib/content';
import type { Track } from '../../lib/track';
import { Fish } from './friends';
import { Along, Drift, Ground, Prop, Waves } from './scenery';

/** The sea between its two shores; the rails run along the bottom from `flat` on. */
export const OCEAN = { from: 4400, flat: 5900, rise: 16700, to: 18150, surface: -34, floor: -640 };
const TILE = 1000;
const HILL = 195;

const Coral = ({ x, y, size = 1, color }: { x: number; y: number; size?: number; color: string }) => (
  <Prop x={x} y={y} width={190 * size} height={210 * size}>
    <svg viewBox="0 0 190 210" aria-hidden="true"><path d="M95 210C92 160 92 130 95 40M95 150C60 140 40 110 44 60M95 170C130 156 152 120 146 70M60 126C40 116 22 104 20 84M134 132C156 126 172 110 172 92M95 90C112 76 118 60 114 22" fill="none" stroke={color} strokeWidth="24" strokeLinecap="round" /></svg>
  </Prop>
);

const Weed = ({ x, y, size = 1 }: { x: number; y: number; size?: number }) => (
  <Prop x={x} y={y} width={130 * size} height={280 * size}>
    <svg viewBox="0 0 130 280" aria-hidden="true"><g className="sway"><path d="M30 280C0 220 60 180 28 120C10 80 30 50 36 20M70 280C100 210 50 170 78 100C92 60 78 30 84 4M106 280C130 240 90 200 110 150C120 120 108 100 114 80" fill="none" stroke="#2f9a72" strokeWidth="17" strokeLinecap="round" /></g></svg>
  </Prop>
);

const Shell = ({ x, y }: { x: number; y: number }) => (
  <Prop x={x} y={y} width={90} height={72}>
    <svg viewBox="0 0 90 72" aria-hidden="true"><path d="M45 70C10 60 0 36 8 18C20 0 70 0 82 18C90 36 80 60 45 70Z" fill="#ffc2d1" stroke="#e58fa8" strokeWidth="5" /><path d="M45 68L22 14M45 68V8M45 68L68 14" stroke="#e58fa8" strokeWidth="4" /></svg>
  </Prop>
);

const Ship = ({ x, y }: { x: number; y: number }) => (
  <Prop x={x} y={y} width={620} height={460}>
    <svg viewBox="0 0 620 460" aria-hidden="true">
      <g transform="rotate(-9 310 300)">
        <path d="M230 270V20M390 270V60" stroke="#6b4a34" strokeWidth="18" /><path d="M240 40C330 60 330 140 240 170ZM400 80C470 96 470 160 400 184Z" fill="#e9dcc0" opacity=".85" />
        <path d="M40 250H580C566 360 500 430 420 440H190C110 430 60 360 40 250Z" fill="#8a6142" /><path d="M40 250H580L574 284H46Z" fill="#6b4a34" /><path d="M62 330H556M88 380H526" stroke="#6b4a34" strokeWidth="7" />
        <g fill="#3a5f7a" stroke="#6b4a34" strokeWidth="9"><circle cx="190" cy="320" r="24" /><circle cx="310" cy="320" r="24" /><circle cx="430" cy="320" r="24" /></g>
      </g>
    </svg>
  </Prop>
);

/** Swims to and fro by itself. */
const Swimmer = ({ x, y, width, delay = 0, children }: { x: number; y: number; width: number; delay?: number; children: ReactNode }) => (
  <Prop x={x} y={y} width={width} height={width * 0.62}><div className="sailing" style={{ animationDelay: `${delay}s` }}>{children}</div></Prop>
);

export function UnderseaBehind({ journey, track }: { journey: Journey; track: Track }) {
  const { from, to, flat, rise, surface, floor } = OCEAN;
  const top = floor + HILL;
  const h = track.heightAt;
  const tiles = Array.from({ length: Math.ceil((to - from) / TILE) }, (_, i) => from + i * TILE);
  const colors = [['#e8434f', '#b92c38'], ['#ffd02e', '#e3a912'], ['#4db860', '#2f8a43'], ['#ff8ac0', '#e2609d'], ['#ff9f3f', '#f08a2c'], ['#8a6fe0', '#6a4fc0']];
  return (
    <>
      {tiles.map((x, i) => (
        <Prop key={x} x={x} y={floor - 900} width={Math.min(TILE, to - x) + 2} height={surface - floor + 900}>
          <div className="ocean">{i % 2 === 0 && <svg viewBox={`0 0 1000 ${surface - floor + 900}`} preserveAspectRatio="none" aria-hidden="true"><path d="M320 0H480L300 640H60ZM720 0H800L660 640H540Z" fill="#fff" opacity=".13" /></svg>}</div>
        </Prop>
      ))}
      {tiles.map((x) => <Prop key={x} x={x} y={surface - 24} width={Math.min(TILE, to - x)} height={24}><svg viewBox="0 0 1000 24" aria-hidden="true"><Waves width={1000} rows={[14]} /></svg></Prop>)}
      <Ship x={8900} y={top - 40} />
      <Weed x={6420} y={top} size={1.2} /><Weed x={8640} y={top} /><Weed x={12170} y={top} size={1.3} /><Weed x={13370} y={top} /><Weed x={15020} y={top} size={1.2} /><Weed x={16250} y={top} />
      <Coral x={6650} y={top} color="#f2789a" size={1.2} /><Coral x={8480} y={top} color="#ff9f5a" /><Coral x={10200} y={top} color="#f2789a" size={1.1} /><Coral x={11830} y={top} color="#b98cf0" size={1.2} /><Coral x={13180} y={top} color="#ff9f5a" size={1.1} /><Coral x={14800} y={top} color="#f2789a" size={1.1} /><Coral x={16370} y={top} color="#b98cf0" />
      {[[5500, 300, 190], [5900, 420, 150], [6260, 330, 210], [6620, 460, 160], [6000, 560, 130], [11300, 480, 110], [12420, 470, 120], [15500, 490, 120], [16500, 380, 170]].map(([x, y, width], i) => (
        <Swimmer key={x} x={x} y={floor + y} width={width} delay={-i * 1.3}><Fish color={colors[i % 6][0]} fin={colors[i % 6][1]} /></Swimmer>
      ))}
      <Along from={flat - 300} to={rise + 300}>
        <path d={`M${flat - 300} ${-floor + 60}C${flat} ${-floor - 20} ${flat + 60} ${-floor - HILL - 20} ${flat + 420} ${-floor - HILL - 20}H${rise - 420}C${rise - 60} ${-floor - HILL - 20} ${rise} ${-floor - 20} ${rise + 300} ${-floor + 60}Z`} fill="#f3e2b0" />
        {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${flat + 480 + i * 415} ${-floor - (70 + ((i * 47) % 90))}q45 -18 90 0t90 0`} fill="none" stroke="#dcc586" strokeWidth="8" strokeLinecap="round" />)}
      </Along>
      {[6330, 8300, 10480, 12050, 13620, 15240].map((x) => <Shell key={x} x={x} y={floor + 150} />)}
      <Ground rail={h} from={0} to={from} colors={['#7cc35d', '#69b14d']} />
      <Ground rail={h} from={from} to={to} colors={['#ecd9a0', '#dcc586']} />
      <Ground rail={h} from={to} to={journey.length} colors={['#7cc35d', '#69b14d']} />
      {[2500, 3100, 3700].map((x) => <Shell key={x} x={x} y={-10} />)}
    </>
  );
}

export const UnderseaFront = ({ track }: { track: Track }) => (
  <>
    <Drift x={OCEAN.from} y={track.heightAt(OCEAN.from)} color="#ecd9a0" /><Drift x={OCEAN.to} y={track.heightAt(OCEAN.to)} color="#7cc35d" />
    {Array.from({ length: 11 }, (_, i) => OCEAN.flat + i * 1000).map((x, i) => (
      <Along key={x} from={x - 60} to={x + 900}>
        {[0, 1, 2].map((k) => <circle key={k} className="bubble" style={{ animationDelay: `${-(i * 1.1 + k * 1.7)}s` }} cx={x + k * 300 + ((i * 67) % 120)} cy={-OCEAN.floor - 190 - ((k * 97 + i * 31) % 130)} r={10 + ((i + k * 5) % 12)} fill="none" stroke="#fff" strokeWidth="5" opacity=".8" />)}
        <g><path transform={`translate(${x + 500} ${-OCEAN.floor + 250 + ((i * 53) % 90)})`} d="M0 -34L10 -11L34 -10L15 5L22 28L0 15L-22 28L-15 5L-34 -10L-10 -11Z" fill="#ff9f5a" stroke="#e07f3a" strokeWidth="5" strokeLinejoin="round" /></g>
      </Along>
    ))}
  </>
);
