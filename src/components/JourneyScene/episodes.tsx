import type { ReactNode } from 'react';
import { ownLine } from '../../lib/content';
import type { Color, Journey, RouteId, Thing } from '../../lib/content';
import { ramp, type Track } from '../../lib/track';
import { Bat, Bear, Bird, Cow, Dino, Duck, Elephant, Fish, Gingerbread, Goat, Owl, Penguin, Pig, Rabbit, Sheep, SleepingDino, Tiger, Whale } from './friends';
import { Along, Drift, Ground, Mountain, Pines, Platform, Portal, Prop, RoundTrees, Waves } from './scenery';
import { StationCat } from '../art';
import { Bulldozer, DumpTruck, Excavator } from './machines';
import { BlossomBehind, BlossomFront } from './blossom';
import { Ant, Crab, Dog } from './pictures';
import { ForestBehind, ForestFront, Fox, Frog } from './forest';
import { Egg, RainbowBehind } from './rainbow';
import { VolcanoBehind, VolcanoFront } from './volcano';
import { UnderseaBehind, UnderseaFront } from './undersea';
import { SeoulBehind, SeoulFront } from './seoul';
import { Snowman, SnowyBehind } from './snowy';
import { SiteBehind } from './site';

/** Where things stand. Beats in journey.json are placed to match. */
export const TUNNEL = { from: 5900, to: 8350 };
export const SEA = { from: 8870, to: 11800, surface: -34, floor: -560 };
export const FISH = [{ x: 9790, y: -260 }, { x: 10110, y: -180 }, { x: 10290, y: -350, big: true }];
export const CROSSING = 12810;
export const SNOW = { from: 5200, to: 9290 };
export const ICE = { from: 6690, to: 7030 };
export const RAINBOW = { from: 10380, to: 11900 };
export const MUD = { from: 12020, to: 12760 };
export const FALLS = { from: 12760, to: 13360 };
/** The rails leave the ground at `from` and come back at `to`; between them the train is a rocket. */
export const FLIGHT = { from: 14150, to: 21000 };
export const STARS = [{ x: 17010, y: 1590 }, { x: 17130, y: 1770 }, { x: 17280, y: 1640 }];
const MOON = { x: 18010, y: 1170 };
/** The dinosaur sleeps beside the stretch the train tiptoes along. */
export const DINO = 14120;
export const CANDY = { from: 15800, to: 18330 };
/** The cookie the train eats its way through; its left edge is just past the place where the train waits. */
export const COOKIE = 16920;
const DONUTS = [{ x: 17800, size: 560, icing: '#f584b4' }, { x: 18130, size: 480, icing: '#7a4526' }];
/** The train hangs from balloons over the canyon. */
export const CANYON = { from: 10700, to: 15500 };
export const BALLOON_COLORS: Record<Color, [string, string]> = {
  red: ['#e8434f', '#c22c3a'], yellow: ['#ffd02e', '#e3a912'], blue: ['#3f8fe0', '#2a6fbb'], green: ['#4db860', '#36964a'],
};
/** Where the balloons of one question float, from the place where the train waits. */
export const BALLOON_SPOTS = [{ x: 40, y: 390 }, { x: 330, y: 330 }, { x: -260, y: 340 }];
/** The green slope the farm animals stand on, behind the rails. */
const MEADOW = { from: 4700, to: 11200, height: 215 };
/** Where the animals of one question stand, from the place where the train waits. */
export const ANIMAL_SPOTS = [{ x: -1010, y: MEADOW.height - 30 }, { x: -540, y: MEADOW.height - 6 }, { x: -70, y: MEADOW.height - 30 }];
/** Machines leave the middle free for the action button. */
export const MACHINE_SPOTS = [{ x: -660, y: MEADOW.height - 24 }, { x: -345, y: MEADOW.height - 24 }, { x: 440, y: MEADOW.height - 24 }];
export const THINGS: Record<Thing, { art: ReactNode; ko: string; machine?: boolean }> = {
  cow: { art: <Cow />, ko: '소' }, sheep: { art: <Sheep />, ko: '양' }, pig: { art: <Pig />, ko: '돼지' },
  excavator: { art: <Excavator />, ko: '포크레인', machine: true }, truck: { art: <DumpTruck />, ko: '덤프트럭', machine: true }, bulldozer: { art: <Bulldozer />, ko: '불도저', machine: true },
};
/** Where the choices of a quiz are, from the place where the train waits: on the slope, or up in the trees. */
export const BUILD_AT = { x: -110, y: MEADOW.height - 40 };
export const MATCH_BOARD = { x: -1020, y: MEADOW.height - 20 };
export const QUIZ_SPOTS = {
  slope: [{ x: -1010, y: MEADOW.height - 30 }, { x: -540, y: MEADOW.height - 6 }, { x: -70, y: MEADOW.height - 30 }],
  trees: [{ x: -1130, y: 390 }, { x: -500, y: 410 }, { x: -150, y: 370 }],
  /** Everything in one row, with room for what is being built. */
  row: [-1150, -960, -770, -580, -390].map((x, i) => ({ x, y: MEADOW.height - (i % 2 ? 90 : 30) })),
  sky: [{ x: -1110, y: 370 }, { x: -860, y: 250 }, { x: -610, y: 340 }, { x: -360, y: 250 }, { x: -110, y: 370 }],
  line: [-1080, -830, -580, -330, -80].map((x, i) => ({ x, y: MEADOW.height - (i % 2 ? 6 : 34) })),
  /** Beside the board of two letters. */
  match: [{ x: -680, y: MEADOW.height - 20 }, { x: -430, y: MEADOW.height - 20 }, { x: -180, y: MEADOW.height - 20 }],
};
/** The rock's middle, touching the nose of the waiting train; pushed far enough, it falls into the pond. */
export const ROCK = { x: 11700 + 180, radius: 185 };
export const POND = { x: 12330, y: -200 };
/** The platform begins this far before the place where the train stops. */
const PLATFORM_BEFORE = 670;

const RAINBOW_COLORS = ['#ef5350', '#ff9f3f', '#ffd93d', '#5ec46a', '#46a8e8', '#8a6fd8'];
const flat = () => 0;

const pathAlong = (track: Track, from: number, to: number, offset = 0) => {
  const points: string[] = [];
  for (let x = from; x <= to; x += 20) points.push(`${x} ${(-track.heightAt(x) - offset).toFixed(1)}`);
  return `M${points.join('L')}`;
};

const Palm = ({ x, height = 330 }: { x: number; height?: number }) => (
  <Prop x={x} y={-8} width={260} height={height}>
    <svg viewBox="0 0 260 330">
      <path d="M118 328C128 240 122 160 108 96L132 90C148 160 154 240 150 328Z" fill="#a9743f" />
      <path d="M116 290H150M118 250H152M117 210H150M114 170H146M110 130H140" stroke="#7f5229" strokeWidth="6" />
      <g fill="#3f9a4d">
        <path d="M120 96C80 50 30 54 4 96C44 84 84 88 120 104Z" /><path d="M120 96C160 46 220 50 254 98C212 82 164 88 124 104Z" />
        <path d="M118 98C70 92 40 130 38 176C64 140 92 120 124 108Z" /><path d="M122 98C172 92 206 128 212 178C182 140 152 120 118 108Z" />
      </g>
      <path d="M118 98C100 50 118 14 150 4C142 40 140 70 128 102Z" fill="#5cb85f" />
      <circle cx="112" cy="108" r="13" fill="#7a4a25" /><circle cx="136" cy="112" r="13" fill="#8a5a33" />
    </svg>
  </Prop>
);

