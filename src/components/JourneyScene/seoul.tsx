import type { Color, Journey } from '../../lib/content';
import { openGate, type RideState } from '../../lib/ride';
import { ramp } from '../../lib/track';
import { Along, Ground, Prop } from './scenery';

/** The railway bridge over the Han River. Places match the beats in journey.json. */
export const HAN = { from: 6400, to: 15900 };
const FOUNTAIN = { from: 8500, to: 10500 };
/** The river meets the far bank this high above the rails. */
export const HORIZON = 236;
const TILE = 1000;
const RAINBOW = ['#ff5d6c', '#ff9f3f', '#ffd93d', '#5ed98a', '#4fc3f7', '#8f86ff', '#e685f0'];
export const FIREWORK_COLORS: Record<Color, string> = { red: '#ff5468', yellow: '#ffd83d', blue: '#58b4ff', green: '#5fe08a' };
const flat = () => 0;
const tiles = (from: number, to: number) => Array.from({ length: Math.ceil((to - from) / TILE) }, (_, i) => from + i * TILE);

/** Sky over the river, from sunset to night. */
export const NightSky = () => (
  <>
    <div className="night" aria-hidden="true">
      <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="58" fill="#ffeeb0" opacity=".18" /><circle cx="60" cy="60" r="42" fill="#ffeeb0" /><circle cx="46" cy="50" r="7" fill="#efd587" /><circle cx="70" cy="72" r="9" fill="#efd587" /></svg>
    </div>
    <div className="night sunset" data-layer="sunset" aria-hidden="true" />
  </>
);

const BUILDINGS = Array.from({ length: 74 }, (_, i) => ({
  x: i * 70 - 20, width: 62 + ((i * 29) % 44), height: 110 + ((i * 83) % 190) + (i % 9 === 4 ? 90 : 0), color: ['#2c3573', '#38428a', '#262d66'][i % 3],
}));
/** Lit windows, in three groups that come on one after the other. */
const WINDOWS = [0, 1, 2].map((group) => BUILDINGS.map(({ x, width, height }, i) => {
  let path = '';
  for (let y = 16; y < height - 14; y += 24) for (let dx = 12; dx < width - 14; dx += 19) if ((i * 7 + y * 5 + dx * 3) % 4 !== 0 && (i + Math.floor(y / 24)) % 3 === group) path += `M${x + dx} ${-height + y}h10v13h-10z`;
  return path;
}).join(''));

/** The far bank: Namsan with its tower, the golden 63 Building and Lotte World Tower among the houses. */
export const City = () => (
  <svg width="1" height="1" overflow="visible" aria-hidden="true">
    <path d="M-200 40V-150C200 -230 420 -190 560 -220C700 -290 800 -340 900 -344C1010 -340 1120 -280 1300 -220C2000 -190 2600 -290 3100 -210S4300 -270 5400 -190V40Z" fill="#20275c" />
    <g transform="translate(16 -24) scale(.75)" fill="#8d97d8"><path d="M1172 -620H1188L1192 -430H1168Z" /><path d="M1150 -530H1210L1202 -486H1158Z" /><path d="M1177 -720H1183V-620H1177Z" /></g>
    <g data-lamp="3" transform="translate(16 -24) scale(.75)"><path d="M1150 -530H1210L1202 -486H1158Z" fill="#7fe3ff" /><circle cx="1180" cy="-722" r="9" fill="#ff5468" /><path d="M1174 -616H1186L1189 -540H1171Z" fill="#c9f4ff" /></g>
    {BUILDINGS.map((b) => <rect key={b.x} x={b.x} y={-b.height} width={b.width} height={b.height + 40} fill={b.color} />)}
    <path d="M1860 40V-440C1880 -460 1960 -460 1980 -440V40Z" fill="#a37a35" /><path transform="translate(560 0) scale(.72)" d="M2900 40L2926 -640L2944 -720L2962 -640L2990 40Z" fill="#6f7cc4" />
    {WINDOWS.map((d, i) => <path key={i} data-lamp={i + 1} d={d} fill={['#ffd873', '#fff0b8', '#ffc25a'][i]} />)}
    <g data-lamp="2"><path d="M1860 40V-440C1880 -460 1960 -460 1980 -440V40Z" fill="#ffc64a" /><path d="M1860 -400H1980M1860 -350H1980M1860 -300H1980M1860 -250H1980M1860 -200H1980M1860 -150H1980M1860 -100H1980M1860 -50H1980" stroke="#c98a1c" strokeWidth="8" /></g>
    <g data-lamp="3" transform="translate(560 0) scale(.72)"><path d="M2908 0L2930 -636L2944 -716L2958 -636L2982 0Z" fill="#cfe3ff" /><path d="M2945 -700V0" stroke="#8fb4ff" strokeWidth="6" /></g>
  </svg>
);

