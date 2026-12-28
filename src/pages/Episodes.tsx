import { useEffect, useState, type ReactNode } from 'react';
import { EPISODES, journey, missionsOf, type ForkRoute, type RouteId, type Speed, type TrainId } from '../lib/content';
import { sfx } from '../lib/sfx';
import { speech } from '../lib/speech';
import { Star } from '../components/art';
import { HomeIcon } from '../components/icons';
import { BlossomTree } from '../components/JourneyScene/blossom';
import { Balloon } from '../components/JourneyScene/episodes';
import { Bear, Cow, Dino, Fish, Rabbit, Sheep, Whale } from '../components/JourneyScene/friends';
import { DumpTruck, Excavator } from '../components/JourneyScene/machines';
import { Picture } from '../components/JourneyScene/pictures';
import { Firework } from '../components/JourneyScene/seoul';
import { FourRainbow } from '../components/JourneyScene/rainbow';
import { Snowman } from '../components/JourneyScene/snowy';
import { Fox } from '../components/JourneyScene/forest';
import { Volcano } from '../components/JourneyScene/volcano';
import { TrainSet } from '../components/Train/Train';

const At = ({ x, y, width, height, children }: { x: number; y: number; width: number; height: number; children: ReactNode }) => (
  <svg x={x} y={y} width={width} height={height}>{children}</svg>
);

const ART: Record<ForkRoute, ReactNode> = {
  bridge: (
    <>
      <rect width="400" height="300" fill="#bfe6f5" />
      <path d="M0 176C100 160 160 190 240 176S360 160 400 172V300H0Z" fill="#3a9fd6" />
      <path d="M0 236C90 216 170 246 260 232S360 226 400 236V300H0Z" fill="#2b86bd" />
      <At x={14} y={120} width={230} height={150}><Whale /></At>
      <At x={286} y={226} width={96} height={62}><Fish /></At>
      <path d="M236 176C260 128 300 112 400 116V190C340 196 280 196 236 176Z" fill="#6db956" />
      <At x={268} y={26} width={116} height={126}><Dino /></At>
    </>
  ),
  hill: (
    <>
      <rect width="400" height="300" fill="#262a63" />
      <g fill="#fff"><circle cx="30" cy="40" r="3" /><circle cx="96" cy="110" r="2.5" /><circle cx="170" cy="28" r="3" /><circle cx="150" cy="76" r="2.5" /><circle cx="370" cy="30" r="3" /><circle cx="28" cy="170" r="2.5" /></g>
      <circle cx="316" cy="236" r="112" fill="#ffe894" /><g fill="#efc64f"><circle cx="270" cy="200" r="15" /><circle cx="344" cy="262" r="20" /><circle cx="354" cy="184" r="10" /></g>
      <At x={270} y={26} width={86} height={118}><Rabbit /></At>
      <g transform="translate(26 236) rotate(-34)">
        <path d="M34 26C10 22 -4 34 -30 40C-4 46 10 58 34 54Z" fill="#ff8a1f" />
        <path d="M34 14H150C184 18 202 32 210 40C202 48 184 62 150 66H34Z" fill="#fff" /><path d="M150 14C184 18 202 32 210 40C202 48 184 62 150 66Z" fill="#e23b4e" />
        <path d="M34 14H76L46 -10H24ZM34 66H76L46 90H24Z" fill="#e23b4e" /><circle cx="116" cy="40" r="13" fill="#7fd4e6" stroke="#c3ccd6" strokeWidth="5" />
      </g>
      <At x={186} y={20} width={64} height={64}><Star /></At>
    </>
  ),
  valley: (
    <>
      <rect width="400" height="300" fill="#bfe6f5" />
      <path d="M0 210C80 180 130 190 200 214S330 236 400 200V300H0Z" fill="#8cc95c" /><path d="M0 254C100 234 260 272 400 244V300H0Z" fill="#74b84c" />
      <At x={26} y={112} width={122} height={160}><Bear /></At>
      <At x={146} y={30} width={98} height={140}><Balloon color="yellow" /></At>
      <At x={226} y={64} width={104} height={149}><Balloon color="red" /></At>
      <At x={298} y={20} width={92} height={131}><Balloon color="blue" /></At>
    </>
  ),
};