const Bush = ({ x, flower }: { x: number; flower: string }) => (
  <Prop x={x} y={-6} width={220} height={110}>
    <svg viewBox="0 0 220 110">
      <path d="M6 110C-4 70 26 48 50 56C60 18 112 10 128 44C160 26 196 46 190 74C216 78 220 100 212 110Z" fill="#2f8a48" />
      <path d="M40 80C56 60 84 62 92 82M120 74C136 56 160 62 168 82" stroke="#58b567" strokeWidth="8" fill="none" strokeLinecap="round" />
      {[[58, 84], [112, 52], [160, 90]].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="11" fill={flower} />)}
    </svg>
  </Prop>
);

const RainbowArch = () => (
  <svg viewBox="0 0 1500 760">
    {RAINBOW_COLORS.map((color, i) => (
      <path key={color} d={`M${40 + i * 34} 760A${710 - i * 34} ${700 - i * 34} 0 0 1 ${1460 - i * 34} 760`} fill="none" stroke={color} strokeWidth="35" />
    ))}
  </svg>
);

/** The finishing platform, the same for both adventures. */
function RainbowStation({ track, endX }: { track: Track; endX: number }) {
  const x = endX - PLATFORM_BEFORE;
  return (
    <>
      <Prop x={x - 120} y={0} width={1500} height={760}>
        <RainbowArch />
      </Prop>
      <Prop x={x} y={-8} width={1300} height={360}><Platform label="Rainbow" /></Prop>
      <RoundTrees at={[endX - 940, endX + 740, endX + 1100]} height={track.heightAt} />
      <Pines at={[endX + 940, endX + 1300]} height={track.heightAt} />
    </>
  );
}

const FRIENDS: Record<RouteId, { art: ReactNode; width: number; height: number }[]> = {
  bridge: [
    { art: <Dino />, width: 122, height: 133 },
    { art: <Gingerbread />, width: 84, height: 112 },
    { art: <Elephant />, width: 122, height: 103 },
    { art: <Owl />, width: 76, height: 95 },
    { art: <Fish color="#4aa3e8" fin="#2b7fc4" />, width: 84, height: 54 },
  ],
  site: [
    { art: <Excavator />, width: 190, height: 136 },
    { art: <DumpTruck />, width: 180, height: 129 },
    { art: <Bulldozer />, width: 180, height: 129 },
  ],
  seoul: [
    { art: <Tiger />, width: 150, height: 144 },
    { art: <Rabbit />, width: 92, height: 127 },
    { art: <Bear />, width: 106, height: 139 },
    { art: <Bird color="#26303a" wing="#4a6fd0" />, width: 110, height: 86 },
  ],
  blossom: [
    { art: <Ant />, width: 150, height: 108 },
    { art: <Bear />, width: 106, height: 139 },
    { art: <Rabbit />, width: 92, height: 127 },
    { art: <Bird color="#f59ab5" wing="#e2739a" />, width: 100, height: 78 },
  ],
  snowy: [
    { art: <Snowman />, width: 110, height: 154 },
    { art: <Bear />, width: 106, height: 139 },
    { art: <Penguin />, width: 86, height: 118 },
    { art: <Bird color="#4a90e2" wing="#2f6fbd" />, width: 100, height: 78 },
  ],
  forest: [
    { art: <Fox />, width: 104, height: 109 },
    { art: <Rabbit />, width: 82, height: 114 },
    { art: <Frog />, width: 96, height: 77 },
    { art: <Owl />, width: 84, height: 105 },
  ],
  rainbow: [
    { art: <Elephant />, width: 150, height: 120 },
    { art: <Egg />, width: 74, height: 89 },
    { art: <Rabbit />, width: 78, height: 108 },
  ],
  volcano: [
    { art: <Dog />, width: 100, height: 111 },
    { art: <Dino />, width: 122, height: 133 },
    { art: <Duck />, width: 96, height: 83 },
  ],
  undersea: [
    { art: <Crab />, width: 150, height: 110 },
    { art: <Penguin />, width: 86, height: 118 },
    { art: <Bear />, width: 106, height: 139 },
  ],
  farm: [
    { art: <Cow />, width: 156, height: 126 },
    { art: <Sheep />, width: 138, height: 115 },
    { art: <Pig />, width: 144, height: 110 },
    { art: <Goat />, width: 122, height: 117 },
  ],
  valley: [
    { art: <Bear />, width: 106, height: 139 },
    { art: <Bird />, width: 92, height: 72 },
    { art: <Rabbit />, width: 80, height: 110 },
    { art: <Bird color="#5aa9ee" wing="#3b82c9" />, width: 92, height: 72 },
  ],
  hill: [
    { art: <Rabbit />, width: 92, height: 127 },
    { art: <Penguin />, width: 86, height: 118 },
    { art: <Duck />, width: 104, height: 92 },
    { art: <Penguin />, width: 66, height: 90 },
  ],
};

/** Everyone met on the way, waiting on the platform. */
export function Friends({ route, endX }: { route: RouteId; endX: number }) {
  let x = endX + 12;
  return (
    <>
      <Prop x={x - 6} y={62} width={104} height={141}><div className="cheering"><StationCat /></div></Prop>
      {FRIENDS[route].map(({ art, width, height }, i) => {
        x += i === 0 ? 112 : FRIENDS[route][i - 1].width + 10;
        return (
          <Prop key={i} x={x} y={64} width={width} height={height}>
            <div className="cheering" style={{ animationDelay: `${-0.17 * (i + 1)}s` }}>{art}</div>
          </Prop>
        );
      })}
    </>
  );
}

const Fern = ({ x, width = 200 }: { x: number; width?: number }) => (
  <Prop x={x} y={-6} width={width} height={width * 0.62}>
    <svg viewBox="0 0 200 124">
      <path d="M100 124C80 70 40 44 4 52C44 62 74 90 92 124ZM100 124C92 60 76 26 44 6C70 44 84 84 92 124ZM98 124C98 60 104 26 120 0C126 44 118 88 108 124ZM100 124C120 70 160 44 196 52C156 62 126 90 108 124Z" fill="#2f8a48" />
    </svg>
  </Prop>
);

const GiantTree = ({ x, height }: { x: number; height: number }) => (
  <Prop x={x} y={-6} width={height * 0.62} height={height}>
    <svg viewBox="0 0 310 500">
      <path d="M126 498C142 380 140 260 132 150H178C172 260 176 380 200 498Z" fill="#8a6244" />
      <path d="M150 210L96 160M160 250L222 196" stroke="#8a6244" strokeWidth="18" strokeLinecap="round" />
      <path d="M30 190C-14 176 4 116 50 122C44 62 104 26 150 50C192 10 270 36 262 100C312 104 316 168 268 182C220 206 90 210 30 190Z" fill="#3d9152" />
      <path d="M50 122C70 92 120 88 140 112M170 84C200 70 238 82 246 108" stroke="#69b873" strokeWidth="13" fill="none" strokeLinecap="round" />
    </svg>
  </Prop>
);

