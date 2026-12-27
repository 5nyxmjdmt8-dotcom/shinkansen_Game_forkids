import type { Journey } from '../../lib/content';
import { openGate, type RideState } from '../../lib/ride';
import { ramp } from '../../lib/track';
import { Bulldozer, DumpTruck, Excavator } from './machines';
import { Along, Drift, Ground, Pines, Prop, RoundTrees } from './scenery';

/** The building site. Places match the beats in journey.json: the train waits at 7200 and 10500. */
export const MOUND = { x: 7540, width: 500, height: 270 };
export const HOLE = { from: 10620, to: 10980, depth: 220 };
const YARD = { from: 4500, to: 14200, height: 215 };
/** Machines at work: where the left edge of their picture is. */
export const WORKERS = {
  excavator: { x: 7440, y: 30, width: 480 },
  truck: { x: 10950, y: 14, width: 390 },
  bulldozer: { x: 11010, y: -8, width: 380 },
};
const flat = () => 0;

const Cone = ({ x, y }: { x: number; y: number }) => (
  <Prop x={x} y={y} width={56} height={78}>
    <svg viewBox="0 0 56 78" aria-hidden="true"><path d="M22 4H34L48 68H8Z" fill="#ff6a2b" /><path d="M17 28H39L42 44H14Z" fill="#fff" /><rect y="66" width="56" height="11" rx="4" fill="#d94f14" /></svg>
  </Prop>
);

const Barrier = ({ x, y }: { x: number; y: number }) => (
  <Prop x={x} y={y} width={210} height={100}>
    <svg viewBox="0 0 210 100" aria-hidden="true">
      <path d="M34 20V100M176 20V100" stroke="#58646f" strokeWidth="10" /><rect y="14" width="210" height="42" rx="6" fill="#ffd02e" />
      <path d="M12 56L40 14H66L38 56ZM66 56L94 14H120L92 56ZM120 56L148 14H174L146 56ZM172 56L198 16H210V40L200 56Z" fill="#26303a" />
    </svg>
  </Prop>
);

const Crane = ({ x }: { x: number }) => (
  <Prop x={x} y={YARD.height + 40} width={620} height={760}>
    <svg viewBox="0 0 620 760" aria-hidden="true">
      <path d="M180 760V110M240 760V110M180 740L240 680L180 620L240 560L180 500L240 440L180 380L240 320L180 260L240 200L180 140" fill="none" stroke="#e8892b" strokeWidth="12" strokeLinejoin="round" />
      <path d="M20 110H600M210 30L600 104M210 30L30 104M210 30V110" fill="none" stroke="#e8892b" strokeWidth="11" strokeLinejoin="round" /><rect x="14" y="96" width="82" height="62" rx="6" fill="#8d99a5" /><rect x="180" y="112" width="66" height="54" rx="6" fill="#ffd02e" /><rect x="192" y="122" width="42" height="26" fill="#bfe6f5" />
      <g className="swinging"><path d="M500 110V300" stroke="#58646f" strokeWidth="5" /><rect x="420" y="300" width="160" height="26" rx="4" fill="#cf5a3a" /><path d="M500 260L430 300M500 260L570 300" stroke="#58646f" strokeWidth="4" /></g>
    </svg>
  </Prop>
);

const Frame = ({ x, floors }: { x: number; floors: number }) => {
  const h = floors * 110;
  return (
    <Prop x={x} y={YARD.height + 40} width={460} height={h}>
      <svg viewBox={`0 0 460 ${h}`} aria-hidden="true">
        <rect y={h - 110 * (floors - 1)} width="460" height={110 * (floors - 1)} fill="#dfe4ea" />
        {Array.from({ length: floors }, (_, i) => <path key={i} d={`M0 ${i * 110 + 8}H460`} stroke="#8d99a5" strokeWidth="16" />)}
        <path d={`M10 0V${h}M156 0V${h}M304 0V${h}M450 0V${h}`} stroke="#a5b0bb" strokeWidth="18" />
        {Array.from({ length: floors - 1 }, (_, i) => <path key={i} d={`M44 ${i * 110 + 146}h80v50h-80zM190 ${i * 110 + 146}h80v50h-80zM336 ${i * 110 + 146}h80v50h-80z`} fill="#9fd0e6" />)}
      </svg>
    </Prop>
  );
};