/** Shows the child's own two trains. */
const FarmArt = ({ train, friend }: { train: TrainId; friend: TrainId }) => (
  <>
    <rect width="400" height="300" fill="#bfe6f5" />
    <path d="M0 130C90 96 180 120 250 112S360 92 400 108V300H0Z" fill="#a9d97c" />
    <path d="M150 126V62L196 26L242 62V126Z" fill="#cf3f3a" /><path d="M138 70L196 18L254 70L244 78L196 38L148 78Z" fill="#7b3a34" /><path d="M176 126V84H216V126ZM176 84L216 126M216 84L176 126" fill="#a82f2c" stroke="#fff" strokeWidth="4" />
    <At x={18} y={62} width={136} height={110}><Cow /></At>
    <At x={262} y={72} width={118} height={98}><Sheep /></At>
    <path d="M0 236H400V300H0Z" fill="#74b84c" /><path d="M0 238H400" stroke="#5e6b76" strokeWidth="5" />
    <At x={-420} y={174} width={800} height={64}><TrainSet trains={[friend, train]} /></At>
  </>
);

const SiteArt = ({ train, friend }: { train: TrainId; friend: TrainId }) => (
  <>
    <rect width="400" height="300" fill="#bfe6f5" />
    <path d="M290 176V26M312 176V26M290 166L312 146L290 126L312 106L290 86L312 66L290 46M190 26H392M300 4L388 26M300 4L196 26M226 26V62" fill="none" stroke="#e8892b" strokeWidth="6" />
    <path d="M0 160C90 140 300 150 400 156V300H0Z" fill="#dcbd8c" />
    <At x={16} y={62} width={176} height={126}><Excavator /></At><At x={206} y={76} width={172} height={123}><DumpTruck /></At>
    <path d="M0 236H400V300H0Z" fill="#c1965c" /><path d="M0 238H400" stroke="#5e6b76" strokeWidth="5" />
    <At x={-420} y={174} width={800} height={64}><TrainSet trains={[friend, train]} /></At>
  </>
);

const SeoulArt = ({ train, friend }: { train: TrainId; friend: TrainId }) => (
  <>
    <rect width="400" height="300" fill="#1b2360" />
    <At x={14} y={6} width={130} height={130}><Firework color="#ff5468" /></At><At x={138} y={-8} width={108} height={108}><Firework color="#ffd83d" /></At><At x={256} y={8} width={136} height={136}><Firework color="#58b4ff" /></At>
    <path d="M0 176V140H26V120H54V150H78V108H104V146H132V160C160 140 170 128 196 126C222 128 236 146 262 158V132H288V112H314V146H340V96H352V146H374V126H400V176Z" fill="#38428a" /><path d="M192 84H200L203 128H189ZM184 98H208L204 112H188Z" fill="#c9f4ff" />
    <path d="M10 148h6v8h-6zM36 130h6v8h-6zM36 146h6v8h-6zM86 118h6v8h-6zM86 136h6v8h-6zM112 152h6v8h-6zM270 142h6v8h-6zM296 122h6v8h-6zM296 140h6v8h-6zM322 154h6v8h-6zM382 136h6v8h-6z" fill="#ffd873" />
    <path d="M0 174H400V300H0Z" fill="#1c3a78" /><path d="M0 238C30 176 100 176 130 238C160 176 230 176 260 238C290 176 360 176 390 238" fill="none" stroke="#7f8dcb" strokeWidth="7" />
    <path d="M0 236H400V256H0Z" fill="#7f8dcb" /><path d="M122 250H138V300H122ZM252 250H268V300H252Z" fill="#56639f" />
    <At x={-420} y={174} width={800} height={64}><TrainSet trains={[friend, train]} /></At>
  </>
);

const BlossomArt = ({ train, friend }: { train: TrainId; friend: TrainId }) => (
  <>
    <rect width="400" height="300" fill="#bfe6f5" />
    <path d="M196 92L240 48H266L310 92L340 190H160Z" fill="#8fb4d6" /><path d="M224 64L240 48H266L282 64L266 76L252 66L238 78Z" fill="#fff" />
    <path d="M0 160C90 136 300 146 400 152V300H0Z" fill="#a3d47c" />
    <At x={-34} y={6} width={190} height={198}><BlossomTree /></At><At x={262} y={18} width={176} height={184}><BlossomTree /></At>
    <At x={172} y={112} width={58} height={62}><Picture id="apple" /></At>
    <g fill="#f59ab5"><ellipse cx="176" cy="40" rx="8" ry="5" transform="rotate(30 176 40)" /><ellipse cx="226" cy="100" rx="8" ry="5" transform="rotate(-30 226 100)" /><ellipse cx="248" cy="26" rx="8" ry="5" /></g>
    <path d="M0 236H400V300H0Z" fill="#8ccb68" /><path d="M0 238H400" stroke="#5e6b76" strokeWidth="5" />
    <At x={-420} y={174} width={800} height={64}><TrainSet trains={[friend, train]} /></At>
  </>
);

