import type { Journey } from '../../lib/content';
import { Along, Ground, Prop, RoundTrees } from './scenery';

/** The village stands on this slope behind the rails. */
const VILLAGE = { from: 4500, to: 14400, height: 215 };
/** The big trees with apples in them; quizzes in journey.json marked `hidden` hide things here. */
const ORCHARD = [6840, 7310, 7790];
const flat = () => 0;

export const BlossomTree = () => (
  <svg viewBox="0 0 480 500" aria-hidden="true">
    <path d="M206 500C224 430 222 380 196 320L120 250L136 236L214 292L226 190H252L256 300L340 226L358 242L276 338C264 390 270 440 290 500Z" fill="#7a4e3a" />
    <g fill="#ef9fbf"><circle cx="100" cy="230" r="88" /><circle cx="380" cy="226" r="90" /><circle cx="240" cy="270" r="84" /></g>
    <g fill="#f7bcd2"><circle cx="150" cy="140" r="104" /><circle cx="330" cy="138" r="106" /><circle cx="240" cy="180" r="100" /></g>
    <g fill="#fcd7e4"><circle cx="236" cy="86" r="82" /><circle cx="112" cy="176" r="58" /><circle cx="366" cy="168" r="60" /></g>
    <g fill="#fff"><circle cx="90" cy="236" r="9" /><circle cx="150" cy="96" r="10" /><circle cx="220" cy="54" r="9" /><circle cx="298" cy="92" r="10" /><circle cx="392" cy="128" r="9" /><circle cx="418" cy="238" r="9" /><circle cx="254" cy="214" r="9" /><circle cx="62" cy="172" r="8" /><circle cx="322" cy="250" r="9" /><circle cx="176" cy="286" r="8" /></g>
  </svg>
);

/** Blossoms in front of something hidden in a tree; they part when it is found. */
export const BlossomCover = () => (
  <svg viewBox="0 0 200 140" aria-hidden="true">
    <circle cx="52" cy="84" r="46" fill="#f7bcd2" /><circle cx="140" cy="92" r="46" fill="#ef9fbf" /><circle cx="98" cy="102" r="38" fill="#fcd7e4" />
    <g fill="#fff"><circle cx="44" cy="70" r="7" /><circle cx="98" cy="100" r="8" /><circle cx="150" cy="84" r="7" /></g>
  </svg>
);

const House = ({ x, y, width, wall }: { x: number; y: number; width: number; wall: string }) => (
  <Prop x={x} y={y} width={width} height={width * 0.75}>
    <svg viewBox="0 0 400 300" aria-hidden="true">
      <path d="M60 130H340V300H60Z" fill={wall} /><path d="M60 130V300M340 130V300M60 210H340" stroke="#7a5236" strokeWidth="12" />
      <path d="M4 142C50 130 86 84 104 34H296C314 84 350 130 396 142L388 158H12Z" fill="#4e5d78" /><path d="M96 26H304V44H96Z" fill="#39465e" />
      <path d="M130 60L104 140M176 50L164 140M224 50L236 140M270 60L296 140" stroke="#5f7090" strokeWidth="7" />
      <path d="M154 176H246V300H154Z" fill="#fff8e4" stroke="#7a5236" strokeWidth="9" /><path d="M200 176V300M154 218H246M154 260H246" stroke="#7a5236" strokeWidth="5" />
      <circle cx="108" cy="250" r="22" fill="#fff8e4" stroke="#7a5236" strokeWidth="7" /><circle cx="292" cy="250" r="22" fill="#fff8e4" stroke="#7a5236" strokeWidth="7" />
    </svg>
  </Prop>
);

const Pagoda = ({ x, y }: { x: number; y: number }) => (
  <Prop x={x} y={y} width={300} height={470}>
    <svg viewBox="0 0 300 470" aria-hidden="true">
      <path d="M144 0H156V70H144Z" fill="#c9a24a" />
      {[0, 1, 2].map((i) => {
        const top = 60 + i * 135;
        const half = 92 + i * 22;
        return (
          <g key={i}>
            <path d={`M${150 - half * 0.6} ${top + 50}H${150 + half * 0.6}V${top + 140}H${150 - half * 0.6}Z`} fill="#fff3e2" /><path d={`M${150 - half * 0.6} ${top + 50}V${top + 140}M${150 + half * 0.6} ${top + 50}V${top + 140}M150 ${top + 50}V${top + 140}`} stroke="#c8453c" strokeWidth="10" />
            <path d={`M${150 - half - 14} ${top + 54}C${150 - half + 20} ${top + 48} ${150 - half * 0.5} ${top + 24} ${150 - half * 0.4} ${top}H${150 + half * 0.4}C${150 + half * 0.5} ${top + 24} ${150 + half - 20} ${top + 48} ${150 + half + 14} ${top + 54}V${top + 68}H${150 - half - 14}Z`} fill="#4e5d78" />
          </g>
        );
      })}
    </svg>
  </Prop>
);