export function SiteBehind({ journey }: { journey: Journey }) {
  const { from, to, height } = YARD;
  const hollow = (x: number) => -HOLE.depth * ramp(x, HOLE.from - 20, HOLE.from + 50) * (1 - ramp(x, HOLE.to - 50, HOLE.to + 20));
  const end = MOUND.x + MOUND.width / 2;
  return (
    <>
      <Crane x={5150} /><Frame x={5900} floors={4} /><Frame x={8300} floors={3} /><Crane x={8750} /><Frame x={11500} floors={5} /><Crane x={12500} />
      <Along from={from - 300} to={to + 300}>
        <path d={`M${from - 300} 40C${from + 100} 10 ${from + 200} ${-height - 60} ${from + 700} ${-height - 60}H${to - 700}C${to - 200} ${-height - 60} ${to - 100} 10 ${to + 300} 40V60H${from - 300}Z`} fill="#dcbd8c" />
        <path d={`M${from - 200} 40C${from + 150} 20 ${from + 300} ${-height} ${from + 760} ${-height}H${to - 760}C${to - 300} ${-height} ${to - 150} 20 ${to + 200} 40V60H${from - 200}Z`} fill="#cfa76f" />
      </Along>
      {[5500, 7950, 9300, 11700].map((x) => <Barrier key={x} x={x} y={height - 4} />)}
      {[5300, 5760, 8240, 9560, 11960, 13300].map((x) => <Cone key={x} x={x} y={60} />)}
      <RoundTrees at={[2700, 3800, 4350, 14600]} height={flat} /><Pines at={[2400, 3300, 4100, 14350, 14900]} height={flat} />
      <Prop x={11980} y={height - 30} width={320} height={229}><div className="cheering slow"><Excavator /></div></Prop>
      <Prop x={12340} y={height - 30} width={320} height={229}><div className="cheering slow" style={{ animationDelay: '-.3s' }}><DumpTruck /></div></Prop>
      <Prop x={12700} y={height - 30} width={320} height={229}><div className="cheering slow" style={{ animationDelay: '-.6s' }}><Bulldozer /></div></Prop>
      <Along from={HOLE.from - 60} to={HOLE.to + 60}><path d={`M${HOLE.from - 40} 2H${HOLE.to + 40}V${HOLE.depth + 30}H${HOLE.from - 40}Z`} fill="#7d5533" /></Along>
      <Ground rail={flat} from={0} to={4600} colors={['#7cc35d', '#69b14d']} />
      <Ground rail={flat} grass={hollow} gap={HOLE} from={4600} to={14100} colors={['#c1965c', '#ad834c']} />
      <Ground rail={flat} from={14100} to={journey.length} colors={['#7cc35d', '#69b14d']} />
      <Drift x={4600} color="#c1965c" /><Drift x={14100} color="#c1965c" mirror />
      <Along from={HOLE.from - 60} to={HOLE.to + 60}>
        <g data-layer="fill" style={{ transformOrigin: `0 ${HOLE.depth + 16}px` }}>
          <path d={`M${HOLE.from - 24} 4H${HOLE.to + 24}C${HOLE.to - 20} 60 ${HOLE.to - 30} ${HOLE.depth} ${HOLE.to - 60} ${HOLE.depth + 16}H${HOLE.from + 60}C${HOLE.from + 30} ${HOLE.depth} ${HOLE.from + 20} 60 ${HOLE.from - 24} 4Z`} fill="#a8753f" />
          <g data-layer="bump" style={{ transformOrigin: '0 6px' }}><path d={`M${HOLE.from - 30} 8C${HOLE.from + 40} -30 ${HOLE.from + 60} -110 ${HOLE.from + 130} -92S${HOLE.from + 220} -150 ${HOLE.from + 270} -78S${HOLE.to} -30 ${HOLE.to + 30} 8Z`} fill="#a8753f" /></g>
          <g fill="#b3bdc7"><circle cx={HOLE.from + 90} cy="70" r="24" /><circle cx={HOLE.from + 190} cy="118" r="28" /><circle cx={HOLE.from + 270} cy="60" r="22" /><circle cx={HOLE.from + 150} cy="34" r="16" /></g>
        </g>
        <g data-layer="mend">
          <path d={`M${HOLE.from - 6} 16H${HOLE.to + 6}`} stroke="#c9bda8" strokeWidth="32" /><path d={`M${HOLE.from} 8H${HOLE.to}`} stroke="#8d7358" strokeWidth="8" strokeDasharray="20 20" /><path d={`M${HOLE.from - 6} 2H${HOLE.to + 6}`} stroke="#5e6b76" strokeWidth="5" />
        </g>
        {Array.from({ length: 9 }, (_, i) => <circle key={i} data-stone r={15 + (i % 3) * 6} fill={i % 2 ? '#b3bdc7' : '#9a6b42'} />)}
      </Along>
      <Along from={MOUND.x - 300} to={MOUND.x + 300}>
        <g data-layer="mound" style={{ transformOrigin: `${MOUND.x}px 6px` }}>
          <path d={`M${end - MOUND.width - 10} 10C${MOUND.x - 190} -40 ${MOUND.x - 170} -190 ${MOUND.x - 80} -220S${MOUND.x + 60} -300 ${MOUND.x + 120} -200S${MOUND.x + 200} -60 ${end + 10} 10Z`} fill="#9a6b42" />
          <path d={`M${MOUND.x - 100} -205C${MOUND.x - 70} -120 ${MOUND.x - 130} -60 ${MOUND.x - 90} 8H${MOUND.x - 236}C${MOUND.x - 180} -50 ${MOUND.x - 170} -180 ${MOUND.x - 100} -205Z`} fill="#85582f" />
          <g fill="#b3bdc7"><circle cx={MOUND.x - 40} cy="-130" r="24" /><circle cx={MOUND.x + 80} cy="-90" r="30" /><circle cx={MOUND.x + 20} cy="-36" r="20" /></g>
        </g>
        {Array.from({ length: 8 }, (_, i) => <circle key={i} data-clod r={11 + (i % 3) * 5} fill={i % 2 ? '#9a6b42' : '#85582f'} />)}
      </Along>
    </>
  );
}