const SnowyArt = ({ train, friend }: { train: TrainId; friend: TrainId }) => (
  <>
    <rect width="400" height="300" fill="#8fb4df" />
    <path d="M0 150C90 120 300 136 400 142V300H0Z" fill="#eaf2fb" />
    <path d="M60 60L96 120H82L108 166H12L38 120H24ZM346 48L386 116H370L398 166H294L322 116H306Z" fill="#4f8f80" /><path d="M60 60L96 120C80 112 72 124 60 118C48 124 40 112 24 120ZM346 48L386 116C368 108 360 122 346 114C332 122 324 108 306 116Z" fill="#fff" />
    <At x={136} y={18} width={122} height={170}><Snowman /></At>
    <g fill="#fff"><circle cx="124" cy="40" r="6" /><circle cx="284" cy="30" r="7" /><circle cx="180" cy="16" r="4" /><circle cx="270" cy="90" r="5" /><circle cx="116" cy="96" r="5" /></g>
    <path d="M0 236H400V300H0Z" fill="#f3f8fe" /><path d="M0 238H400" stroke="#5e6b76" strokeWidth="5" />
    <At x={-420} y={174} width={800} height={64}><TrainSet trains={[friend, train]} /></At>
  </>
);

const UnderseaArt = ({ train, friend }: { train: TrainId; friend: TrainId }) => (
  <>
    <rect width="400" height="300" fill="#55b4de" /><path d="M90 0H150L70 236H-10ZM290 0H330L270 236H210Z" fill="#fff" opacity=".15" />
    <At x={110} y={14} width={220} height={90}><Whale /></At>
    <At x={18} y={84} width={92} height={58}><Picture id="redfish" /></At><At x={150} y={108} width={92} height={58}><Picture id="yellowfish" /></At>
    <path d="M0 176C90 160 300 170 400 172V300H0Z" fill="#f3e2b0" />
    <At x={270} y={92} width={118} height={88}><Picture id="crab" /></At>
    <path d="M28 184C10 160 40 150 26 128M46 184C62 160 38 146 52 118" fill="none" stroke="#2f9a72" strokeWidth="8" strokeLinecap="round" />
    <path d="M0 236H400V300H0Z" fill="#ecd9a0" /><path d="M0 238H400" stroke="#5e6b76" strokeWidth="5" />
    <At x={-420} y={174} width={800} height={64}><TrainSet trains={[friend, train]} /></At>
  </>
);

const VolcanoArt = ({ train, friend }: { train: TrainId; friend: TrainId }) => (
  <>
    <rect width="400" height="300" fill="#a9d3ea" /><rect y="80" width="400" height="120" fill="#ffe0bd" opacity=".7" />
    <At x={100} y={14} width={200} height={175}><Volcano fed={1} /></At>
    <path d="M0 184C90 166 300 176 400 178V300H0Z" fill="#d9a27c" />
    <At x={292} y={76} width={100} height={108}><Dino /></At>
    <At x={14} y={96} width={82} height={90}><Picture id="dog" /></At>
    <path d="M0 236H400V300H0Z" fill="#c98f6c" /><path d="M0 238H400" stroke="#5e6b76" strokeWidth="5" />
    <At x={-420} y={174} width={800} height={64}><TrainSet trains={[friend, train]} /></At>
  </>
);

const RainbowArt = ({ train, friend }: { train: TrainId; friend: TrainId }) => (
  <>
    <rect width="400" height="300" fill="#a5dcf4" />
    <At x={50} y={6} width={300} height={181}><FourRainbow painted={['red', 'yellow', 'green', 'blue']} /></At>
    <path d="M0 184C90 166 300 176 400 178V300H0Z" fill="#a6db86" />
    <At x={286} y={92} width={110} height={92}><Picture id="elephant" /></At><At x={14} y={100} width={72} height={86}><Picture id="redpaint" /></At>
    <path d="M0 236H400V300H0Z" fill="#7cc35d" /><path d="M0 238H400" stroke="#5e6b76" strokeWidth="5" />
    <At x={-420} y={174} width={800} height={64}><TrainSet trains={[friend, train]} /></At>
  </>
);

const ForestArt = ({ train }: { train: TrainId }) => (
  <>
    <rect width="400" height="300" fill="#c4e6d6" />
    <path d="M30 190V90H46V190ZM196 190V60H222V190ZM350 190V90H366V190Z" fill="#80563a" />
    <g fill="#8dbd8c"><circle cx="110" cy="70" r="52" /><circle cx="300" cy="66" r="54" /></g><g fill="#56a569"><circle cx="36" cy="62" r="56" /><circle cx="210" cy="46" r="68" /><circle cx="362" cy="58" r="56" /></g>
    <path d="M0 184C90 168 300 176 400 178V300H0Z" fill="#7fc079" />
    <At x={14} y={92} width={92} height={97}><Fox /></At><At x={300} y={88} width={74} height={102}><Rabbit /></At><At x={246} y={24} width={56} height={44}><Picture id="bird" /></At>
    <path d="M0 236H400V300H0Z" fill="#5fa65c" /><path d="M0 238H400" stroke="#5e6b76" strokeWidth="5" />
    <At x={-60} y={174} width={440} height={64}><TrainSet trains={[train]} /></At>
  </>
);

