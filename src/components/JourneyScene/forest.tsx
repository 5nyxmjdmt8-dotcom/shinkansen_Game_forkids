import type { Journey } from '../../lib/content';
import { Bird } from './friends';
import { Along, Drift, Ground, Prop } from './scenery';

/** The deep forest: a mossy slope behind the rails, under rows of tall trees. */
const WOOD = { from: 2400, to: 16400, height: 215 };
const flat = () => 0;

export const Fox = () => (
  <svg viewBox="0 0 200 210" aria-hidden="true">
    <path d="M140 184C196 190 204 128 178 92C176 122 158 132 140 142Z" fill="#ee7c33" /><path d="M178 92C190 108 192 126 188 142C178 136 170 126 170 112C174 106 178 100 178 92Z" fill="#fff" />
    <path d="M56 126C42 160 42 190 48 204H142C150 188 150 158 136 126Z" fill="#ee7c33" /><path d="M76 136C68 162 72 186 80 204H112C120 186 122 160 116 136Z" fill="#fff5e8" />
    <path d="M46 206C44 190 60 186 70 192C76 198 76 206 74 208H48ZM146 206C148 190 130 186 120 192C114 198 114 206 116 208H144Z" fill="#5a3a2c" />
    <path d="M30 14L70 40H122L162 14L160 70C156 108 120 132 96 136C72 132 36 108 32 70Z" fill="#f28a3c" /><path d="M40 30L60 44L42 58ZM152 30L132 44L150 58Z" fill="#5a3a2c" />
    <path d="M33 74C54 76 78 90 96 118C114 90 138 76 159 74C154 108 120 132 96 136C72 132 38 108 33 74Z" fill="#fff5e8" />
    <circle cx="70" cy="74" r="9" fill="#26303a" /><circle cx="122" cy="74" r="9" fill="#26303a" /><circle cx="73" cy="71" r="3" fill="#fff" /><circle cx="125" cy="71" r="3" fill="#fff" />
    <ellipse cx="96" cy="112" rx="11" ry="9" fill="#26303a" /><path d="M84 124Q96 133 108 124" fill="none" stroke="#26303a" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

export const Frog = () => (
  <svg viewBox="0 0 200 160" aria-hidden="true">
    <path d="M36 150C4 150 6 110 40 104M164 150C196 150 194 110 160 104" fill="none" stroke="#4aa84f" strokeWidth="24" strokeLinecap="round" />
    <path d="M28 100C28 56 60 40 100 40S172 56 172 100C172 138 140 152 100 152S28 138 28 100Z" fill="#62c465" /><path d="M56 122C56 100 76 94 100 94S144 100 144 122C144 144 122 150 100 150S56 144 56 122Z" fill="#dff5bf" />
    <circle cx="62" cy="36" r="27" fill="#62c465" /><circle cx="138" cy="36" r="27" fill="#62c465" /><circle cx="62" cy="34" r="18" fill="#fff" /><circle cx="138" cy="34" r="18" fill="#fff" /><circle cx="65" cy="36" r="10" fill="#26303a" /><circle cx="135" cy="36" r="10" fill="#26303a" /><circle cx="68" cy="32" r="3.5" fill="#fff" /><circle cx="138" cy="32" r="3.5" fill="#fff" />
    <path d="M58 76C78 96 122 96 142 76" fill="none" stroke="#2f7a38" strokeWidth="6" strokeLinecap="round" /><circle cx="48" cy="80" r="9" fill="#ff9fb0" opacity=".8" /><circle cx="152" cy="80" r="9" fill="#ff9fb0" opacity=".8" />
    <path d="M66 156H44M134 156H156M74 146V156M126 146V156" stroke="#4aa84f" strokeWidth="9" strokeLinecap="round" />
  </svg>
);

export const Butterfly = () => (
  <svg viewBox="0 0 170 140" aria-hidden="true">
    <path d="M80 66C60 6 10 6 8 40C6 66 40 76 78 74C40 78 22 98 34 118C50 138 78 110 82 80ZM90 66C110 6 160 6 162 40C164 66 130 76 92 74C130 78 148 98 136 118C120 138 92 110 88 80Z" fill="#b57bea" stroke="#8b52c4" strokeWidth="5" strokeLinejoin="round" />
    <circle cx="38" cy="42" r="12" fill="#ffd34d" /><circle cx="132" cy="42" r="12" fill="#ffd34d" /><circle cx="54" cy="104" r="8" fill="#ffd34d" /><circle cx="116" cy="104" r="8" fill="#ffd34d" />
    <path d="M85 46V112" stroke="#4a3560" strokeWidth="12" strokeLinecap="round" /><path d="M83 42C78 26 68 20 60 20M87 42C92 26 102 20 110 20" fill="none" stroke="#4a3560" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

/** The tall tree the first sentences are about, with a little bird on its branch. */
const Giant = ({ x, y }: { x: number; y: number }) => (
  <Prop x={x} y={y} width={760} height={600}>
    <svg viewBox="0 0 760 600" aria-hidden="true">
      <path d="M318 600C344 500 340 380 330 240H440C430 380 430 500 460 600C430 586 410 600 390 588C370 600 346 586 318 600Z" fill="#8a5d3b" /><path d="M400 240H440C430 380 430 500 460 600C436 588 424 598 408 594C392 480 400 360 400 240Z" fill="#6f4729" />
      <path d="M426 372C500 372 560 356 640 340" fill="none" stroke="#8a5d3b" strokeWidth="26" strokeLinecap="round" />
      <path d="M150 280C60 280 40 180 120 150C120 60 240 20 310 60C370 -10 510 0 550 80C650 70 710 160 660 230C640 300 540 310 490 280C430 320 340 316 300 284C250 310 190 306 150 280Z" fill="#3f9150" />
      <path d="M150 230C120 190 170 140 220 150C250 90 350 80 390 130C440 90 520 110 540 160C480 150 450 170 430 200C370 170 320 190 300 220C250 190 190 200 150 230Z" fill="#5cb062" />
      <path d="M362 430C376 420 392 420 404 430C400 460 370 460 362 430Z" fill="#4d311d" />
    </svg>
    <div className="perched"><Bird color="#ff8a5c" wing="#e2683a" /></div>
  </Prop>
);

const Tall = ({ x, y, size = 1, dark }: { x: number; y: number; size?: number; dark?: boolean }) => (
  <Prop x={x} y={y} width={230 * size} height={440 * size}>
    <svg viewBox="0 0 230 440" aria-hidden="true">
      <path d="M98 440C104 360 104 290 102 220H130C128 290 128 360 134 440Z" fill={dark ? '#7d6a56' : '#80563a'} />
      <path d="M44 250C-4 246 -2 180 40 168C24 110 64 84 88 92C92 30 156 26 160 84C204 82 214 134 190 162C234 178 226 246 180 250C150 268 80 268 44 250Z" fill={dark ? '#8dbd8c' : '#56a569'} />
      {!dark && <path d="M44 200C44 160 84 150 104 162C120 130 160 134 166 158C136 156 128 176 120 190C94 178 64 182 44 200Z" fill="#74bd79" />}
    </svg>
  </Prop>
);

const Mushroom = ({ x, y }: { x: number; y: number }) => (
  <Prop x={x} y={y} width={110} height={90}>
    <svg viewBox="0 0 110 90" aria-hidden="true"><path d="M42 88C46 70 46 60 44 46H70C68 60 68 70 74 88Z" fill="#fff1dc" /><path d="M8 50C10 14 38 4 57 4S104 14 106 50C80 58 34 58 8 50Z" fill="#e8505b" /><circle cx="36" cy="30" r="8" fill="#fff" /><circle cx="64" cy="20" r="7" fill="#fff" /><circle cx="84" cy="38" r="7" fill="#fff" /></svg>
  </Prop>
);

export function ForestBehind({ journey }: { journey: Journey }) {
  const { from, to, height } = WOOD;
  const top = height - 18;
  return (
    <>
      {Array.from({ length: 44 }, (_, i) => <Tall key={i} dark x={from + 560 + i * 285} y={top + 14} size={0.84 + ((i * 37) % 5) * 0.06} />)}
      {/* The near trees keep away from the places where something is asked. */}
      {[2960, 3240, 3620, 5200, 6430, 8130, 9830, 11430, 13030, 14630, 15000, 15320].map((x, i) => <Tall key={x} x={x} y={top - 8} size={1 + (i % 3) * 0.1} />)}
      <Giant x={4060} y={top - 14} />
      <Along from={from - 400} to={to + 400}>
        <path d={`M${from - 400} 0C${from} -20 ${from + 100} ${-height} ${from + 700} ${-height}H${to - 700}C${to - 100} ${-height} ${to} -20 ${to + 400} 0V60H${from - 400}Z`} fill="#7fc079" />
        {Array.from({ length: 32 }, (_, i) => <path key={i} d={`M${from + 560 + i * 400} ${-(70 + ((i * 47) % 90))}q60 -22 130 0`} fill="none" stroke="#66aa62" strokeWidth="9" strokeLinecap="round" />)}
      </Along>
      {[3480, 4940, 6640, 8400, 10060, 13260, 15180].map((x) => <Mushroom key={x} x={x} y={top - 40} />)}
      <Ground rail={flat} from={0} to={from} colors={['#7cc35d', '#69b14d']} />
      <Ground rail={flat} from={from} to={to} colors={['#5fa65c', '#4f944e']} />
      <Ground rail={flat} from={to} to={journey.length} colors={['#7cc35d', '#69b14d']} />
    </>
  );
}

export const ForestFront = () => <><Drift x={WOOD.from} color="#5fa65c" /><Drift x={WOOD.to} color="#7cc35d" /></>;