function DinosaurForest() {
  return (
    <>
      <Prop x={14480} y={-10} width={900} height={440}>
        <svg viewBox="0 0 900 440">
          <path d="M0 440C160 380 270 220 360 60H540C630 220 740 380 900 440Z" fill="#a37b78" />
          <path d="M360 60H540L560 100C530 130 510 104 490 150C470 190 446 120 424 136C402 150 380 120 338 100Z" fill="#f0743c" />
          <path d="M380 48C340 20 380 -30 424 -14C440 -60 520 -50 516 -8C560 -10 566 44 520 48Z" fill="#fff" opacity=".85" />
        </svg>
      </Prop>
      {([[13620, 480], [13860, 400], [14760, 430], [15080, 500], [15400, 400]] as const).map(([x, height]) => <GiantTree key={x} x={x} height={height} />)}
      <div className="prop dino" data-pose="asleep" data-layer="asleep" data-x0={DINO} data-x1={DINO + 600} style={{ left: DINO, top: -282, width: 600, height: 290 }}><SleepingDino /></div>
      <div className="prop dino" data-pose="awake" data-layer="awake" data-x0={DINO} data-x1={DINO + 460} style={{ left: DINO, top: -492, width: 460, height: 500 }}><Dino /></div>
      {[13560, 13980, 14740, 15000, 15300].map((x, i) => <Fern key={x} x={x} width={170 + (i % 3) * 40} />)}
      <Prop x={14900} y={-6} width={150} height={90}>
        <svg viewBox="0 0 150 90"><path d="M4 90C10 66 140 66 146 90Z" fill="#a9743f" /><path d="M34 78C28 40 44 22 56 22S84 40 78 78ZM76 78C70 46 84 30 96 30S122 46 116 78Z" fill="#fdf4dc" /><circle cx="52" cy="50" r="6" fill="#7fc48c" /><circle cx="66" cy="38" r="4" fill="#7fc48c" /><circle cx="98" cy="54" r="6" fill="#f2a24a" /></svg>
      </Prop>
    </>
  );
}

const Lollipop = ({ x, height, colors }: { x: number; height: number; colors: [string, string] }) => (
  <Prop x={x} y={-6} width={height * 0.5} height={height}>
    <svg viewBox="0 0 200 400">
      <rect x="92" y="170" width="16" height="230" rx="6" fill="#fff" stroke="#e6d3dd" strokeWidth="3" />
      <circle cx="100" cy="100" r="96" fill={colors[0]} />
      <path d="M100 100C104 80 134 84 132 108C130 142 78 146 68 108C58 62 112 34 146 62C186 94 172 166 112 172C52 176 14 130 24 80" fill="none" stroke={colors[1]} strokeWidth="17" strokeLinecap="round" />
    </svg>
  </Prop>
);

const CandyCane = ({ x, height }: { x: number; height: number }) => (
  <Prop x={x} y={-6} width={height * 0.5} height={height}>
    <svg viewBox="0 0 150 300">
      <path d="M40 300V80C40 14 124 14 124 80V104" fill="none" stroke="#fff" strokeWidth="34" strokeLinecap="round" />
      <path d="M40 300V80C40 14 124 14 124 80V104" fill="none" stroke="#e23b4e" strokeWidth="34" strokeDasharray="24 28" />
    </svg>
  </Prop>
);

const Gumdrop = ({ x, width, color }: { x: number; width: number; color: string }) => (
  <Prop x={x} y={-6} width={width} height={width * 0.8}>
    <svg viewBox="0 0 200 160">
      <path d="M8 160C8 60 50 6 100 6S192 60 192 160Z" fill={color} />
      <path d="M44 84C52 54 68 38 84 32" stroke="#fff" strokeOpacity=".7" strokeWidth="12" strokeLinecap="round" fill="none" />
      {[[70, 110], [110, 70], [140, 120], [100, 136], [44, 134]].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="5" fill="#fff" opacity=".8" />)}
    </svg>
  </Prop>
);

const Cupcake = ({ x, width }: { x: number; width: number }) => (
  <Prop x={x} y={-6} width={width} height={width * 1.1}>
    <svg viewBox="0 0 300 330">
      <path d="M46 180H254L226 330H74Z" fill="#7fd0e8" /><path d="M86 180L100 330M128 180L134 330M172 180L166 330M214 180L200 330" stroke="#4fb0cf" strokeWidth="9" />
      <path d="M40 196C4 190 6 140 44 136C42 96 78 82 96 92C104 44 190 40 206 92C236 84 262 106 256 138C296 142 296 190 262 196Z" fill="#fff0c9" />
      <path d="M52 160C100 176 200 176 250 158M94 112C130 126 176 126 208 110" stroke="#f3d28c" strokeWidth="9" fill="none" strokeLinecap="round" />
      <circle cx="150" cy="38" r="26" fill="#e23b4e" /><path d="M154 14C160 0 172 -6 184 -6" stroke="#4f9a35" strokeWidth="7" fill="none" strokeLinecap="round" />
    </svg>
  </Prop>
);

/** A ring around the rails. The far half is drawn behind the train, the near half in front of it. */
const Donut = ({ x, size, icing, front }: { x: number; size: number; icing: string; front?: boolean }) => (
  <Prop x={x - size * 0.28} y={-8} width={size * 0.56} height={size * 0.68}>
    <svg className={front ? 'donut-front' : undefined} viewBox="0 0 280 340">
      <path fillRule="evenodd" d="M140 0C216 0 280 112 280 250C280 290 276 316 268 340H190C200 316 206 290 206 256C206 186 178 128 140 128S74 186 74 256C74 290 80 316 90 340H12C4 316 0 290 0 250C0 112 64 0 140 0Z" fill="#d99a4e" />
      <path d="M140 14C206 14 264 112 268 236C258 262 244 230 232 250C222 268 216 240 212 216C202 156 174 112 140 112S78 156 68 216C64 240 58 268 48 250C36 230 22 262 12 236C16 112 74 14 140 14Z" fill={icing} />
      {[[60, 130, 30], [96, 66, -40], [140, 50, 10], [186, 74, 50], [222, 130, -20], [240, 196, 40], [40, 196, -50], [118, 92, 60], [170, 100, -30]].map(([cx, cy, turn], i) => (
        <rect key={cx} x={cx - 11} y={cy - 4} width="22" height="8" rx="4" transform={`rotate(${turn} ${cx} ${cy})`} fill={['#fff', '#ffd93d', '#46a8e8', '#5ec46a'][i % 4]} />
      ))}
    </svg>
  </Prop>
);