/** Water behind and under everything. */
export const HanRiver = ({ length }: { length: number }) => (
  <>
    {tiles(-1000, length).map((x) => (
      <Along key={x} from={x} to={x + TILE}>
        <rect x={x - 2} y={-HORIZON} width={TILE + 4} height="2200" fill="#1c3a78" /><rect x={x - 2} y={-HORIZON} width={TILE + 4} height="60" fill="#2b4f96" />
        <path d={`M${x + 80} -190h130M${x + 420} -210h90M${x + 700} -170h150M${x + 260} -130h110M${x + 560} -90h170M${x + 60} 130h200M${x + 480} 210h240M${x + 200} 300h180M${x + 640} 380h220M${x + 90} 520h260`} stroke="#5f8bd6" strokeWidth="7" strokeLinecap="round" opacity=".6" />
        <g data-lamp="2" fill="#ffd873" opacity=".5"><path d={`M${x + 150} -228h14v66h-14zM${x + 380} -228h10v44h-10zM${x + 610} -228h16v78h-16zM${x + 860} -228h12v52h-12z`} /></g>
      </Along>
    ))}
  </>
);

const Boat = () => (
  <svg viewBox="0 0 460 190" aria-hidden="true">
    <path d="M60 84H380L400 126H40Z" fill="#fff" /><path d="M110 40H330L346 84H96Z" fill="#e9eefb" /><rect x="190" y="14" width="80" height="28" rx="6" fill="#fff" />
    <path d="M10 122H450C436 160 410 184 380 186H80C46 184 22 160 10 122Z" fill="#e8434f" /><path d="M16 138H444" stroke="#fff" strokeWidth="8" />
    <g fill="#ffe08a">{[118, 160, 202, 244, 286].map((x) => <rect key={x} x={x} y="50" width="28" height="22" rx="5" />)}{[80, 126, 172, 218, 264, 310].map((x) => <rect key={x} x={x} y="92" width="32" height="22" rx="5" />)}</g>
    <path d="M40 122L110 38L230 8L340 38L420 122" fill="none" stroke="#ffd83d" strokeWidth="5" strokeDasharray="2 16" strokeLinecap="round" />
  </svg>
);

