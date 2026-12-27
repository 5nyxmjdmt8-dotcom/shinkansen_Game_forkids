import { useEffect, type ReactNode } from 'react';
import { EPISODES, journey, type RouteId, type Speed, type TrainId } from '../lib/content';
import { sfx } from '../lib/sfx';
import { speech } from '../lib/speech';
import { Star } from '../components/art';
import { HomeIcon } from '../components/icons';
import { Balloon } from '../components/JourneyScene/episodes';
import { Bear, Cow, Dino, Fish, Rabbit, Sheep, Whale } from '../components/JourneyScene/friends';
import { TrainSet } from '../components/Train/Train';

const At = ({ x, y, width, height, children }: { x: number; y: number; width: number; height: number; children: ReactNode }) => (
  <svg x={x} y={y} width={width} height={height}>{children}</svg>
);

const ART: Record<Exclude<RouteId, 'farm'>, ReactNode> = {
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
  const pick = (id: RouteId | null) => {
    sfx.tap();
    onPick(id);
  };
  return (
    <main className="episodes">
      <button className="round corner-left" onClick={onHome} aria-label="처음으로"><HomeIcon /></button>
      <div className="episode-list">
        {EPISODES.map((id, i) => (
          <button key={id} className="episode" data-episode={id} onClick={() => pick(id)} aria-label={`${i + 1}탄 ${journey.routes[id].ko}${stars.includes(id) ? ', 별 받음' : ''}`}>
            <span className="episode-art"><svg viewBox="0 0 400 300" aria-hidden="true">{id === 'farm' ? <FarmArt train={train} friend={friend} /> : ART[id]}</svg></span>
            <span className="episode-name" lang="ko"><b>{i + 1}탄</b> {journey.routes[id].ko}</span>
            {stars.includes(id) && <span className="episode-star"><Star /></span>}
          </button>
        ))}
      </div>
      <button className="episode-any" lang="ko" onClick={() => pick(null)}>
        <svg viewBox="0 0 60 60" aria-hidden="true"><path d="M8 30H24C36 30 38 10 52 10M24 30H52M24 30C36 30 38 50 52 50" fill="none" stroke="var(--accent)" strokeWidth="7" strokeLinecap="round" /></svg>
        가면서 고르기
      </button>
    </main>
  );
}