/** Each touch bites another piece out of it, until there is a tunnel. */
function Cookie() {
  return (
    <Prop x={COOKIE} y={-20} width={460} height={470}>
      <svg viewBox="0 0 460 470">
        <defs>
          <mask id="bites">
            <rect x="-20" y="-20" width="500" height="520" fill="#fff" />
            <g data-bite="0.3"><circle cx="10" cy="372" r="92" /><circle cx="60" cy="330" r="54" /><circle cx="70" cy="410" r="60" /></g>
            <g data-bite="0.6"><circle cx="150" cy="360" r="92" /><circle cx="208" cy="330" r="58" /><circle cx="210" cy="410" r="64" /></g>
            <g data-bite="0.99"><circle cx="300" cy="360" r="96" /><circle cx="390" cy="350" r="92" /><circle cx="460" cy="380" r="90" /><rect y="350" width="470" height="150" /></g>
          </mask>
        </defs>
        <g mask="url(#bites)">
          <path d="M230 4C366 4 456 104 456 236C456 340 420 420 350 470H110C40 420 4 340 4 236C4 104 94 4 230 4Z" fill="#e8b36a" />
          <path d="M230 4C366 4 456 104 456 236C456 340 420 420 350 470H290C370 420 406 330 400 236C392 110 320 40 180 10C196 6 212 4 230 4Z" fill="#d99a4e" />
          <g fill="#6b3f1d">
            {[[120, 110, 28], [230, 70, 22], [330, 130, 30], [190, 180, 26], [290, 230, 24], [70, 220, 24], [396, 240, 26], [130, 290, 28], [240, 330, 30], [360, 340, 26], [70, 370, 22], [180, 420, 24], [310, 420, 26]].map(([cx, cy, r]) => <circle key={`${cx}${cy}`} cx={cx} cy={cy} r={r} />)}
          </g>
        </g>
      </svg>
      {Array.from({ length: 16 }, (_, i) => (
        <i key={i} className="crumb" data-crumb={i} style={{ width: 16 + ((i * 7) % 22), height: 14 + ((i * 11) % 18), top: 300 + ((i * 23) % 110) }} />
      ))}
    </Prop>
  );
}

function CandyLand() {
  return (
    <>
      <Cupcake x={16560} width={330} /><Cupcake x={17450} width={260} />
      <Lollipop x={15900} height={400} colors={['#f584b4', '#fff']} /><Lollipop x={16330} height={330} colors={['#ffd34d', '#f2803a']} />
      <Lollipop x={17420} height={420} colors={['#8a6fd8', '#e3d8ff']} /><Lollipop x={18200} height={360} colors={['#46a8e8', '#fff']} />
      {([[16120, 300], [16960, 380], [17940, 320]] as const).map(([x, height]) => <CandyCane key={x} x={x} height={height} />)}
      {([[16040, 150, '#5ec46a'], [16460, 170, '#f2803a'], [16860, 140, '#8a6fd8'], [17360, 170, '#ffd34d'], [17660, 130, '#46a8e8'], [18060, 150, '#e23b4e']] as const).map(([x, width, color]) => <Gumdrop key={x} x={x} width={width} color={color} />)}
      <Prop x={16290} y={-4} width={104} height={138}><div className="cheering slow"><Gingerbread /></div></Prop>
      {DONUTS.map((d) => <Donut key={d.x} {...d} />)}
    </>
  );
}

function BridgeBehind({ journey, track }: { journey: Journey; track: Track }) {
  const seaWidth = SEA.to - SEA.from;
  const deep = -SEA.floor;
  return (
    <>
      <RoundTrees at={[5380, 8420]} height={flat} />
      <Pines at={[5560, 5720]} height={flat} />
      <Mountain {...TUNNEL} base={0}>
        {[{ x: 1050, y: 560, at: <Owl />, w: 120, h: 150 }, { x: 1480, y: 590, at: <Owl />, w: 96, h: 120 }].map((o) => (
          <div key={o.x} className="glow" style={{ left: o.x + 300, top: o.y, width: o.w, height: o.h }}>{o.at}</div>
        ))}
        {[{ x: 1270, y: 600 }, { x: 1690, y: 560 }, { x: 860, y: 610 }].map((o) => (
          <div key={o.x} className="glow bat" style={{ left: o.x + 300, top: o.y, width: 170, height: 104 }}><Bat /></div>
        ))}
      </Mountain>
      <Prop x={SEA.from} y={SEA.floor - 500} width={seaWidth} height={deep + 500 + SEA.surface}>
        <svg viewBox={`0 0 ${seaWidth} ${deep + 500 + SEA.surface}`}>
          <defs>
            <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#6fd0ec" /><stop offset=".5" stopColor="#2e9bd0" /><stop offset="1" stopColor="#1b6ca8" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#sea)" />
          {[500, 1050, 1600, 2150].map((x) => <path key={x} d={`M${x} 0H${x + 130}L${x - 60} 560H${x - 320}Z`} fill="#fff" opacity=".12" />)}
          {[[760, 470], [1380, 440], [2040, 480]].map(([x, y]) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <path d="M0 80C-10 40 -46 40 -44 6M0 80C2 36 -14 20 0 -20M0 80C10 44 46 44 42 8" fill="none" stroke="#f2789a" strokeWidth="17" strokeLinecap="round" />
              <path d="M110 80C92 40 126 24 108 -26M150 80C134 50 164 34 150 0" fill="none" stroke="#3fae7a" strokeWidth="13" strokeLinecap="round" className="sway" />
            </g>
          ))}
        </svg>
      </Prop>
      <Ground rail={track.heightAt} from={journey.fork.merge} to={SEA.from} colors={['#7cc35d', '#69b14d']} />
      <Ground rail={track.heightAt} from={SEA.from} to={SEA.to} colors={['#ecd9a0', '#dcc586']} />
      {[11840, 12080, 12360, 13290, 13560, 13820].map((x, i) => <Palm key={x} x={x} height={300 + (i % 3) * 46} />)}
      {[12240, 12560, 13400, 13720].map((x, i) => <Bush key={x} x={x} flower={['#ff7fa5', '#ffd34d'][i % 2]} />)}
      <DinosaurForest />
      <CandyLand />
      <Ground rail={track.heightAt} from={SEA.to} to={CANDY.from} colors={['#6db956', '#57a546']} />
      <Ground rail={track.heightAt} from={CANDY.from} to={CANDY.to} colors={['#f9c3da', '#f3a5c6']} />
      <Ground rail={track.heightAt} from={CANDY.to} to={journey.length} colors={['#7cc35d', '#69b14d']} />
      <Prop x={CROSSING - 90} y={-60} width={560} height={62}>
        <svg viewBox="0 0 560 62"><path d="M20 0H500L560 62H0Z" fill="#d9b77e" /><path d="M10 12H512M6 34H532" stroke="#5e6b76" strokeWidth="6" /></svg>
      </Prop>
    </>
  );
}