export function SeoulBehind({ journey }: { journey: Journey }) {
  const { from, to } = HAN;
  const jets = Array.from({ length: Math.floor((FOUNTAIN.to - FOUNTAIN.from) / 100) }, (_, i) => FOUNTAIN.from + i * 100);
  return (
    <>
      <Prop x={7650} y={176} width={440} height={182}><div className="sailing"><Boat /></div></Prop>
      <Prop x={15100} y={186} width={300} height={124}><div className="sailing"><Boat /></div></Prop>
      {jets.map((x, i) => (
        <Along key={x} from={x - 80} to={x + 80}>
          <g className="jets" data-jet={i}><path d={`M${x} -120C${x} -420 ${x + 20} -520 ${x + 60} -520S${x + 110} -400 ${x + 112} -170`} fill="none" stroke={RAINBOW[i % 7]} strokeWidth="17" strokeLinecap="round" strokeDasharray="61 14" /></g>
        </Along>
      ))}
      {tiles(from, to).map((x) => {
        const x1 = Math.min(to, x + TILE);
        const spans = [x, x + 500].filter((s) => s < to);
        return (
          <Along key={x} from={x - 60} to={x1 + 60}>
            {spans.map((s) => (
              <g key={s}>
                <path d={`M${s + 6} 0C${s + 90} -250 ${s + 410} -250 ${s + 494} 0`} fill="none" stroke="#7f8dcb" strokeWidth="17" />
                <path d={`M${s + 90} 0V-122M${s + 170} 0V-172M${s + 250} 0V-188M${s + 330} 0V-172M${s + 410} 0V-122`} stroke="#6674b4" strokeWidth="8" />
                <path d={`M${s - 34} 40H${s + 34}L${s + 26} 1700H${s - 26}Z`} fill="#56639f" /><path d={`M${s - 60} 40H${s + 60}L${s + 36} 110H${s - 36}Z`} fill="#6674b4" />
                <path d={`M${s} 0V-300`} stroke="#aab4e2" strokeWidth="8" /><circle cx={s} cy="-306" r="40" fill="#ffe9a6" opacity=".25" /><circle cx={s} cy="-306" r="17" fill="#fff3c9" />
              </g>
            ))}
            <rect x={x - 2} y="0" width={x1 - x + 4} height="54" fill="#7f8dcb" /><rect x={x - 2} y="40" width={x1 - x + 4} height="16" fill="#56639f" />
            <path d={`M${x} 8H${x1}`} stroke="#4a568f" strokeWidth="8" strokeDasharray="20 20" /><path d={`M${x - 2} 2H${x1 + 2}`} stroke="#dbe1f7" strokeWidth="5" />
          </Along>
        );
      })}
      <Ground rail={flat} from={0} to={from} colors={['#4f9468', '#43825a']} /><Ground rail={flat} from={to} to={journey.length} colors={['#4f9468', '#43825a']} />
      {[from, to].map((x) => <Along key={x} from={x - 40} to={x + 40}><path d={`M${x - 30} 32H${x + 30}V1700H${x - 30}Z`} fill="#8a93b8" /><path d={`M${x - 30} 90H${x + 30}M${x - 30} 160H${x + 30}M${x - 30} 230H${x + 30}M${x - 30} 300H${x + 30}M${x - 30} 370H${x + 30}M${x - 30} 440H${x + 30}`} stroke="#6c759c" strokeWidth="5" /></Along>)}
      {[2500, 3100, 3700, 4300, 4900, 5500, 6100, 16150, 16700].map((x) => (
        <Prop key={x} x={x} y={0} width={70} height={330}>
          <svg viewBox="0 0 70 330" aria-hidden="true"><path d="M35 330V40" stroke="#38456f" strokeWidth="9" /><circle cx="35" cy="34" r="34" fill="#ffe9a6" opacity=".3" /><circle cx="35" cy="34" r="17" fill="#fff3c9" /></svg>
        </Prop>
      ))}
      {[2750, 3400, 4600, 5200, 5800, 16400].map((x, i) => (
        <Prop key={x} x={x} y={-4} width={190} height={230}>
          <svg viewBox="0 0 190 230" aria-hidden="true"><path d="M86 230V120H104V230Z" fill="#5b4336" /><path d="M95 6C140 0 170 34 160 66C196 84 190 136 152 142C130 162 62 162 40 142C0 136 -4 84 32 66C24 32 52 0 95 6Z" fill={i % 2 ? '#f0a6c4' : '#e58fb4'} /><g fill="#ffd3e3"><circle cx="62" cy="62" r="12" /><circle cx="118" cy="46" r="10" /><circle cx="132" cy="102" r="13" /><circle cx="74" cy="112" r="10" /></g></svg>
        </Prop>
      ))}
    </>
  );
}

/** The rainbow fountain on this side of the bridge. */
export const SeoulFront = () => (
  <>
    {Array.from({ length: Math.floor((FOUNTAIN.to - FOUNTAIN.from) / 100) }, (_, i) => FOUNTAIN.from + i * 100).map((x, i) => (
      <Along key={x} from={x - 80} to={x + 80}>
        <g className="jets" data-jet={i}><path d={`M${x} 44C${x - 6} 30 ${x - 30} 26 ${x - 42} 60S${x - 62} 220 ${x - 64} 330`} fill="none" stroke={RAINBOW[i % 7]} strokeWidth="19" strokeLinecap="round" strokeDasharray="61 14" /><ellipse cx={x - 64} cy="336" rx="34" ry="9" fill="#dff1ff" opacity=".7" /></g>
      </Along>
    ))}
  </>
);