/** The adventures on a line of their own. */
const OWN_ART = { farm: FarmArt, site: SiteArt, seoul: SeoulArt, blossom: BlossomArt, snowy: SnowyArt, undersea: UnderseaArt, volcano: VolcanoArt, rainbow: RainbowArt, forest: ForestArt };
const Art = ({ id, ...pair }: { id: RouteId; train: TrainId; friend: TrainId }) => {
  if (id !== 'bridge' && id !== 'hill' && id !== 'valley') {
    const Picture = OWN_ART[id];
    return <Picture {...pair} />;
  }
  return ART[id];
};

const PAGE = 6;
const Arrow = ({ back }: { back?: boolean }) => (
  <svg viewBox="0 0 60 60" aria-hidden="true"><path d={back ? 'M38 10L18 30L38 50' : 'M22 10L42 30L22 50'} fill="none" stroke="var(--accent)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

interface Props {
  train: TrainId;
  friend: TrainId;
  stars: string[];
  speed: Speed;
  onHome: () => void;
  /** Without an id the child chooses at the fork, during the ride. */
  onPick: (id: RouteId | null) => void;
}

/** A picture for every adventure; one touch and the train leaves. */
export function Episodes({ train, friend, stars, speed, onHome, onPick }: Props) {
  useEffect(() => {
    void speech.say('where_do_you_want_to_go', speed);
    // Asked once, on opening.
  }, []);
  const pages = Math.ceil(EPISODES.length / PAGE);
  // Opens where the next new adventure is.
  const [page, setPage] = useState(() => Math.floor(Math.max(0, EPISODES.findIndex((id) => !stars.includes(id))) / PAGE));
  const shown = EPISODES.slice(page * PAGE, (page + 1) * PAGE);
  const turn = (to: number) => {
    sfx.tap();
    setPage(to);
  };
  const pick = (id: RouteId | null) => {
    sfx.tap();
    onPick(id);
  };
  return (
    <main className="episodes">
      <button className="round corner-left" onClick={onHome} aria-label="처음으로"><HomeIcon /></button>
      <div className="episode-list">
        {shown.map((id, k) => [id, page * PAGE + k] as const).map(([id, i]) => (
          <button key={id} className="episode" data-episode={id} onClick={() => pick(id)} aria-label={`${i + 1}탄 ${journey.routes[id].ko}${stars.includes(id) ? ', 별 받음' : ''}`}>
            <span className="episode-art"><svg viewBox="0 0 400 300" aria-hidden="true"><Art id={id} train={train} friend={friend} /></svg></span>
            <span className="episode-name" lang="ko"><b>{i + 1}탄</b> {journey.routes[id].ko}</span>
            {journey.routes[id].letter && <span className="episode-letter" lang="en">{journey.routes[id].letter}{journey.routes[id].letter!.toLowerCase()}</span>}
            {stars.includes(id) && <span className="episode-star" data-count={missionsOf(id) || 1}>{Array.from({ length: missionsOf(id) || 1 }, (_, n) => <Star key={n} />)}</span>}
          </button>
        ))}
        {/* Keeps the page as tall as a full one, so the arrows stay under the finger. */}
        {Array.from({ length: PAGE - shown.length }, (_, k) => (
          <div key={`${page}-${k}`} className="episode ghost" aria-hidden="true"><span className="episode-art"><svg viewBox="0 0 400 300" /></span><span className="episode-name">&nbsp;</span></div>
        ))}
      </div>
      <div className="episode-bar">
      <button className="round page-back" disabled={page === 0} onClick={() => turn(page - 1)} aria-label="앞 탄 보기"><Arrow back /></button>
      <button className="episode-any" lang="ko" onClick={() => pick(null)}>
        <svg viewBox="0 0 60 60" aria-hidden="true"><path d="M8 30H24C36 30 38 10 52 10M24 30H52M24 30C36 30 38 50 52 50" fill="none" stroke="var(--accent)" strokeWidth="7" strokeLinecap="round" /></svg>
        가면서 고르기
      </button>
      <button className="round page-next" disabled={page === pages - 1} onClick={() => turn(page + 1)} aria-label="다음 탄 보기"><Arrow /></button>
      </div>
    </main>
  );
}