/** A glass tube over the rails, sea water in front of the train, and the animals. */
function BridgeFront({ track }: { track: Track }) {
  const width = SEA.to - SEA.from;
  const height = -SEA.floor + 500 + SEA.surface;
  const ribs: string[] = [];
  for (let x = SEA.from + 330; x < SEA.to - 300; x += 220) ribs.push(`M${x} ${-track.heightAt(x) + 10}v-206`);
  return (
    <>
      <Drift x={SEA.from} color="#ecd9a0" />
      <Drift x={SEA.to} y={track.heightAt(SEA.to)} color="#6db956" />
      <Drift x={CANDY.from} color="#f9c3da" />
      <Drift x={CANDY.to} color="#7cc35d" />
      <Cookie />
      {DONUTS.map((d) => <Donut key={d.x} {...d} front />)}
      <Portal x={TUNNEL.from} base={0} />
      <Portal x={TUNNEL.to} base={0} />
      <Along from={SEA.from} to={SEA.to}>
        <path d={`${pathAlong(track, SEA.from + 300, SEA.to - 290, 98)}`} fill="none" stroke="#dff6ff" strokeOpacity=".2" strokeWidth="200" />
        <path d={ribs.join('')} stroke="#dff6ff" strokeOpacity=".55" strokeWidth="9" />
        <path d={pathAlong(track, SEA.from + 300, SEA.to - 290, 198)} fill="none" stroke="#f2fbff" strokeOpacity=".85" strokeWidth="10" strokeLinecap="round" />
        <path d={pathAlong(track, SEA.from + 330, SEA.to - 320, 172)} fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="8" strokeDasharray="150 46" strokeLinecap="round" />
      </Along>
      <Prop x={SEA.from} y={SEA.floor - 500} width={width} height={height}>
        <svg viewBox={`0 0 ${width} ${height}`}>
          <defs>
            <linearGradient id="tint"><stop offset="0" stopColor="#2f9fd6" stopOpacity="0" /><stop offset=".16" stopColor="#2f9fd6" stopOpacity=".16" /><stop offset=".88" stopColor="#2f9fd6" stopOpacity=".16" /><stop offset="1" stopColor="#2f9fd6" stopOpacity="0" /></linearGradient>
          </defs>
          <rect width={width} height={height} fill="url(#tint)" />
          <Waves width={width} rows={[10]} />
          {Array.from({ length: 16 }, (_, i) => (
            <circle key={i} className="bubble" style={{ animationDelay: `${-i * 0.7}s` }} cx={180 + i * 165} cy={480 - ((i * 97) % 220)} r={7 + ((i * 5) % 11)} fill="none" stroke="#fff" strokeWidth="4" opacity=".8" />
          ))}
        </svg>
      </Prop>
    </>
  );
}

const SnowPine = ({ x, y }: { x: number; y: number }) => (
  <Prop x={x} y={y - 8} width={130} height={236}>
    <svg viewBox="0 0 120 220">
      <rect x="52" y="170" width="16" height="48" fill="#80563a" />
      <path d="M60 4L98 78H82L110 138H90L118 190H2L30 138H10L38 78H22Z" fill="#5b9a86" />
      <path d="M60 4L98 78C84 70 74 82 60 74C46 82 36 70 22 78ZM82 80L110 138C94 128 80 142 60 134C40 142 26 128 10 138L38 80C50 88 70 88 82 80ZM90 140L118 190C100 182 82 196 60 188C38 196 20 182 2 190L30 140C48 148 72 148 90 140Z" fill="#fff" />
    </svg>
  </Prop>
);

function IceWall() {
  const width = ICE.to - ICE.from;
  return (
    <Prop x={ICE.from} y={-20} width={width} height={440}>
      <div className="ice" data-layer="ice">
        <svg viewBox="0 0 340 440">
          <path d="M14 440L0 250L34 130L70 170L110 30L150 90L196 6L236 96L272 50L318 170L340 300L330 440Z" fill="#a9e0f5" />
          <path d="M110 30L96 230L34 130ZM196 6L180 250L150 90ZM272 50L262 260L318 170Z" fill="#dff6ff" />
          <path d="M96 230L60 440H14L0 250ZM180 250L170 440H100L96 230ZM262 260L280 440H330L340 300Z" fill="#83cdea" />
          <path d="M30 200L48 160M128 110L140 80M214 90L222 60" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
          <g fill="none" stroke="#3d7f9f" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round">
            <path data-crack="0.3" d="M20 330L70 310L92 344L140 320M70 310L78 266" />
            <path data-crack="0.6" d="M140 320L176 262L214 288L250 226M176 262L160 214M92 344L104 392" />
          </g>
        </svg>
      </div>
      {Array.from({ length: 14 }, (_, i) => (
        <svg key={i} className="shard" data-shard={i} viewBox="0 0 60 60" style={{ left: (i % 4) * 78, top: 60 + Math.floor(i / 4) * 96, width: 50 + ((i * 13) % 40) }}>
          <path d={i % 2 ? 'M8 50L30 2L56 38Z' : 'M4 24L36 4L54 44L18 56Z'} fill={i % 3 ? '#c4ecfa' : '#8fd6f0'} stroke="#fff" strokeWidth="4" />
        </svg>
      ))}
    </Prop>
  );
}

function HillBehind({ journey, track }: { journey: Journey; track: Track }) {
  const cliff = (x: number) => (x > SNOW.to - 30 ? 300 : track.heightAt(x));
  return (
    <>
      <Prop x={8430} y={0} width={1380} height={690}><RainbowArch /></Prop>
      {[5360, 5560, 6100, 6420, 7160, 7420, 7700, 8160, 8520].map((x) => <SnowPine key={x} x={x} y={track.heightAt(x + 60)} />)}
      {[[5980, 100], [6330, 84]].map(([x, w]) => (
        <Prop key={x} x={x} y={-6} width={w} height={w * 1.36}><div className="cheering slow"><Penguin /></div></Prop>
      ))}
      {[[9420, 90], [9980, -40], [11160, 60], [11620, -20]].map(([x, y]) => (
        <Prop key={x} x={x} y={y} width={420} height={200}><CloudBank /></Prop>
      ))}
      <Ground rail={track.heightAt} grass={cliff} from={journey.fork.merge} to={SNOW.to} colors={['#f4fafd', '#dcecf5']} />
      <Prop x={SNOW.to - 40} y={-900} width={120} height={1200}>
        <svg viewBox="0 0 120 1200"><path d="M0 0H42L66 60L48 130L84 260L60 420L96 620L70 900V1200H0Z" fill="#8a94a6" /><path d="M0 0H46L64 50L40 40L30 66L0 50Z" fill="#fff" /></svg>
      </Prop>
      <Along from={SNOW.to - 60} to={SNOW.to + 160}>
        <path d={`M${SNOW.to - 40} -298H${SNOW.to + 40}L${SNOW.to + 90} -280`} fill="none" stroke="#b93a2e" strokeWidth="18" strokeLinejoin="round" />
        <path d={`M${SNOW.to + 10} -290v80M${SNOW.to + 58} -286l16 60`} stroke="#d8483a" strokeWidth="11" strokeLinecap="round" />
      </Along>
      <Along from={RAINBOW.from} to={RAINBOW.to + 60}>
        {RAINBOW_COLORS.map((color, i) => (
          <path key={color} d={pathAlong(track, RAINBOW.from, RAINBOW.to, -14 - i * 20)} fill="none" stroke={color} strokeWidth="21" strokeLinecap="round" />
        ))}
        <path d={pathAlong(track, RAINBOW.from, RAINBOW.to, -2)} fill="none" stroke="#5e6b76" strokeWidth="5" />
      </Along>
      <Prop x={FALLS.from - 160} y={-10} width={FALLS.to - FALLS.from + 320} height={620}>
        <svg viewBox="0 0 920 620">
          <path d="M0 620C10 420 60 260 130 170C200 60 320 20 470 30C640 20 760 90 820 210C890 330 910 480 920 620Z" fill="#7d8b78" />
          <path d="M130 170C200 60 320 20 470 30C640 20 760 90 820 210C740 150 640 180 560 130C440 170 300 110 130 170Z" fill="#69b14d" />
          <path d="M200 120H700V620H200Z" fill="#8fd8f2" />
          <path d="M240 130V620M330 130V620M430 130V620M520 130V620M620 130V620" stroke="#fff" strokeWidth="16" strokeDasharray="90 60" className="falling" />
        </svg>
      </Prop>
      <SpaceFlight track={track} />
      <Ground rail={flat} from={RAINBOW.to - 20} to={journey.length} gap={FLIGHT} colors={['#7cc35d', '#69b14d']} />
      <RoundTrees at={[12080, 12420, 13640]} height={flat} />
      <Prop x={13470} y={-4} width={130} height={112}><div className="cheering slow"><Duck /></div></Prop>
    </>
  );
}