/** Moves mound, hole and machines with the child's touches. */
export function createSite(stage: HTMLElement) {
  const part = (name: string) => stage.querySelector<SVGElement>(`[data-layer="${name}"]`)!;
  const [mound, fill, bump, mend, arm, bucket, bed, load] = ['mound', 'fill', 'bump', 'mend', 'arm', 'bucket', 'bed', 'load'].map(part);
  const clods = [...stage.querySelectorAll<SVGElement>('[data-clod]')];
  const stones = [...stage.querySelectorAll<SVGElement>('[data-stone]')];
  const dozer = stage.querySelector<HTMLElement>('.driving')!;
  let dug = 0;
  let scooped = 99;
  let left = 1;
  let flat = 0;
  return (ride: RideState, dt: number) => {
    const { since } = ride;
    const at = (action: string) => (openGate(ride)?.action === action ? ride.progress : 0);
    const digging = since.dig !== undefined ? 1 : at('dig');
    if (digging > dug) scooped = 0;
    dug = digging;
    scooped += dt;
    // Down into the earth, then up and over to the side.
    const swing = Math.sin(Math.min(1, scooped / 0.9) * Math.PI);
    arm.style.transform = `rotate(${-18 * swing}deg)`;
    bucket.style.transform = `rotate(${46 * Math.sin(Math.min(1, scooped / 0.7) * Math.PI)}deg)`;
    left += (1 - digging - left) * Math.min(1, dt * 7);
    mound.style.transform = `scaleY(${Math.max(0, left)})`;
    mound.style.opacity = String(ramp(left, 0.01, 0.06));
    clods.forEach((c, i) => {
      const t = scooped;
      c.style.opacity = String(1 - ramp(t, 0.6, 1));
      c.style.transform = `translate(${MOUND.x + ((i % 5) - 2) * 40 + t * ((i % 7) - 3) * 130}px, ${-120 * left - t * (460 + (i % 4) * 90) + t * t * 900}px)`;
    });

    const dumped = since.dump ?? 0;
    bed.style.transform = `rotate(${-42 * ramp(dumped, 0, 0.7)}deg)`;
    load.style.opacity = String(1 - ramp(dumped, 0.6, 1.3));
    fill.style.transform = `scaleY(${ramp(dumped, 0.7, 1.9)})`;
    stones.forEach((s, i) => {
      const t = dumped - 0.4 - i * 0.12;
      s.style.opacity = t > 0 && t < 0.62 ? '1' : '0';
      s.style.transform = `translate(${HOLE.to - 10 - t * (150 + (i % 4) * 130)}px, ${-120 + t * t * 720}px)`;
    });

    const pushed = since.doze !== undefined ? 1 : at('doze');
    flat += (pushed - flat) * Math.min(1, dt * 4);
    bump.style.transform = `scaleY(${1 - flat})`;
    mend.style.opacity = String(ramp(since.doze ?? 0, 0.3, 0.9));
    const away = ramp(since.doze ?? 0, 0.6, 2.4);
    dozer.style.opacity = String(1 - ramp(away, 0.75, 1));
    dozer.style.transform = `translate3d(${-400 * flat + away * 1300}px, 0, 0)`;
  };
}
