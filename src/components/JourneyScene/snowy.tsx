import type { Journey } from '../../lib/content';
import { Along, Ground, Prop } from './scenery';

/** The village stands on this slope behind the rails. */
const VILLAGE = { from: 4500, to: 16000, height: 215 };
const flat = () => 0;

const Pine = ({ x, y, size = 1 }: { x: number; y: number; size?: number }) => (
  <Prop x={x} y={y} width={170 * size} height={300 * size}>
    <svg viewBox="0 0 120 212" aria-hidden="true">
      <rect x="52" y="170" width="16" height="42" fill="#80563a" />
      <path d="M60 4L98 78H82L110 138H90L118 190H2L30 138H10L38 78H22Z" fill="#4f8f80" />
      <path d="M60 4L98 78C84 70 74 82 60 74C46 82 36 70 22 78ZM82 80L110 138C94 128 80 142 60 134C40 142 26 128 10 138L38 80C50 88 70 88 82 80ZM90 140L118 190C100 182 82 196 60 188C38 196 20 182 2 190L30 140C48 148 72 148 90 140Z" fill="#fff" />
    </svg>
  </Prop>
);

const Cabin = ({ x, y, width, wall }: { x: number; y: number; width: number; wall: string }) => (
  <Prop x={x} y={y} width={width} height={width * 0.85}>
    <svg viewBox="0 0 400 340" aria-hidden="true">
      <path d="M278 40H322V120H278Z" fill="#8c5a45" /><path d="M270 28H330V50H270Z" fill="#fff" />
      <path d="M52 160H348V340H52Z" fill={wall} /><path d="M52 200H348M52 240H348M52 280H348M52 320H348" stroke="#000" strokeOpacity=".12" strokeWidth="6" />
      <path d="M200 20L392 176H8Z" fill="#6c4a3c" /><path d="M200 4L398 166C388 196 364 178 350 184C332 200 312 176 294 184C272 200 250 172 232 184C210 200 186 172 168 184C146 200 126 174 106 184C88 200 66 174 50 184C32 196 12 190 2 166Z" fill="#fff" />
      <path d="M170 230H230V340H170Z" fill="#7a4632" /><circle cx="219" cy="290" r="5" fill="#ffd34d" />
      <g fill="#ffe08a" stroke="#fff" strokeWidth="8"><rect x="82" y="224" width="60" height="58" rx="6" /><rect x="258" y="224" width="60" height="58" rx="6" /></g><path d="M112 224V282M288 224V282" stroke="#fff" strokeWidth="6" />
    </svg>
  </Prop>
);

const StreetLamp = ({ x, y }: { x: number; y: number }) => (
  <Prop x={x} y={y} width={90} height={250}>
    <svg viewBox="0 0 90 250" aria-hidden="true"><path d="M45 250V70" stroke="#4e5d78" strokeWidth="11" /><circle cx="45" cy="48" r="42" fill="#ffe9a6" opacity=".4" /><path d="M27 28H63L57 74H33Z" fill="#fff3c9" stroke="#4e5d78" strokeWidth="6" /><path d="M18 28C24 6 66 6 72 28Z" fill="#fff" /></svg>
  </Prop>
);

/** Grows with every snowball: three balls, then the arms and buttons, then the face, hat and scarf. */
export const Snowman = ({ parts = 5 }: { parts?: number }) => (
  <svg viewBox="0 0 300 420" aria-hidden="true">
    {parts === 0 && <ellipse className="wanted" cx="150" cy="340" rx="92" ry="74" fill="#fff" fillOpacity=".45" stroke="#7fa3cf" strokeWidth="7" strokeDasharray="20 16" />}
    {parts > 3 && <g className="grown" stroke="#7a5236" strokeWidth="11" strokeLinecap="round" fill="none"><path d="M88 208L22 160M46 178L44 146M212 208L278 160M254 178L258 146" /></g>}
    <g fill="#fff" stroke="#b9cfe6" strokeWidth="6">
      {parts > 0 && <circle className="grown" cx="150" cy="324" r="92" />}
      {parts > 1 && <circle className="grown" cx="150" cy="208" r="70" />}
      {parts > 2 && <circle className="grown" cx="150" cy="112" r="54" />}
    </g>
    {parts > 3 && <g className="grown" fill="#3a4658"><circle cx="150" cy="190" r="8" /><circle cx="150" cy="222" r="8" /><circle cx="150" cy="296" r="8" /></g>}
    {parts > 4 && (
      <g className="grown">
        <path d="M98 146C120 170 180 170 202 146L210 166C190 184 176 186 168 186L186 246L156 250L146 188C122 188 104 180 90 166Z" fill="#e8505b" />
        <circle cx="130" cy="102" r="8" fill="#26303a" /><circle cx="172" cy="102" r="8" fill="#26303a" /><path d="M150 112L200 124L150 128Z" fill="#ff9f3f" />
        <path d="M128 136C140 148 162 148 174 136" fill="none" stroke="#26303a" strokeWidth="5" strokeLinecap="round" /><circle cx="114" cy="122" r="8" fill="#ffb3c0" /><circle cx="190" cy="134" r="7" fill="#ffb3c0" />
        <path d="M110 66V8H190V66Z" fill="#3d56a8" /><path d="M110 44H190V62H110Z" fill="#ffd34d" /><path d="M86 62H214V78H86Z" fill="#2f4488" />
      </g>
    )}
  </svg>
);

export function SnowyBehind({ journey }: { journey: Journey }) {
  const { from, to, height } = VILLAGE;
  const top = height - 20;
  return (
    <>
      <Cabin x={4960} y={top} width={340} wall="#c98f5f" /><Cabin x={6060} y={top} width={320} wall="#b8735a" /><Cabin x={8140} y={top} width={330} wall="#c98f5f" /><Cabin x={9930} y={top} width={340} wall="#8fa6c4" /><Cabin x={11650} y={top} width={320} wall="#b8735a" /><Cabin x={13300} y={top} width={330} wall="#c98f5f" /><Cabin x={15000} y={top} width={330} wall="#8fa6c4" />
      {([[5340, 1], [5480, 1.3], [5800, 1.1], [6420, 1.3], [6600, 1], [7960, 1.2], [8490, 1], [9760, 1.2], [10290, 1], [11480, 1.2], [11990, 1], [13140, 1.2], [13660, 1.3], [13860, 1], [14780, 1.2], [15360, 1.1]] as const).map(([x, size]) => <Pine key={x} x={x} y={top} size={size} />)}
      {[5700, 6020, 9620, 11330, 13030, 14680].map((x) => <StreetLamp key={x} x={x} y={top} />)}
      <Along from={from - 400} to={to + 400}>
        <path d={`M${from - 400} 0C${from} -20 ${from + 100} ${-height} ${from + 700} ${-height}H${to - 700}C${to - 100} ${-height} ${to} -20 ${to + 400} 0V60H${from - 400}Z`} fill="#eaf2fb" />
        {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${from + 560 + i * 400} ${-(80 + ((i * 47) % 90))}q90 -26 180 0`} fill="none" stroke="#cfdff0" strokeWidth="9" strokeLinecap="round" />)}
      </Along>
      {[2450, 2820, 3150, 3560, 3900, 4330, 4660, 16300, 16650].map((x, i) => <Pine key={x} x={x} y={-6} size={1 + (i % 3) * 0.15} />)}
      <Ground rail={flat} from={0} to={journey.length} colors={['#f3f8fe', '#dbe7f4']} />
    </>
  );
}

export const Flurry = () => <div className="petals flakes" data-layer="petals" aria-hidden="true"><i /><i /></div>;