function SpaceFlight({ track }: { track: Track }) {
  const { from, to } = FLIGHT;
  let sleepers = '';
  for (let x = from + 20; x < to; x += 60) sleepers += `M${x} ${10 - track.heightAt(x)}h26`;
  let struts = '';
  for (const x of [14420, 14640, 14860, 20290, 20510, 20730]) struts += `M${x} 10V${20 - track.heightAt(x)}`;
  return (
    <>
      {[[14700, 520, 420], [15250, 330, 520], [15560, 900, 460], [19420, 860, 520], [19900, 300, 460], [20400, 620, 420]].map(([x, y, width]) => (
        <Prop key={x} x={x} y={y} width={width} height={width * 0.48}><CloudBank /></Prop>
      ))}
      <Prop x={MOON.x} y={MOON.y} width={520} height={520}>
        <svg viewBox="0 0 520 520">
          <circle cx="260" cy="260" r="286" fill="#fff6c4" opacity=".25" />
          <circle cx="260" cy="260" r="256" fill="#ffe894" />
          <path d="M260 4A256 256 0 0 1 260 516A330 330 0 0 0 260 4Z" fill="#f7d566" />
          <g fill="#efc64f"><circle cx="110" cy="190" r="34" /><circle cx="400" cy="120" r="26" /><circle cx="170" cy="86" r="20" /><circle cx="430" cy="300" r="38" /><circle cx="90" cy="340" r="24" /></g>
          <path d="M176 292C186 306 208 306 218 292M302 292C312 306 334 306 344 292M224 342C240 364 280 364 296 342" fill="none" stroke="#8a6a1e" strokeWidth="9" strokeLinecap="round" />
          <circle cx="160" cy="332" r="20" fill="#f7a98e" opacity=".7" /><circle cx="360" cy="332" r="20" fill="#f7a98e" opacity=".7" />
        </svg>
      </Prop>
      <Prop x={MOON.x + 205} y={MOON.y + 502} width={112} height={155}><div className="cheering slow"><Rabbit /></div></Prop>
      <Along from={from} to={to}>
        <path d={struts} stroke="#b9c6d6" strokeWidth="16" />
        <path d={pathAlong(track, from, to, -16)} fill="none" stroke="#ffe27a" strokeWidth="34" />
        <path d={sleepers} stroke="#f29b3d" strokeWidth="9" />
        <path d={pathAlong(track, from, to, -2)} fill="none" stroke="#5e6b76" strokeWidth="5" />
      </Along>
    </>
  );
}

/** The sky up there. It does not scroll with the rails. */
export const SpaceSky = () => (
  <>
    <div className="stars" data-layer="stars" />
    <svg className="saturn" viewBox="0 0 190 120" aria-hidden="true">
      <circle cx="95" cy="60" r="42" fill="#f2b880" /><path d="M56 46C80 54 112 54 134 44M54 66C80 76 114 76 136 64" stroke="#dc9660" strokeWidth="8" fill="none" />
      <path d="M56 50C-30 88 20 108 100 84C186 58 196 22 134 36" fill="none" stroke="#ffe2b0" strokeWidth="9" strokeLinecap="round" />
    </svg>
    <svg className="earth" viewBox="0 0 1700 1300" aria-hidden="true">
      <ellipse cx="850" cy="650" rx="850" ry="640" fill="#8fd6ff" opacity=".35" /><ellipse cx="850" cy="660" rx="810" ry="630" fill="#3b9be0" />
      <path d="M420 150C520 90 640 70 700 96C720 150 640 180 600 240H380ZM960 60C1100 70 1220 110 1290 170C1240 220 1100 200 1040 160C1000 140 940 100 960 60Z" fill="#6cc070" />
      <path d="M560 120C640 100 760 128 860 104M1000 210C1080 190 1160 226 1260 206" stroke="#fff" strokeWidth="20" strokeLinecap="round" fill="none" opacity=".85" />
    </svg>
  </>
);

const CloudBank = () => (
  <svg viewBox="0 0 420 200">
    <path d="M60 190C-6 190 2 116 62 118C64 54 150 34 186 84C226 26 330 40 330 112C420 100 432 190 366 190Z" fill="#fff" />
    <path d="M60 190C30 190 14 172 16 152C90 176 330 176 404 150C404 176 390 190 366 190Z" fill="#dcebf5" />
  </svg>
);

function HillFront() {
  return (
    <>
      <Drift x={SNOW.from} color="#f4fafd" />
      <Drift x={RAINBOW.to - 20} color="#7cc35d" />
      <IceWall />
      <Along from={MUD.from} to={MUD.to}>
        {[MUD.from, MUD.from + 250, MUD.from + 490].map((x, i) => (
          <path key={x} d={`M${x} 26C${x + 20} -6 ${x + 70} 2 ${x + 110} -4S${x + 220} -2 ${x + 250} 26C${x + 220} 56 ${x + 30} 58 ${x} 26Z`} fill={i % 2 ? '#7a4f2c' : '#8a5a33'} />
        ))}
      </Along>
      <div className="prop falls" data-layer="falls" data-x0={FALLS.from} data-x1={FALLS.to} style={{ left: FALLS.from, top: -480, width: FALLS.to - FALLS.from, height: 560 }}>
        <svg viewBox="0 0 600 560">
          <rect x="20" width="560" height="500" fill="#a5e4f8" opacity=".55" />
          <path d="M60 0V500M150 0V500M250 0V500M350 0V500M450 0V500M540 0V500" stroke="#fff" strokeOpacity=".8" strokeWidth="20" strokeDasharray="110 60" className="falling" />
          {Array.from({ length: 17 }, (_, i) => (
            <circle key={i} className="foam" style={{ animationDelay: `${-i * 0.13}s` }} cx={20 + i * 35} cy={470 - ((i * 47) % 150)} r={18 + ((i * 11) % 24)} fill="#fff" stroke="#cdeefa" strokeWidth="4" />
          ))}
        </svg>
      </div>
    </>
  );
}