export const Firework = ({ color }: { color: string }) => (
  <svg viewBox="-150 -150 300 300" aria-hidden="true">
    <g stroke={color} strokeWidth="8" strokeLinecap="round">{Array.from({ length: 16 }, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d={i % 2 ? 'M0 -46V-104' : 'M0 -60V-128'} />)}</g>
    <g fill="#fff6c9">{Array.from({ length: 16 }, (_, i) => <circle key={i} transform={`rotate(${i * 22.5 + 11})`} cy={i % 2 ? -78 : -118} r={i % 2 ? 6 : 8} />)}</g>
    <g stroke="#fff" strokeWidth="6" strokeLinecap="round">{Array.from({ length: 8 }, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -14V-34" />)}</g>
  </svg>
);

/** A firework rocket on its raft. */
export const Launcher = ({ color }: { color: Color }) => (
  <svg viewBox="0 0 180 240" aria-hidden="true">
    <path d="M10 200H170L156 234H24Z" fill="#8a5a33" /><path d="M10 200H170" stroke="#b57b42" strokeWidth="12" strokeLinecap="round" />
    <g className="shell" transform="rotate(8 90 200)">
      <path d="M90 100V206" stroke="#e8d6a8" strokeWidth="8" strokeLinecap="round" />
      <path d="M66 128L44 160L68 152ZM114 128L136 160L112 152Z" fill="#fff" />
      <path d="M64 50H116V152H64Z" fill={FIREWORK_COLORS[color]} stroke="#fff" strokeWidth="5" strokeLinejoin="round" /><path d="M64 50C66 22 78 4 90 -10C102 4 114 22 116 50Z" fill="#fff" stroke={FIREWORK_COLORS[color]} strokeWidth="5" strokeLinejoin="round" />
      <path d="M90 74L97 92L116 93L101 105L106 123L90 112L74 123L79 105L64 93L83 92Z" fill="#fff" />
      <path d="M78 154L74 172M90 154V176M102 154L106 172" stroke="#ffb02e" strokeWidth="6" strokeLinecap="round" />
    </g>
  </svg>
);

const SHOW = Array.from({ length: 16 }, (_, i) => ({ left: 6 + ((i * 37) % 90), top: 8 + ((i * 23) % 42), size: 220 + ((i * 61) % 200), color: ['#ff5468', '#ffd83d', '#58b4ff', '#5fe08a', '#d58cff', '#ff9f3f'][i % 6] }));
/** The great fireworks over the river. */
export const Show = () => (
  <div className="show" aria-hidden="true">
    {SHOW.map((s, i) => <div key={i} style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, margin: `${-s.size / 2}px 0 0 ${-s.size / 2}px`, animationDelay: `${(i * 0.37) % 2.4}s` }}><Firework color={s.color} /></div>)}
  </div>
);

/** Moves the sky, the lights, the fountain and the show. */
export function createSeoul(stage: HTMLElement) {
  const sunset = stage.querySelector<HTMLElement>('[data-layer="sunset"]')!;
  const lamps = [...stage.querySelectorAll<SVGElement>('[data-lamp]')];
  const jets = [...stage.querySelectorAll<SVGElement>('[data-jet]')];
  const show = stage.querySelector<HTMLElement>('.show')!;
  const glow = [0, 0, 0, 0];
  lamps.forEach((l) => (l.style.opacity = '0'));
  return (ride: RideState, dt: number) => {
    const { x, since } = ride;
    // Only what changes is touched: repainting the whole city every frame is too much for an older iPad.
    const dusk = 1 - ramp(x, 3500, 4900);
    sunset.style.opacity = String(dusk);
    sunset.style.display = dusk ? '' : 'none';
    const lit = since.lights !== undefined ? 1 : openGate(ride)?.action === 'lights' ? ride.progress : 0;
    for (let i = 1; i <= 3; i++) {
      if (lit < i / 3 - 0.01 || glow[i] === 1) continue;
      glow[i] = Math.min(1, glow[i] + dt * 3);
      for (const l of lamps) if (Number(l.dataset.lamp) === i) l.style.opacity = String(glow[i]);
    }
    if (since.fountain !== undefined && since.fountain < 3) {
      for (const j of jets) {
        j.dataset.on = 'true';
        j.style.transform = `scaleY(${ramp(since.fountain, 0.02 * Number(j.dataset.jet), 0.02 * Number(j.dataset.jet) + 0.8)})`;
      }
    }
    const on = String(since.show !== undefined);
    if (show.dataset.on !== on) show.dataset.on = on;
  };
}