/** Paper lanterns on a string. */
const Lanterns = ({ x, y }: { x: number; y: number }) => (
  <Prop x={x} y={y} width={620} height={260}>
    <svg viewBox="0 0 620 260" aria-hidden="true">
      <path d="M12 260V14M608 260V14" stroke="#8a5f3f" strokeWidth="14" strokeLinecap="round" /><path d="M12 22C200 78 420 78 608 22" fill="none" stroke="#5e4a3c" strokeWidth="5" />
      {[90, 200, 310, 420, 530].map((cx, i) => {
        const cy = 92 - Math.abs(cx - 310) * 0.11;
        return <g key={cx}><ellipse cx={cx} cy={cy + 14} rx="30" ry="36" fill={i % 2 ? '#fff3dc' : '#e8505b'} /><path d={`M${cx - 16} ${cy - 20}h32M${cx - 16} ${cy + 48}h32`} stroke="#4a3b33" strokeWidth="8" strokeLinecap="round" /></g>;
      })}
    </svg>
  </Prop>
);

export function BlossomBehind({ journey }: { journey: Journey }) {
  const { from, to, height } = VILLAGE;
  const top = height - 20;
  return (
    <>
      <Pagoda x={5870} y={top} /><Pagoda x={13380} y={top} />
      <House x={4990} y={top} width={330} wall="#fbeedd" /><House x={9730} y={top} width={340} wall="#fdf3e4" /><House x={11440} y={top} width={320} wall="#f6e5cf" /><House x={13720} y={top} width={300} wall="#fbeedd" />
      {([[5290, 300], [5620, 380], [6190, 340], [8180, 330], [9950, 300], [10060, 360], [11720, 340], [13150, 330], [14010, 320]] as const).map(([x, width]) => (
        <Prop key={x} x={x} y={top} width={width} height={width * 1.04}><BlossomTree /></Prop>
      ))}
      <Lanterns x={8480} y={top} /><Lanterns x={10280} y={top} />
      {ORCHARD.map((x) => <Prop key={x} x={x - 240} y={top - 10} width={480} height={500}><BlossomTree /></Prop>)}
      <Along from={from - 400} to={to + 400}>
        <path d={`M${from - 400} 0C${from} -20 ${from + 100} ${-height} ${from + 700} ${-height}H${to - 700}C${to - 100} ${-height} ${to} -20 ${to + 400} 0V60H${from - 400}Z`} fill="#a3d47c" />
        {Array.from({ length: 34 }, (_, i) => <ellipse key={i} cx={from + 520 + i * 262} cy={-(70 + ((i * 47) % 110))} rx={50 + ((i * 31) % 50)} ry="9" fill="#fbcfdf" opacity=".85" />)}
      </Along>
      {[2450, 2980, 3520, 3900, 4290, 4680, 14900].map((x, i) => <Prop key={x} x={x} y={-6} width={320 + (i % 2) * 70} height={333 + (i % 2) * 73}><BlossomTree /></Prop>)}
      <RoundTrees at={[2800, 14650]} height={flat} />
      <Ground rail={flat} from={0} to={journey.length} colors={['#8ccb68', '#79b957']} />
    </>
  );
}

/** Fallen petals on this side of the rails. */
export const BlossomFront = () => (
  <>
    {Array.from({ length: 13 }, (_, i) => 4600 + i * 800).map((x) => (
      <Along key={x} from={x - 60} to={x + 800}>
        <g fill="#fbcfdf">{[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={x + k * 160 + ((k * 67) % 90)} cy={78 + ((k * 83 + x) % 190)} rx={34 + ((k * 23) % 30)} ry="8" opacity=".8" />)}</g>
      </Along>
    ))}
  </>
);

export const Petals = () => <div className="petals" data-layer="petals" aria-hidden="true"><i /><i /></div>;