export const Balloon = ({ color }: { color: Color }) => (
  <svg viewBox="0 0 140 200" aria-hidden="true">
    <g className="whole">
      <path d="M70 150C62 164 80 176 70 198" fill="none" stroke="#5e6b76" strokeWidth="4" strokeLinecap="round" />
      <path d="M70 4C108 4 134 32 134 70C134 108 104 138 76 144L84 156H56L64 144C36 138 6 108 6 70C6 32 32 4 70 4Z" fill={BALLOON_COLORS[color][0]} />
      <path d="M116 26C128 38 134 52 134 70C134 108 104 138 76 144L84 156H56L64 144C100 132 128 90 116 26Z" fill={BALLOON_COLORS[color][1]} />
      <path d="M32 62C34 46 42 34 54 28" fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="10" strokeLinecap="round" />
    </g>
    <g className="shreds" fill={BALLOON_COLORS[color][0]}>
      {Array.from({ length: 10 }, (_, i) => <path key={i} transform={`rotate(${i * 36} 70 75) translate(70 ${i % 2 ? 22 : 8})`} d="M-9 0L0 -20L9 0L0 12Z" fill={i % 3 === 0 ? '#fff27a' : undefined} />)}
    </g>
  </svg>
);

/** The big striped balloon a carriage hangs from. */
export const Lifter = ({ colors }: { colors: [string, string] }) => (
  <svg viewBox="0 0 300 350" aria-hidden="true">
    <path d="M96 236L20 346M204 236L280 346M130 246L110 346M170 246L190 346" stroke="#7a5a3a" strokeWidth="6" />
    <path d="M150 0C240 0 292 60 292 130C292 190 236 236 194 252H106C64 236 8 190 8 130C8 60 60 0 150 0Z" fill={colors[0]} />
    <path d="M150 0C96 20 66 70 66 130C66 190 96 236 118 252H106C64 236 8 190 8 130C8 60 60 0 150 0ZM150 0C204 20 234 70 234 130C234 190 204 236 182 252H194C236 236 292 190 292 130C292 60 240 0 150 0Z" fill={colors[1]} />
    <path d="M150 0C130 60 128 190 138 252H162C172 190 170 60 150 0Z" fill={colors[1]} />
    <path d="M100 246H200L194 266H106Z" fill="#fff" />
    <path d="M44 96C50 66 66 46 88 34" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="14" strokeLinecap="round" />
  </svg>
);

const HotAirBalloon = ({ x, y, width, colors }: { x: number; y: number; width: number; colors: [string, string] }) => (
  <Prop x={x} y={y} width={width} height={width * 1.35}>
    <div className="cheering slow">
      <Lifter colors={colors} />
      <svg viewBox="0 0 300 60" aria-hidden="true"><path d="M104 -2H196L186 54H114Z" fill="#b57b42" /><path d="M108 16H192M112 34H188" stroke="#8d5c2c" strokeWidth="6" /></svg>
    </div>
  </Prop>
);

function ValleyBehind({ journey }: { journey: Journey }) {
  const { from, to } = CANYON;
  const floor = (x: number) => -430 * ramp(x, from - 40, from + 380) * (1 - ramp(x, to - 380, to + 40));
  const bunch = [[96, 300, 'red'], [30, 262, 'yellow'], [160, 256, 'blue'], [98, 200, 'green']] as const;
  return (
    <>
      <HotAirBalloon x={5560} y={300} width={170} colors={['#ff9f3f', '#fff3df']} />
      <HotAirBalloon x={7060} y={360} width={130} colors={['#8a6fd8', '#e3d8ff']} />
      <HotAirBalloon x={9960} y={330} width={160} colors={['#5ec46a', '#f2ffe8']} />
      <HotAirBalloon x={12500} y={860} width={190} colors={['#46a8e8', '#fff']} />
      <HotAirBalloon x={13760} y={700} width={150} colors={['#f584b4', '#fff']} />
      {([[11300, 470, 420], [12060, 740, 380], [12900, 520, 460], [13420, 880, 360], [14300, 640, 420]] as const).map(([x, y, width]) => (
        <Prop key={x} x={x} y={y} width={width} height={width * 0.48}><CloudBank /></Prop>
      ))}
      <Ground rail={flat} grass={floor} gap={CANYON} from={journey.fork.merge} to={journey.length} colors={['#7cc35d', '#69b14d']} />
      <Along from={from} to={to}>
        <path d={`M${from + 700} 440C${from + 1200} 410 ${from + 1700} 470 ${from + 2300} 436S${to - 1300} 420 ${to - 700} 442V520H${from + 700}Z`} fill="#58b9e2" />
      </Along>
      <RoundTrees at={[5420, 6080, 7820, 9080, 10180, 15800]} height={flat} />
      <Pines at={[5300, 6980, 8160, 8900, 10040, 10400, 15960]} height={flat} />
      <RoundTrees at={[11500, 12300, 13300, 14500]} height={floor} />
      <Pines at={[11380, 11760, 12700, 13100, 13800, 14700]} height={floor} />
      <Prop x={6640} y={-6} width={210} height={360}>
        <svg viewBox="0 0 210 360" aria-hidden="true">
          {bunch.map(([cx, cy, color]) => (
            <g key={color}>
              <path d={`M${cx} ${330 - cy + 50}Q${cx + 8} 200 128 250`} fill="none" stroke="#5e6b76" strokeWidth="3" />
              <ellipse cx={cx} cy={330 - cy + 6} rx="38" ry="46" fill={BALLOON_COLORS[color][0]} />
              <path d={`M${cx - 20} ${330 - cy}Q${cx - 18} ${330 - cy - 18} ${cx - 6} ${330 - cy - 26}`} fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
            </g>
          ))}
        </svg>
      </Prop>
      <Prop x={6620} y={-6} width={140} height={183}><div className="cheering slow"><Bear /></div></Prop>
    </>
  );
}

const Barn = ({ x, y, width }: { x: number; y: number; width: number }) => (
  <Prop x={x} y={y} width={width} height={width * 0.75}>
    <svg viewBox="0 0 400 300" aria-hidden="true">
      <path d="M318 300V96C318 60 390 60 390 96V300Z" fill="#c9d1d8" /><path d="M318 100C318 56 390 56 390 100Z" fill="#8d99a5" /><path d="M318 150H390M318 200H390M318 250H390" stroke="#aab5bf" strokeWidth="4" />
      <path d="M30 300V130L80 60L170 14L260 60L310 130V300Z" fill="#cf3f3a" /><path d="M10 140L70 54L170 2L270 54L330 140L306 146L258 72L170 28L82 72L34 146Z" fill="#7b3a34" />
      <path d="M110 300V184H230V300Z" fill="#a82f2c" stroke="#fff" strokeWidth="8" /><path d="M110 184L230 300M230 184L110 300" stroke="#fff" strokeWidth="7" />
      <rect x="142" y="84" width="56" height="50" fill="#5b2320" stroke="#fff" strokeWidth="7" />
    </svg>
  </Prop>
);

const Hay = ({ x, y }: { x: number; y: number }) => (
  <Prop x={x} y={y} width={130} height={116}>
    <svg viewBox="0 0 130 116" aria-hidden="true"><circle cx="64" cy="58" r="56" fill="#e9c25a" stroke="#c49a34" strokeWidth="4" /><path d="M64 58C64 44 84 46 84 62C84 84 44 86 42 58C40 26 100 22 104 62C106 96 60 106 38 92" fill="none" stroke="#c49a34" strokeWidth="5" strokeLinecap="round" /></svg>
  </Prop>
);

function FarmBehind({ journey, track }: { journey: Journey; track: Track }) {
  const { from, to, height } = MEADOW;
  const fence: number[] = [];
  for (let x = from + 500; x < to - 500; x += 90) fence.push(x);
  const h = track.heightAt;
  return (
    <>
      <Along from={from - 500} to={to + 500}>
        <path d={`M${from - 500} 0C${from - 100} -40 ${from} ${-height - 90} ${from + 700} ${-height - 80}H${to - 700}C${to} ${-height - 90} ${to + 100} -40 ${to + 500} 0V60H${from - 500}Z`} fill="#a9d97c" />
      </Along>
      <Barn x={5060} y={height + 50} width={430} />
      <Barn x={8480} y={height + 60} width={360} />
      <RoundTrees at={[5780, 7180, 10120]} height={() => height + 60} />
      <Along from={from} to={to}>
        <path d={`${fence.map((x) => `M${x} ${-height - 118}V${-height - 40}`).join('')}M${from + 480} ${-height - 100}H${to - 560}M${from + 480} ${-height - 68}H${to - 560}`} fill="none" stroke="#fffaf0" strokeWidth="12" strokeLinecap="round" />
        <path d={`M${from - 400} 0C${from} -20 ${from + 100} ${-height} ${from + 700} ${-height}H${to - 700}C${to - 100} ${-height} ${to} -20 ${to + 400} 0V60H${from - 400}Z`} fill="#8fcc62" />
      </Along>
      <Hay x={4990} y={120} /><Hay x={6500} y={156} /><Hay x={8090} y={156} /><Hay x={9760} y={156} />
      <Along from={13900} to={18900}>
        <path d="M14300 -200L14900 -900L15180 -760L15700 -1300L16060 -1040L16420 -1420L16980 -960L17260 -1080L18300 -200Z" fill="#9fb0bf" />
        <path d="M15700 -1300L15520 -1120L15640 -1150L15730 -1090L15830 -1150L15900 -1155ZM16420 -1420L16190 -1180L16330 -1230L16440 -1150L16560 -1230L16700 -1190Z" fill="#fff" />
        <path d="M15900 -560C15950 -720 16030 -770 16120 -772H16380C16480 -770 16560 -700 16620 -560Z" fill="#7d8c9b" /><path d="M15960 -640L16080 -772H16380L16300 -700Z" fill="#93a2b0" />
      </Along>
      <Prop x={16130} y={764} width={230} height={220}><div className="cheering slow"><Goat /></div></Prop>
      <Pines at={[2400, 3300, 4300, 11400, 12500, 13500, 14200, 14800, 15400, 17000, 17700, 18500, 19200]} height={h} />
      <RoundTrees at={[2700, 3800, 11050, 13050, 14500, 17350, 18900]} height={h} />
      <Ground rail={h} from={0} to={journey.length} colors={['#7cc35d', '#69b14d']} />
    </>
  );
}

const FarmFront = () => (
  <Along from={POND.x - 420} to={POND.x + 420}>
    <ellipse cx={POND.x} cy={-POND.y} rx="330" ry="84" fill="#4fa04a" /><ellipse cx={POND.x} cy={-POND.y} rx="304" ry="69" fill="#58b9e2" />
    <path d={`M${POND.x - 200} ${-POND.y - 24}h90M${POND.x + 60} ${-POND.y + 24}h120M${POND.x - 90} ${-POND.y + 34}h60`} stroke="#d8f3fc" strokeWidth="8" strokeLinecap="round" />
  </Along>
);

export const Boulder = () => (
  <svg viewBox="-190 -190 380 380" aria-hidden="true">
    <path d="M-60 -172L64 -178L150 -108L184 -6L150 104L70 174L-54 178L-146 116L-184 10L-150 -100Z" fill="#8d99a5" stroke="#5f6b77" strokeWidth="6" strokeLinejoin="round" />
    <path d="M-60 -172L64 -178L20 -90L-96 -60L-150 -100Z" fill="#b3bdc7" /><path d="M20 -90L150 -108L184 -6L60 20Z" fill="#a0abb6" /><path d="M60 20L150 104L70 174L-20 90Z" fill="#76828e" />
    <path d="M-110 20L-70 60L-90 110M96 -60L70 -20" fill="none" stroke="#5f6b77" strokeWidth="7" strokeLinecap="round" />
  </svg>
);

/** Everything after the fork that belongs to one adventure. */
export const EpisodeBehind = ({ route, journey, track }: { route: RouteId; journey: Journey; track: Track }) => (
  <>
    {route === 'bridge' && <BridgeBehind journey={journey} track={track} />}
    {route === 'hill' && <HillBehind journey={journey} track={track} />}
    {route === 'valley' && <ValleyBehind journey={journey} />}
    {route === 'farm' && <FarmBehind journey={journey} track={track} />}
    {route === 'site' && <SiteBehind journey={journey} />}
    {route === 'seoul' && <SeoulBehind journey={journey} />}
    {route === 'forest' && <ForestBehind journey={journey} />}
    {route === 'rainbow' && <RainbowBehind journey={journey} />}
    {route === 'volcano' && <VolcanoBehind journey={journey} />}
    {route === 'undersea' && <UnderseaBehind journey={journey} track={track} />}
    {route === 'snowy' && <SnowyBehind journey={journey} />}
    {route === 'blossom' && <BlossomBehind journey={journey} />}
    {/* Two trains fill the screen behind the nose, so the station stands further back. */}
    <RainbowStation track={track} endX={journey.routes[route].endX - (ownLine(route) ? 300 : 0)} />
    <Friends route={route} endX={journey.routes[route].endX - (ownLine(route) ? 300 : 0)} />
  </>
);

export const EpisodeFront = ({ route, track }: { route: RouteId; track: Track }) =>
  route === 'bridge' ? <BridgeFront track={track} /> : route === 'hill' ? <HillFront /> : route === 'farm' ? <FarmFront /> : route === 'seoul' ? <SeoulFront /> : route === 'blossom' ? <BlossomFront /> : route === 'undersea' ? <UnderseaFront track={track} /> : route === 'volcano' ? <VolcanoFront /> : route === 'forest' ? <ForestFront /> : null;

export const ElephantFamily = () => (
  <>
    <div className="facing-left" style={{ left: 0, width: 330 }}><Elephant /></div>
    <div className="facing-left" style={{ left: 320, width: 170 }}><Elephant /></div>
  </>
);
export { Fish, Whale };
